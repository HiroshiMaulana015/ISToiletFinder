import { ICONS, IoniconName } from '../constants/theme';
import { Language, TRANSLATIONS } from '../constants/translations';
import { calculateDistanceMeters, UserCoordinates } from './location';

export const ORS_FOOT_WALKING_URL =
  'https://api.heigit.org/openrouteservice/v2/directions/foot-walking/geojson';

export const ARRIVAL_THRESHOLD_METERS = 20;
export const STEP_ADVANCE_THRESHOLD_METERS = 15;
export const OFF_ROUTE_REROUTE_THRESHOLD_METERS = 50;
export const DEFAULT_WALKING_SPEED_MPS = 1.35;

export type RoutingErrorCode =
  | 'MISSING_API_KEY'
  | 'INVALID_API_KEY'
  | 'NETWORK_ERROR'
  | 'ROUTE_NOT_FOUND'
  | 'API_ERROR';

export class RoutingError extends Error {
  readonly code: RoutingErrorCode;

  constructor(code: RoutingErrorCode, message: string) {
    super(message);
    this.name = 'RoutingError';
    this.code = code;
  }
}

export interface RouteStep {
  instruction: string;
  distance: number; // meters
  duration: number; // seconds
  type?: number; // ORS maneuver type (0..13)
  name?: string;
  wayPoints: [number, number]; // [startIndex, endIndex] into WalkingRoute.coordinates
}

export interface WalkingRoute {
  coordinates: UserCoordinates[];
  totalDistanceMeters: number;
  totalDurationSeconds: number;
  steps: RouteStep[];
}

export interface NavigationProgress {
  remainingDistanceMeters: number;
  remainingDurationSeconds: number;
  activeStepIndex: number;
  distanceToNextStepMeters: number;
  offRouteDistanceMeters: number;
  remainingCoordinates: UserCoordinates[];
  walkedCoordinates: UserCoordinates[];
  hasArrived: boolean;
}

interface OrsGeoJsonStep {
  instruction?: string;
  distance?: number;
  duration?: number;
  type?: number;
  name?: string;
  way_points?: [number, number];
}

interface OrsGeoJsonResponse {
  features?: Array<{
    geometry?: {
      coordinates?: Array<number[]>;
    };
    properties?: {
      summary?: {
        distance?: number;
        duration?: number;
      };
      segments?: Array<{
        distance?: number;
        duration?: number;
        steps?: OrsGeoJsonStep[];
      }>;
    };
  }>;
  error?: {
    code?: number;
    message?: string;
  };
}

function clampIndex(value: number, max: number): number {
  return Math.max(0, Math.min(max, Math.floor(value)));
}

/**
 * Fetches a pedestrian walking route from OpenRouteService Directions v2 GeoJSON endpoint.
 */
