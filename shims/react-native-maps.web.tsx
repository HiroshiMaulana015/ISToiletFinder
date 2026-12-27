import React, {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { StyleSheet, View } from 'react-native';
import { extractMarkerVisual } from './extractMarkerVisual';

export interface LatLng {
  latitude: number;
  longitude: number;
}

export interface Region extends LatLng {
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface Camera {
  center?: LatLng;
  heading?: number;
  pitch?: number;
  zoom?: number;
}

export interface MapPressEvent {
  nativeEvent: {
    coordinate: LatLng;
    action?: string;
  };
}

interface LeafletContextValue {
  map: any | null;
  L: any | null;
}

const LeafletContext = createContext<LeafletContextValue>({
  map: null,
  L: null,
});

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

let leafletPromise: Promise<any> | null = null;

function loadLeaflet(): Promise<any> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  const win = window as any;
  if (win.L) {
    return Promise.resolve(win.L);
  }
  if (leafletPromise) {
    return leafletPromise;
  }

  leafletPromise = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }

    const existingScript = document.querySelector(
      `script[src="${LEAFLET_JS}"]`
    ) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(win.L));
      existingScript.addEventListener('error', reject);
      return;
    }

    const script = document.createElement('script');
    script.src = LEAFLET_JS;
    script.async = true;
    script.onload = () => resolve(win.L);
    script.onerror = reject;
    document.head.appendChild(script);
  });

  return leafletPromise;
}

function deltaToZoom(latitudeDelta?: number): number {
  return Math.max(
    3,
    Math.min(18, Math.round(Math.log2(360 / Math.max(0.0005, latitudeDelta || 0.05))))
  );
}

function buildTeardropHtml(color: string, size: number): string {
  const dotSize = Math.max(6, Math.round(size * 0.36));
  return `<div style="width:${size}px;height:${size}px;border-radius:50% 50% 2px 50%;transform:rotate(45deg);background:${color};border:1.5px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.32);display:flex;align-items:center;justify-content:center;"><div style="width:${dotSize}px;height:${dotSize}px;border-radius:50%;background:#ffffff;"></div></div>`;
}

export interface MapViewProps {
  style?: any;
  initialRegion?: Region;
  region?: Region;
  pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only';
  onPress?: (event: MapPressEvent) => void;
  onPanDrag?: () => void;
  onRegionChangeComplete?: (region: Region) => void;
  children?: React.ReactNode;
  [key: string]: any;
}

