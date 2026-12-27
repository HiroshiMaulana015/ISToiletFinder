import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  GLASS_CHROME,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { ToiletMapMarker } from '../../components/ToiletMapMarker';
import { Toast } from '../../components/Toast';
import { UserCoordinates } from '../../utils/location';
import {
  computeNavigationProgress,
  fetchWalkingRoute,
  formatNavigationDistance,
  formatWalkingEta,
  getStepIoniconName,
  NavigationProgress,
  OFF_ROUTE_REROUTE_THRESHOLD_METERS,
  RoutingError,
  WalkingRoute,
} from '../../utils/routing';

type NavigationPhase =
  | 'requesting-gps'
  | 'fetching-route'
  | 'ready'
  | 'permission-denied';

export default function WalkingNavigationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView | null>(null);
  const watchSubRef = useRef<Location.LocationSubscription | null>(null);
  const activeStepIndexRef = useRef<number>(0);
  const hasShownArrivalToastRef = useRef<boolean>(false);
  const isFollowingUserRef = useRef<boolean>(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const latestRouteRef = useRef<WalkingRoute | null>(null);
  const latestCoordsRef = useRef<UserCoordinates | null>(null);
  const latestHeadingRef = useRef<number | null>(null);
  const isReroutingRef = useRef<boolean>(false);
  const lastRerouteAtRef = useRef<number>(0);
  const rerouteAbortRef = useRef<AbortController | null>(null);

  const {
    toilets,
    userLocation,
    language,
    t,
    syncUserLocation,
    openExternalDirectionsForToilet,
  } = useAppContext();

  const languageRef = useRef(language);
  languageRef.current = language;
  const tRef = useRef(t);
  tRef.current = t;

  const toilet = useMemo(
    () => toilets.find((item) => item.id === id) ?? null,
    [toilets, id]
  );

  const [navPhase, setNavPhase] = useState<NavigationPhase>('requesting-gps');
  const [routeError, setRouteError] = useState<string | null>(null);
  const [liveCoords, setLiveCoords] = useState<UserCoordinates | null>(
    userLocation
  );
  const [route, setRoute] = useState<WalkingRoute | null>(null);
  const [progress, setProgress] = useState<NavigationProgress | null>(null);
  const [isFollowingUser, setIsFollowingUser] = useState<boolean>(true);
  const [isRerouting, setIsRerouting] = useState<boolean>(false);
  const [arrivalToast, setArrivalToast] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  const userLocationRef = useRef<UserCoordinates | null>(userLocation);
  userLocationRef.current = userLocation;
  latestCoordsRef.current = liveCoords;

  useEffect(() => {
    if (!arrivalToast) return;
    const timer = setTimeout(() => setArrivalToast(null), 3500);
    return () => clearTimeout(timer);
  }, [arrivalToast]);

  useEffect(() => {
    if (!toilet) return;

    let cancelled = false;
    const abortController = new AbortController();
    const destination: UserCoordinates = {
      latitude: toilet.latitude,
      longitude: toilet.longitude,
    };

    activeStepIndexRef.current = 0;
    hasShownArrivalToastRef.current = false;
    isFollowingUserRef.current = true;
    latestRouteRef.current = null;
    isReroutingRef.current = false;
    lastRerouteAtRef.current = 0;
    setIsFollowingUser(true);
    setIsRerouting(false);
    setRouteError(null);
    setNavPhase('requesting-gps');

    async function startNavigation() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (cancelled) return;

        if (status !== 'granted') {
          setNavPhase('permission-denied');
          setRouteError(tRef.current.walkingNav.permissionDeniedError);
          return;
        }

        let startCoords: UserCoordinates | null = userLocationRef.current;
        try {
          const currentPos = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
          });
          startCoords = {
            latitude: currentPos.coords.latitude,
            longitude: currentPos.coords.longitude,
          };
        } catch {
          try {
            const lastKnown = await Location.getLastKnownPositionAsync();
            if (lastKnown) {
              startCoords = {
                latitude: lastKnown.coords.latitude,
                longitude: lastKnown.coords.longitude,
              };
            }
          } catch {
            // Keep context userLocation fallback if available
          }
        }

        if (cancelled) return;

        if (!startCoords) {
          setNavPhase('permission-denied');
          setRouteError(tRef.current.walkingNav.gpsAcquireError);
          return;
        }

        setLiveCoords(startCoords);
        latestCoordsRef.current = startCoords;
        syncUserLocation(startCoords);

        mapRef.current?.animateToRegion(
          {
            latitude: startCoords.latitude,
            longitude: startCoords.longitude,
            latitudeDelta: 0.0045,
            longitudeDelta: 0.0045,
          },
          450
        );

        setNavPhase('fetching-route');

        try {
          const fetchedRoute = await fetchWalkingRoute(
            startCoords,
            destination,
            abortController.signal,
            languageRef.current
          );
          if (cancelled) return;
          latestRouteRef.current = fetchedRoute;
          setRoute(fetchedRoute);
          setRouteError(null);
        } catch (err) {
          if (cancelled) return;
          if (err instanceof Error && err.name === 'AbortError') return;
          latestRouteRef.current = null;
          setRoute(null);
          if (err instanceof RoutingError) {
            setRouteError(err.message);
          } else {
            setRouteError(tRef.current.walkingNav.routeCalcError);
          }
        }

        const initialProgress = computeNavigationProgress(
          startCoords,
          latestRouteRef.current,
          destination,
          0
        );
        activeStepIndexRef.current = initialProgress.activeStepIndex;
        setProgress(initialProgress);
        setNavPhase('ready');

        if (initialProgress.hasArrived && !hasShownArrivalToastRef.current) {
          hasShownArrivalToastRef.current = true;
          setArrivalToast(tRef.current.walkingNav.arrivedToast(toilet!.name));
        }

        const subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.BestForNavigation,
            distanceInterval: 3,
            timeInterval: 2000,
          },
          (loc) => {
            if (cancelled) return;
            const nextCoords: UserCoordinates = {
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
            };
            latestCoordsRef.current = nextCoords;
            if (loc.coords.heading != null && loc.coords.heading >= 0) {
              latestHeadingRef.current = loc.coords.heading;
            }
            setLiveCoords(nextCoords);
            syncUserLocation(nextCoords);

            const activeRoute = latestRouteRef.current;
            const nextProgress = computeNavigationProgress(
              nextCoords,
              activeRoute,
              destination,
              activeStepIndexRef.current
            );
            activeStepIndexRef.current = nextProgress.activeStepIndex;
            setProgress(nextProgress);

            if (nextProgress.hasArrived && !hasShownArrivalToastRef.current) {
              hasShownArrivalToastRef.current = true;
              setArrivalToast(tRef.current.walkingNav.arrivedToast(toilet!.name));
            }

            if (isFollowingUserRef.current) {
              mapRef.current?.animateCamera(
                {
                  center: nextCoords,
                  ...(loc.coords.heading != null && loc.coords.heading >= 0
                    ? { heading: loc.coords.heading }
                    : {}),
                },
                { duration: 450 }
              );
            }

            // Automatic off-route rerouting if user walks >50m off the route polyline
            if (
              activeRoute &&
              !nextProgress.hasArrived &&
              nextProgress.offRouteDistanceMeters >
                OFF_ROUTE_REROUTE_THRESHOLD_METERS &&
              !isReroutingRef.current &&
              Date.now() - lastRerouteAtRef.current >= 10000
            ) {
              isReroutingRef.current = true;
              lastRerouteAtRef.current = Date.now();
              setIsRerouting(true);

              rerouteAbortRef.current?.abort();
              const rerouteCtrl = new AbortController();
              rerouteAbortRef.current = rerouteCtrl;

              void (async () => {
                try {
                  const updatedRoute = await fetchWalkingRoute(
                    nextCoords,
                    destination,
                    rerouteCtrl.signal,
                    languageRef.current
                  );
                  if (cancelled || rerouteCtrl.signal.aborted) return;

                  latestRouteRef.current = updatedRoute;
                  setRoute(updatedRoute);
                  setRouteError(null);
                  activeStepIndexRef.current = 0;

                  const currentPos = latestCoordsRef.current ?? nextCoords;
                  const reroutedProgress = computeNavigationProgress(
                    currentPos,
                    updatedRoute,
                    destination,
                    0
                  );
                  activeStepIndexRef.current = reroutedProgress.activeStepIndex;
                  setProgress(reroutedProgress);
                } catch (rerouteErr) {
                  if (
                    cancelled ||
                    (rerouteErr instanceof Error &&
                      rerouteErr.name === 'AbortError')
                  ) {
                    return;
                  }
                  if (rerouteErr instanceof RoutingError) {
                    setRouteError(rerouteErr.message);
                  }
                } finally {
                  isReroutingRef.current = false;
                  if (!cancelled) {
                    setIsRerouting(false);
                  }
                }
              })();
            }
          }
        );

        if (cancelled) {
          subscription.remove();
          return;
        }
        watchSubRef.current = subscription;
      } catch {
        if (cancelled) return;
        setNavPhase('ready');
        setRouteError(tRef.current.walkingNav.liveGpsError);
      }
    }

    void startNavigation();

    return () => {
      cancelled = true;
      abortController.abort();
      rerouteAbortRef.current?.abort();
      rerouteAbortRef.current = null;
      if (watchSubRef.current) {
        watchSubRef.current.remove();
        watchSubRef.current = null;
      }
    };
  }, [toilet, retryCount, syncUserLocation]);

  const handleEndNavigation = () => {
    rerouteAbortRef.current?.abort();
    rerouteAbortRef.current = null;
    if (watchSubRef.current) {
      watchSubRef.current.remove();
      watchSubRef.current = null;
    }
    router.back();
  };

  const handleRecenter = () => {
    isFollowingUserRef.current = true;
    setIsFollowingUser(true);
    if (liveCoords) {
      mapRef.current?.animateToRegion(
        {
          latitude: liveCoords.latitude,
          longitude: liveCoords.longitude,
          latitudeDelta: 0.0038,
          longitudeDelta: 0.0038,
        },
        400
      );
    }
  };

  const pauseFollowingOnManualPan = () => {
    if (isFollowingUserRef.current) {
      isFollowingUserRef.current = false;
      setIsFollowingUser(false);
    }
  };

  if (!toilet) {
    return (
      <View style={styles.notFoundContainer}>
        <StatusBar style="dark" />
        <Ionicons
          name={ICONS.warning.outline}
          size={SIZES.headerCircleButton}
          color={COLORS.danger}
        />
        <Text style={styles.notFoundTitle}>{t.walkingNav.notFoundTitle}</Text>
        <Text style={styles.notFoundSubtitle}>
          {t.walkingNav.notFoundSubtitle}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.notFoundBackBtn,
            pressed ? styles.notFoundBackBtnPressed : null,
          ]}
          onPress={() => router.back()}
        >
          <Text style={styles.notFoundBackBtnText}>{t.walkingNav.goBack}</Text>
        </Pressable>
      </View>
    );
  }

  const destinationCoords: UserCoordinates = {
    latitude: toilet.latitude,
    longitude: toilet.longitude,
  };
  const initialCenter = liveCoords ?? destinationCoords;

  const hasArrived = progress?.hasArrived ?? false;
  const activeStep =
    route && progress
      ? (route.steps[progress.activeStepIndex] ?? null)
      : null;

  const isLoadingPhase =
    navPhase === 'requesting-gps' ||
    navPhase === 'fetching-route' ||
    isRerouting;

  const bannerDistanceLabel = hasArrived
    ? t.walkingNav.arrivedBang
    : navPhase === 'requesting-gps'
      ? t.walkingNav.locating
      : navPhase === 'fetching-route'
        ? t.walkingNav.calculating
        : isRerouting
          ? t.walkingNav.rerouting
          : navPhase === 'permission-denied'
            ? t.walkingNav.gpsOff
            : progress
              ? formatNavigationDistance(progress.distanceToNextStepMeters)
              : '...';

  const bannerInstructionText = hasArrived
    ? t.walkingNav.arrivedAt(toilet.name)
    : navPhase === 'requesting-gps'
      ? t.walkingNav.acquiringGps
      : navPhase === 'fetching-route'
        ? t.walkingNav.findingRoute
        : isRerouting
          ? t.walkingNav.recalculatingRoute
          : navPhase === 'permission-denied'
            ? t.walkingNav.locationRequired
            : activeStep?.instruction ?? t.walkingNav.walkToward(toilet.name);

  const stepIconName = getStepIoniconName(activeStep, hasArrived);

  const remainingEtaText = hasArrived
    ? t.walkingNav.arrived
    : progress
      ? formatWalkingEta(progress.remainingDurationSeconds, language)
      : `-- ${t.walkingNav.minUnit}`;

  const remainingDistanceText = progress
    ? formatNavigationDistance(progress.remainingDistanceMeters)
    : '-- m';

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      {/* Full-screen Map with Manual Pan Detection */}
      <View
        style={styles.mapContainer}
        onTouchStart={(e) => {
          touchStartRef.current = {
            x: e.nativeEvent.pageX,
            y: e.nativeEvent.pageY,
          };
        }}
        onTouchMove={(e) => {
          if (!touchStartRef.current) return;
          const dx = e.nativeEvent.pageX - touchStartRef.current.x;
          const dy = e.nativeEvent.pageY - touchStartRef.current.y;
          if (Math.hypot(dx, dy) > 8) {
            pauseFollowingOnManualPan();
          }
        }}
      >
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: initialCenter.latitude,
            longitude: initialCenter.longitude,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005,
          }}
          showsUserLocation={navPhase !== 'permission-denied'}
          showsMyLocationButton={false}
          showsCompass={false}
          mapPadding={{ top: 140, right: 20, bottom: 220, left: 20 }}
          onPanDrag={pauseFollowingOnManualPan}
        >
          {/* Active Walking Route Polylines */}
          {route ? (
            <>
              {progress && progress.walkedCoordinates.length >= 2 ? (
                <Polyline
                  coordinates={progress.walkedCoordinates}
                  strokeColor={COLORS.routeLineWalked}
                  strokeWidth={5}
                  lineCap="round"
                  lineJoin="round"
                />
              ) : null}
              {(() => {
                const activePolyline =
                  progress && progress.remainingCoordinates.length >= 2
                    ? progress.remainingCoordinates
                    : route.coordinates;
                return activePolyline.length >= 2 ? (
                  <>
                    <Polyline
                      coordinates={activePolyline}
                      strokeColor={COLORS.routeLineCasing}
                      strokeWidth={9}
                      lineCap="round"
                      lineJoin="round"
                    />
                    <Polyline
                      coordinates={activePolyline}
                      strokeColor={COLORS.routeLine}
                      strokeWidth={5}
                      lineCap="round"
                      lineJoin="round"
                    />
                  </>
                ) : null;
              })()}
            </>
          ) : null}

          {/* Straight-line fallback polyline if ORS routing is unavailable */}
          {!route && liveCoords ? (
            <Polyline
              coordinates={[liveCoords, destinationCoords]}
              strokeColor={COLORS.routeLine}
              strokeWidth={4}
              lineDashPattern={[6, 6]}
              lineCap="round"
            />
          ) : null}

          {/* Destination Toilet Marker */}
          <ToiletMapMarker
            toilet={toilet}
            isSelected
            onPress={() => {}}
          />
        </MapView>
      </View>

      {/* Top Turn-by-Turn Instruction Banner & Feedback */}
      <View
        style={[
          styles.topOverlay,
          { top: Math.max(insets.top, SPACING.md) },
        ]}
        pointerEvents="box-none"
      >
        <View style={styles.instructionBanner}>
          <View
            style={[
              styles.maneuverIconBox,
              hasArrived ? styles.maneuverIconBoxArrived : null,
            ]}
          >
            {isLoadingPhase ? (
              <ActivityIndicator size="small" color={COLORS.onPrimary} />
            ) : (
              <Ionicons
                name={stepIconName}
                size={SIZES.floatingTabIconSize + 4}
                color={COLORS.onPrimary}
              />
            )}
          </View>

          <View style={styles.instructionTextCol}>
            <View style={styles.instructionTopRow}>
              <Text style={styles.maneuverDistanceText} numberOfLines={1}>
                {bannerDistanceLabel}
              </Text>
              {route && progress && !hasArrived ? (
                <View style={styles.stepPill}>
                  <Text style={styles.stepPillText}>
                    {t.walkingNav.stepOf(
                      progress.activeStepIndex + 1,
                      route.steps.length
                    )}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.instructionBodyText} numberOfLines={2}>
              {bannerInstructionText}
            </Text>
          </View>
        </View>

        {arrivalToast ? (
          <View style={styles.toastWrapper} pointerEvents="none">
            <Toast message={arrivalToast} />
          </View>
        ) : null}

        {routeError ? (
          <View style={styles.errorCard}>
            <Ionicons
              name={ICONS.warning.filled}
              size={SIZES.cardTrustIcon}
              color={COLORS.danger}
            />
            <Text style={styles.errorCardText}>{routeError}</Text>
            <Pressable
              style={({ pressed }) => [
                styles.retryButton,
                pressed ? styles.retryButtonPressed : null,
              ]}
              onPress={() => setRetryCount((c) => c + 1)}
            >
              <Text style={styles.retryButtonText}>{t.common.retry}</Text>
            </Pressable>
          </View>
        ) : null}
      </View>

      {/* Bottom Floating Recenter Pill + Navigation Control Card */}
      <View style={styles.bottomOverlay} pointerEvents="box-none">
        {!isFollowingUser && liveCoords ? (
          <View style={styles.recenterRow} pointerEvents="box-none">
            <Pressable
              style={({ pressed }) => [
                styles.recenterPill,
                pressed ? styles.recenterPillPressed : null,
              ]}
              onPress={handleRecenter}
              accessibilityLabel="Recenter map on your location"
            >
              <Ionicons
                name={ICONS.myLocation.filled}
                size={SIZES.detailIcon}
                color={COLORS.glassText}
                style={styles.glassIconShadow}
              />
              <Text style={styles.recenterPillText}>{t.walkingNav.recenter}</Text>
            </Pressable>
          </View>
        ) : null}

        <View
          style={[
            styles.bottomCard,
            { paddingBottom: Math.max(insets.bottom, SPACING.md) },
          ]}
        >
          {/* Destination Name + Free/Price Badge */}
          <View style={styles.destinationRow}>
            <View style={styles.destinationTitleWrap}>
              <Text style={styles.destinationName} numberOfLines={1}>
                {toilet.name}
              </Text>
              {toilet.trust.isVerified ? (
                <Ionicons
                  name={ICONS.confirm.filled}
                  size={SIZES.mapButtonIcon}
                  color={COLORS.verified}
                  accessibilityLabel="Verified"
                />
              ) : null}
            </View>

            <View style={styles.priceBadge}>
              <Text style={styles.priceBadgeText}>
                {toilet.isFree ? t.common.free : `₺${toilet.price}`}
              </Text>
            </View>
          </View>

          {/* Remaining Walking ETA & Distance */}
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Ionicons
                name={ICONS.walk.outline}
                size={SIZES.detailIcon}
                color={hasArrived ? COLORS.verified : COLORS.nearMeSurface}
              />
              <Text
                style={[
                  styles.etaValueText,
                  hasArrived ? styles.etaArrivedText : null,
                ]}
              >
                {remainingEtaText}
              </Text>
            </View>

            <Text style={styles.metricDot}>•</Text>

            <Text style={styles.remainingDistText}>
              {t.walkingNav.remainingSuffix(remainingDistanceText)}
            </Text>
          </View>

          {/* Primary End Navigation + Secondary External Map Fallback */}
          <View style={styles.actionsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.endNavButton,
                pressed ? styles.endNavButtonPressed : null,
              ]}
              onPress={handleEndNavigation}
              accessibilityLabel={t.walkingNav.endNavigation}
            >
              <Ionicons
                name={ICONS.closePlain.filled}
                size={SIZES.mapButtonIcon}
                color={COLORS.onPrimary}
              />
              <Text style={styles.endNavButtonText}>
                {t.walkingNav.endNavigation}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.externalMapButton,
                pressed ? styles.externalMapButtonPressed : null,
              ]}
              onPress={() => void openExternalDirectionsForToilet(toilet)}
              accessibilityLabel={t.walkingNav.externalMap}
            >
              <Ionicons
                name={ICONS.externalOpen.outline}
                size={SIZES.detailIcon}
                color={COLORS.text}
              />
              <Text style={styles.externalMapButtonText}>
                {t.walkingNav.externalMap}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  notFoundTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  notFoundSubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  notFoundBackBtn: {
    backgroundColor: COLORS.primary,
    height: SIZES.appleButtonMd,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundBackBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  notFoundBackBtnText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  topOverlay: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    gap: SPACING.sm,
  },
  instructionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.darkBorder,
    ...APPLE_SHADOWS.floating,
  },
  maneuverIconBox: {
    width: SIZES.bottomPillHeight,
    height: SIZES.bottomPillHeight,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.nearMeSurface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  maneuverIconBoxArrived: {
    backgroundColor: COLORS.verified,
  },
  instructionTextCol: {
    flex: 1,
    gap: SPACING.xs,
  },
  instructionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  maneuverDistanceText: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  stepPill: {
    backgroundColor: COLORS.tabPillActiveBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  stepPillText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.nearMeIconInactive,
  },
  instructionBodyText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.onPrimary,
    lineHeight: 20,
  },
  toastWrapper: {
    position: 'relative',
    height: 48,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    ...APPLE_SHADOWS.card,
  },
  errorCardText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
  },
  retryButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  retryButtonPressed: {
    backgroundColor: COLORS.dangerDark,
  },
  retryButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  recenterRow: {
    alignItems: 'flex-end',
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm + 2,
  },
  recenterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs + 2,
    height: SIZES.filterChipHeight + 4,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    ...GLASS_CHROME.surface,
  },
  recenterPillPressed: {
    ...GLASS_CHROME.surfacePressed,
  },
  glassIconShadow: {
    ...GLASS_CHROME.contentShadow,
  },
  recenterPillText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.glassText,
    ...GLASS_CHROME.contentShadow,
  },
  bottomCard: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.sheet,
    borderTopRightRadius: RADIUS.sheet,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md + 4,
    paddingTop: SPACING.md + 2,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    ...APPLE_SHADOWS.floating,
  },
  destinationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  destinationTitleWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  destinationName: {
    flexShrink: 1,
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.cardTitle,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  priceBadge: {
    backgroundColor: COLORS.iosTintedBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  priceBadgeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  etaValueText: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.nearMeSurface,
  },
  etaArrivedText: {
    color: COLORS.verified,
  },
  metricDot: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
  },
  remainingDistText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  endNavButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.danger,
  },
  endNavButtonPressed: {
    backgroundColor: COLORS.dangerDark,
  },
  endNavButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  externalMapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonLg,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
  },
  externalMapButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  externalMapButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
});