export async function fetchWalkingRoute(
  start: UserCoordinates,
  end: UserCoordinates,
  signal?: AbortSignal,
  language: Language = 'en'
): Promise<WalkingRoute> {
  const apiKey = process.env.EXPO_PUBLIC_ORS_API_KEY?.trim();
  if (!apiKey) {
    throw new RoutingError(
      'MISSING_API_KEY',
      'Missing OpenRouteService API key (EXPO_PUBLIC_ORS_API_KEY). Add it to your .env file and restart Expo.'
    );
  }

  let response: Response;
  try {
    response = await fetch(ORS_FOOT_WALKING_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json, application/geo+json',
        'Content-Type': 'application/json',
        Authorization: apiKey,
      },
      body: JSON.stringify({
        coordinates: [
          [start.longitude, start.latitude],
          [end.longitude, end.latitude],
        ],
        language,
      }),
      signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw err;
    }
    throw new RoutingError(
      'NETWORK_ERROR',
      'Unable to reach OpenRouteService. Check your internet connection or use External Map.'
    );
  }

  let payload: OrsGeoJsonResponse | null = null;
  try {
    payload = (await response.json()) as OrsGeoJsonResponse;
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const apiMessage = payload?.error?.message;
    if (response.status === 401 || response.status === 403) {
      throw new RoutingError(
        'INVALID_API_KEY',
        apiMessage ||
          'OpenRouteService rejected the API key. Check EXPO_PUBLIC_ORS_API_KEY in .env.'
      );
    }
    if (response.status === 404) {
      throw new RoutingError(
        'ROUTE_NOT_FOUND',
        apiMessage || 'No walking route could be found between your location and this toilet.'
      );
    }
    throw new RoutingError(
      'API_ERROR',
      apiMessage ||
        `OpenRouteService returned an error (HTTP ${response.status}). You can still use External Map.`
    );
  }

  const feature = payload?.features?.[0];
  const rawCoords = feature?.geometry?.coordinates;
  if (!rawCoords || rawCoords.length === 0) {
    throw new RoutingError(
      'ROUTE_NOT_FOUND',
      'No walking route geometry was returned for this destination.'
    );
  }

  const coordinates: UserCoordinates[] = rawCoords
    .filter(
      (pt): pt is number[] =>
        Array.isArray(pt) &&
        pt.length >= 2 &&
        typeof pt[0] === 'number' &&
        typeof pt[1] === 'number'
    )
    .map(([lng, lat]) => ({
      latitude: lat,
      longitude: lng,
    }));

  if (coordinates.length === 0) {
    throw new RoutingError(
      'ROUTE_NOT_FOUND',
      'No valid walking route coordinates were returned for this destination.'
    );
  }

  if (coordinates.length === 1) {
    coordinates.push({ ...coordinates[0] });
  }

  const segment = feature?.properties?.segments?.[0];
  const summary = feature?.properties?.summary;
  const totalDistanceMeters =
    typeof summary?.distance === 'number'
      ? summary.distance
      : typeof segment?.distance === 'number'
        ? segment.distance
        : 0;
  const totalDurationSeconds =
    typeof summary?.duration === 'number'
      ? summary.duration
      : typeof segment?.duration === 'number'
        ? segment.duration
        : Math.round(totalDistanceMeters / DEFAULT_WALKING_SPEED_MPS);

  const maxIdx = coordinates.length - 1;
  const rawSteps = segment?.steps ?? [];
  const steps: RouteStep[] =
    rawSteps.length > 0
      ? rawSteps.map((step) => {
          const wpStart = clampIndex(step.way_points?.[0] ?? 0, maxIdx);
          const wpEnd = clampIndex(step.way_points?.[1] ?? maxIdx, maxIdx);
          return {
            instruction: step.instruction?.trim() || 'Continue walking',
            distance: typeof step.distance === 'number' ? step.distance : 0,
            duration: typeof step.duration === 'number' ? step.duration : 0,
            type: step.type,
            name: step.name,
            wayPoints: [wpStart, Math.max(wpStart, wpEnd)],
          };
        })
      : [
          {
            instruction: 'Walk toward destination',
            distance: totalDistanceMeters,
            duration: totalDurationSeconds,
            type: 11,
            wayPoints: [0, maxIdx],
          },
        ];

  return {
    coordinates,
    totalDistanceMeters,
    totalDurationSeconds,
    steps,
  };
}

interface SegmentProjection {
  segmentIndex: number;
  t: number;
  projected: UserCoordinates;
  distanceMeters: number;
}

function projectPointOntoPolyline(
  point: UserCoordinates,
  coords: UserCoordinates[]
): SegmentProjection {
  const cosLat = Math.cos((point.latitude * Math.PI) / 180);
  const metersPerDegLat = 110540;
  const metersPerDegLon = 111320 * Math.max(0.1, cosLat);

  let bestSegIdx = 0;
  let bestT = 0;
  let bestDistSq = Number.POSITIVE_INFINITY;
  let bestProjected = coords[0];

  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i];
    const b = coords[i + 1];

    const ax = (a.longitude - point.longitude) * metersPerDegLon;
    const ay = (a.latitude - point.latitude) * metersPerDegLat;
    const bx = (b.longitude - point.longitude) * metersPerDegLon;
    const by = (b.latitude - point.latitude) * metersPerDegLat;

    const abx = bx - ax;
    const aby = by - ay;
    const lenSq = abx * abx + aby * aby;

    let t = 0;
    if (lenSq > 0) {
      t = Math.max(0, Math.min(1, -(ax * abx + ay * aby) / lenSq));
    }

    const px = ax + t * abx;
    const py = ay + t * aby;
    const distSq = px * px + py * py;

    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      bestSegIdx = i;
      bestT = t;
      bestProjected = {
        latitude: a.latitude + t * (b.latitude - a.latitude),
        longitude: a.longitude + t * (b.longitude - a.longitude),
      };
    }
  }

  return {
    segmentIndex: bestSegIdx,
    t: bestT,
    projected: bestProjected,
    distanceMeters: Math.sqrt(bestDistSq),
  };
}