const MapView = forwardRef<any, MapViewProps>(function WebMapView(
  {
    style,
    initialRegion,
    region,
    pointerEvents,
    onPress,
    onPanDrag,
    onRegionChangeComplete,
    children,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any | null>(null);
  const [leafletLib, setLeafletLib] = useState<any | null>(null);
  const [mapInstance, setMapInstance] = useState<any | null>(null);

  const onPressRef = useRef(onPress);
  const onPanDragRef = useRef(onPanDrag);
  const onRegionChangeCompleteRef = useRef(onRegionChangeComplete);
  onPressRef.current = onPress;
  onPanDragRef.current = onPanDrag;
  onRegionChangeCompleteRef.current = onRegionChangeComplete;

  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then((L) => {
        if (cancelled || !L || !containerRef.current || mapRef.current) return;

        const start = region ?? initialRegion ?? {
          latitude: 41.0082,
          longitude: 28.9784,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        };
        const isInteractive = pointerEvents !== 'none';

        const map = L.map(containerRef.current, {
          center: [start.latitude, start.longitude],
          zoom: deltaToZoom(start.latitudeDelta),
          zoomControl: false,
          attributionControl: false,
          dragging: isInteractive,
          scrollWheelZoom: isInteractive,
          doubleClickZoom: isInteractive,
          boxZoom: isInteractive,
          keyboard: isInteractive,
          tap: isInteractive,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
        }).addTo(map);

        map.on('click', (e: any) => {
          onPressRef.current?.({
            nativeEvent: {
              coordinate: {
                latitude: e.latlng.lat,
                longitude: e.latlng.lng,
              },
              action: 'press',
            },
          });
        });

        map.on('dragstart', () => {
          onPanDragRef.current?.();
        });

        map.on('moveend', () => {
          if (!onRegionChangeCompleteRef.current) return;
          const center = map.getCenter();
          const bounds = map.getBounds();
          const latDelta = Math.abs(
            bounds.getNorth() - bounds.getSouth()
          );
          const lngDelta = Math.abs(bounds.getEast() - bounds.getWest());
          onRegionChangeCompleteRef.current({
            latitude: center.lat,
            longitude: center.lng,
            latitudeDelta: latDelta || 0.02,
            longitudeDelta: lngDelta || 0.02,
          });
        });

        mapRef.current = map;
        setLeafletLib(L);
        setMapInstance(map);
      })
      .catch(() => {
        // Ignore Leaflet CDN load errors during SSR/offline fallback.
      });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !region) return;
    mapRef.current.setView(
      [region.latitude, region.longitude],
      deltaToZoom(region.latitudeDelta)
    );
  }, [region?.latitude, region?.longitude, region?.latitudeDelta]);

  useImperativeHandle(ref, () => ({
    animateToRegion(target: Region, duration = 350) {
      if (!mapRef.current || !target) return;
      mapRef.current.flyTo(
        [target.latitude, target.longitude],
        deltaToZoom(target.latitudeDelta),
        { duration: Math.max(0.15, duration / 1000) }
      );
    },
    animateCamera(camera: Camera, opts?: { duration?: number }) {
      if (!mapRef.current || !camera?.center) return;
      const zoom = camera.zoom ?? mapRef.current.getZoom();
      const duration = Math.max(0.15, (opts?.duration ?? 350) / 1000);
      mapRef.current.flyTo(
        [camera.center.latitude, camera.center.longitude],
        zoom,
        { duration }
      );
    },
    async getCamera() {
      if (!mapRef.current) {
        return {
          center: { latitude: 41.0082, longitude: 28.9784 },
          heading: 0,
          pitch: 0,
          zoom: 13,
        };
      }
      const center = mapRef.current.getCenter();
      return {
        center: { latitude: center.lat, longitude: center.lng },
        heading: 0,
        pitch: 0,
        zoom: mapRef.current.getZoom(),
      };
    },
    fitToCoordinates(coords: LatLng[]) {
      if (!mapRef.current || !leafletLib || !coords || coords.length === 0) {
        return;
      }
      const bounds = leafletLib.latLngBounds(
        coords.map((c) => [c.latitude, c.longitude])
      );
      mapRef.current.fitBounds(bounds, { padding: [48, 48] });
    },
  }));

  return (
    <LeafletContext.Provider value={{ map: mapInstance, L: leafletLib }}>
      <View
        style={[styles.container, style]}
        pointerEvents={pointerEvents}
      >
        <div
          ref={containerRef}
          style={{
            width: '100%',
            height: '100%',
            pointerEvents: pointerEvents === 'none' ? 'none' : 'auto',
          }}
        />
        {children}
      </View>
    </LeafletContext.Provider>
  );
});

export interface MarkerProps {
  coordinate: LatLng;
  pinColor?: string;
  draggable?: boolean;
  onPress?: (event: MapPressEvent) => void;
  onDragEnd?: (event: MapPressEvent) => void;
  children?: React.ReactNode;
  [key: string]: any;
}