function measurePolylineSliceMeters(
  coords: UserCoordinates[],
  startCoord: UserCoordinates,
  startSegIdx: number,
  endVertexIdx: number
): number {
  const clampedEnd = Math.max(0, Math.min(coords.length - 1, endVertexIdx));
  if (clampedEnd <= startSegIdx) {
    return calculateDistanceMeters(startCoord, coords[clampedEnd]);
  }

  let total = calculateDistanceMeters(startCoord, coords[startSegIdx + 1]);
  for (let i = startSegIdx + 1; i < clampedEnd; i++) {
    total += calculateDistanceMeters(coords[i], coords[i + 1]);
  }
  return total;
}

/**
 * Computes live remaining distance, walking ETA, active turn-by-turn step,
 * walked/remaining polyline slices, and arrival status from the user's current GPS position.
 */
export function computeNavigationProgress(
  userCoords: UserCoordinates,
  route: WalkingRoute | null,
  destination: UserCoordinates,
  currentStepIndex: number
): NavigationProgress {
  const directDistToTarget = calculateDistanceMeters(userCoords, destination);

  if (directDistToTarget <= ARRIVAL_THRESHOLD_METERS) {
    const lastStepIdx = route ? Math.max(0, route.steps.length - 1) : 0;
    return {
      remainingDistanceMeters: Math.round(directDistToTarget),
      remainingDurationSeconds: 0,
      activeStepIndex: lastStepIdx,
      distanceToNextStepMeters: 0,
      offRouteDistanceMeters: 0,
      remainingCoordinates: [userCoords, destination],
      walkedCoordinates: route ? route.coordinates : [],
      hasArrived: true,
    };
  }

  if (!route || route.coordinates.length < 2) {
    return {
      remainingDistanceMeters: Math.round(directDistToTarget),
      remainingDurationSeconds: Math.round(
        directDistToTarget / DEFAULT_WALKING_SPEED_MPS
      ),
      activeStepIndex: 0,
      distanceToNextStepMeters: Math.round(directDistToTarget),
      offRouteDistanceMeters: 0,
      remainingCoordinates: [userCoords, destination],
      walkedCoordinates: [],
      hasArrived: false,
    };
  }

  const coords = route.coordinates;
  const projection = projectPointOntoPolyline(userCoords, coords);
  const offRouteDistanceMeters = Math.round(projection.distanceMeters);

  const pathRemaining = measurePolylineSliceMeters(
    coords,
    projection.projected,
    projection.segmentIndex,
    coords.length - 1
  );
  const offRoutePenalty =
    projection.distanceMeters > 25 ? projection.distanceMeters : 0;
  const remainingDistanceMeters = Math.round(pathRemaining + offRoutePenalty);

  const rawSpeed =
    route.totalDurationSeconds > 0 && route.totalDistanceMeters > 0
      ? route.totalDistanceMeters / route.totalDurationSeconds
      : DEFAULT_WALKING_SPEED_MPS;
  const avgSpeedMps = Math.max(0.8, Math.min(2.2, rawSpeed));
  const remainingDurationSeconds = Math.round(
    remainingDistanceMeters / avgSpeedMps
  );

  const lastIdx = route.steps.length - 1;
  const finalStep = route.steps[lastIdx];
  const finalStepIsArrivalPoint =
    lastIdx > 0 &&
    (finalStep.type === 10 ||
      finalStep.wayPoints[0] === finalStep.wayPoints[1]);
  const maxAdvanceIdx = finalStepIsArrivalPoint ? lastIdx - 1 : lastIdx;

  let stepIdx = Math.max(0, Math.min(maxAdvanceIdx, currentStepIndex));
  while (stepIdx < maxAdvanceIdx) {
    const endWpIdx = route.steps[stepIdx].wayPoints[1];
    const distAlongToStepEnd = measurePolylineSliceMeters(
      coords,
      projection.projected,
      projection.segmentIndex,
      endWpIdx
    );
    if (
      projection.segmentIndex >= endWpIdx ||
      (projection.distanceMeters <= OFF_ROUTE_REROUTE_THRESHOLD_METERS &&
        distAlongToStepEnd <= STEP_ADVANCE_THRESHOLD_METERS)
    ) {
      stepIdx += 1;
    } else {
      break;
    }
  }

  const activeStepEndWpIdx = route.steps[stepIdx].wayPoints[1];
  const distanceToNextStepMeters = Math.round(
    measurePolylineSliceMeters(
      coords,
      projection.projected,
      projection.segmentIndex,
      activeStepEndWpIdx
    )
  );

  const rawRemaining: UserCoordinates[] =
    projection.distanceMeters > ARRIVAL_THRESHOLD_METERS
      ? [
          userCoords,
          projection.projected,
          ...coords.slice(projection.segmentIndex + 1),
        ]
      : [projection.projected, ...coords.slice(projection.segmentIndex + 1)];

  const remainingCoordinates = rawRemaining.filter((coord, idx, arr) => {
    if (idx === 0) return true;
    const prev = arr[idx - 1];
    return (
      coord.latitude !== prev.latitude || coord.longitude !== prev.longitude
    );
  });

  if (remainingCoordinates.length === 1) {
    remainingCoordinates.push(coords[coords.length - 1]);
  }

  const walkedCoordinates: UserCoordinates[] = [
    ...coords.slice(0, projection.segmentIndex + 1),
    projection.projected,
  ];

  return {
    remainingDistanceMeters,
    remainingDurationSeconds,
    activeStepIndex: stepIdx,
    distanceToNextStepMeters,
    offRouteDistanceMeters,
    remainingCoordinates,
    walkedCoordinates,
    hasArrived: false,
  };
}

export function formatNavigationDistance(meters: number): string {
  if (meters <= 0) {
    return '0 m';
  }
  if (meters < 1000) {
    return `${Math.max(1, Math.round(meters))} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

export function formatWalkingEta(
  seconds: number,
  language: Language = 'en'
): string {
  const { minUnit, hrUnit } = TRANSLATIONS[language].walkingNav;
  if (seconds <= 0) {
    return `0 ${minUnit}`;
  }
  if (seconds < 60) {
    return `< 1 ${minUnit}`;
  }
  const totalMinutes = Math.round(seconds / 60);
  if (totalMinutes < 60) {
    return `${totalMinutes} ${minUnit}`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} ${hrUnit} ${mins} ${minUnit}` : `${hours} ${hrUnit}`;
}

export function getStepIoniconName(
  step: RouteStep | null,
  hasArrived: boolean
): IoniconName {
  if (hasArrived || step?.type === 10) {
    return ICONS.flag.filled;
  }

  switch (step?.type) {
    case 0: // Left
    case 2: // Sharp left
    case 4: // Slight left
    case 12: // Keep left
      return ICONS.turnLeft.filled;
    case 1: // Right
    case 3: // Sharp right
    case 5: // Slight right
    case 13: // Keep right
      return ICONS.turnRight.filled;
    case 7: // Enter roundabout
    case 8: // Exit roundabout
      return ICONS.roundabout.filled;
    case 9: // U-turn
      return ICONS.uTurn.filled;
    case 6: // Straight
    case 11: // Head / depart
    default:
      break;
  }

  const lower = step?.instruction.toLowerCase() ?? '';
  if (lower.includes('left')) return ICONS.turnLeft.filled;
  if (lower.includes('right')) return ICONS.turnRight.filled;
  if (lower.includes('u-turn')) return ICONS.uTurn.filled;
  if (lower.includes('roundabout')) return ICONS.roundabout.filled;
  if (lower.includes('arrive')) return ICONS.flag.filled;
  return ICONS.arrowUp.filled;
}