export function Marker({
  coordinate,
  pinColor,
  draggable,
  onPress,
  onDragEnd,
  children,
}: MarkerProps) {
  const { map, L } = useContext(LeafletContext);
  const markerRef = useRef<any | null>(null);
  const onPressRef = useRef(onPress);
  const onDragEndRef = useRef(onDragEnd);
  onPressRef.current = onPress;
  onDragEndRef.current = onDragEnd;

  const visual = extractMarkerVisual(children, pinColor);

  useEffect(() => {
    if (!map || !L) return;

    const icon = L.divIcon({
      html: buildTeardropHtml(visual.color, visual.size),
      className: '',
      iconSize: [visual.size, visual.size],
      iconAnchor: [visual.size / 2, visual.size],
    });

    const marker = L.marker([coordinate.latitude, coordinate.longitude], {
      icon,
      draggable: Boolean(draggable),
    }).addTo(map);

    marker.on('click', (e: any) => {
      L.DomEvent.stopPropagation(e);
      const latlng = marker.getLatLng();
      onPressRef.current?.({
        nativeEvent: {
          coordinate: { latitude: latlng.lat, longitude: latlng.lng },
          action: 'marker-press',
        },
      });
    });

    marker.on('dragend', () => {
      const latlng = marker.getLatLng();
      onDragEndRef.current?.({
        nativeEvent: {
          coordinate: { latitude: latlng.lat, longitude: latlng.lng },
        },
      });
    });

    markerRef.current = marker;

    return () => {
      marker.remove();
      markerRef.current = null;
    };
  }, [map, L, draggable]);

  useEffect(() => {
    if (!markerRef.current || !L) return;
    markerRef.current.setLatLng([coordinate.latitude, coordinate.longitude]);
    markerRef.current.setIcon(
      L.divIcon({
        html: buildTeardropHtml(visual.color, visual.size),
        className: '',
        iconSize: [visual.size, visual.size],
        iconAnchor: [visual.size / 2, visual.size],
      })
    );
  }, [
    coordinate.latitude,
    coordinate.longitude,
    visual.color,
    visual.size,
    L,
  ]);

  return null;
}

export interface CircleProps {
  center: LatLng;
  radius: number;
  strokeColor?: string;
  strokeWidth?: number;
  fillColor?: string;
}

export function Circle({
  center,
  radius,
  strokeColor,
  strokeWidth,
  fillColor,
}: CircleProps) {
  const { map, L } = useContext(LeafletContext);
  const circleRef = useRef<any | null>(null);

  useEffect(() => {
    if (!map || !L) return;
    const circle = L.circle([center.latitude, center.longitude], {
      radius,
      color: strokeColor || '#305CDE',
      weight: strokeWidth ?? 2,
      fillColor: fillColor || strokeColor || '#305CDE',
      fillOpacity: 0.2,
    }).addTo(map);
    circleRef.current = circle;

    return () => {
      circle.remove();
      circleRef.current = null;
    };
  }, [map, L]);

  useEffect(() => {
    if (!circleRef.current) return;
    circleRef.current.setLatLng([center.latitude, center.longitude]);
    circleRef.current.setRadius(radius);
  }, [center.latitude, center.longitude, radius]);

  return null;
}

export interface PolylineProps {
  coordinates: LatLng[];
  strokeColor?: string;
  strokeWidth?: number;
  lineDashPattern?: number[];
  [key: string]: any;
}

export function Polyline({
  coordinates,
  strokeColor,
  strokeWidth,
  lineDashPattern,
}: PolylineProps) {
  const { map, L } = useContext(LeafletContext);
  const lineRef = useRef<any | null>(null);

  useEffect(() => {
    if (!map || !L) return;
    const line = L.polyline(
      coordinates.map((c) => [c.latitude, c.longitude]),
      {
        color: strokeColor || '#305CDE',
        weight: strokeWidth ?? 4,
        dashArray: lineDashPattern?.join(','),
      }
    ).addTo(map);
    lineRef.current = line;

    return () => {
      line.remove();
      lineRef.current = null;
    };
  }, [map, L]);

  useEffect(() => {
    if (!lineRef.current) return;
    lineRef.current.setLatLngs(
      coordinates.map((c) => [c.latitude, c.longitude])
    );
    lineRef.current.setStyle({
      color: strokeColor || '#305CDE',
      weight: strokeWidth ?? 4,
      dashArray: lineDashPattern?.join(','),
    });
  }, [coordinates, strokeColor, strokeWidth, lineDashPattern]);

  return null;
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

export default MapView;
