import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import MapView, { Circle, MapPressEvent } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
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
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SIZES,
  SPACING,
  USER_LOCATION_RADIUS_METERS,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { FilterBar } from '../../components/FilterBar';
import { SwipeableToiletCard } from '../../components/SwipeableToiletCard';
import { ToiletMapMarker } from '../../components/ToiletMapMarker';
import { Toast } from '../../components/Toast';
import { calculateDistanceKm } from '../../utils/location';
import { ToiletWithTrust } from '../../types';

interface NearbyToiletWithDistance {
  toilet: ToiletWithTrust;
  distanceKm: number;
}

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const mapRef = useRef<MapView | null>(null);
  const listRef = useRef<FlatList<NearbyToiletWithDistance> | null>(null);

  const {
    filteredToilets,
    isLoading,
    isOffline,
    t,
    userLocation,
    locationPermissionDenied,
    filters,
    toggleFilter,
    resetFilters,
    selectedToiletId,
    setSelectedToiletId,
    toastMessage,
    showToast,
    requestUserLocation,
    openDirectionsForToilet,
    pendingNearMeActivation,
    setPendingNearMeActivation,
  } = useAppContext();

  const [isNearby500mMode, setIsNearby500mMode] = useState<boolean>(false);
  const [isSingleSelectedMode, setIsSingleSelectedMode] =
    useState<boolean>(false);
  const [mapHeading, setMapHeading] = useState<number>(0);
  const nearMeScale = useRef(new Animated.Value(1)).current;

  const handleNearMePressIn = () => {
    Animated.spring(nearMeScale, {
      toValue: 0.91,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handleNearMePressOut = () => {
    Animated.spring(nearMeScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 28,
      bounciness: 8,
    }).start();
  };

  const mapHeroHeight = Math.round(screenHeight * 0.63);

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const maxRadiusKm = USER_LOCATION_RADIUS_METERS / 1000;

  // Top 10 most popular filtered toilets ranked by direction clicks (then confirmations, then distance)
  const popularTopTen = useMemo<NearbyToiletWithDistance[]>(() => {
    return filteredToilets
      .map((toilet) => ({
        toilet,
        distanceKm: calculateDistanceKm(
          referenceCoords.latitude,
          referenceCoords.longitude,
          toilet.latitude,
          toilet.longitude
        ),
      }))
      .sort(
        (a, b) =>
          b.toilet.directionClicks - a.toilet.directionClicks ||
          b.toilet.trust.confirmationCount - a.toilet.trust.confirmationCount ||
          a.distanceKm - b.distanceKm
      )
      .slice(0, 10);
  }, [
    filteredToilets,
    referenceCoords.latitude,
    referenceCoords.longitude,
  ]);

  // All filtered toilets within 500 meters of the user's location, sorted nearest first
  const nearbyWithin500m = useMemo<NearbyToiletWithDistance[]>(() => {
    if (!userLocation) return [];
    return filteredToilets
      .map((toilet) => ({
        toilet,
        distanceKm: calculateDistanceKm(
          userLocation.latitude,
          userLocation.longitude,
          toilet.latitude,
          toilet.longitude
        ),
      }))
      .filter((item) => item.distanceKm <= maxRadiusKm)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [filteredToilets, userLocation, maxRadiusKm]);

  const nearbyTopThree = useMemo(
    () => nearbyWithin500m.slice(0, 3),
    [nearbyWithin500m]
  );
  const hasMoreThanThreeNearby = nearbyWithin500m.length > 3;

  const selectedToilet = useMemo(
    () => filteredToilets.find((t) => t.id === selectedToiletId) ?? null,
    [filteredToilets, selectedToiletId]
  );

  // Automatically center the map when a single toilet is selected
  useEffect(() => {
    if (!isNearby500mMode && selectedToilet && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: selectedToilet.latitude,
          longitude: selectedToilet.longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        },
        600
      );
    }
  }, [selectedToilet, isNearby500mMode]);

  const selectedToiletDistanceKm = useMemo(() => {
    if (!selectedToilet) return 0;
    return calculateDistanceKm(
      referenceCoords.latitude,
      referenceCoords.longitude,
      selectedToilet.latitude,
      selectedToilet.longitude
    );
  }, [selectedToilet, referenceCoords]);

  const isShowingSingleSelected =
    Boolean(selectedToilet) &&
    (isSingleSelectedMode ||
      (!isNearby500mMode &&
        !popularTopTen.some((item) => item.toilet.id === selectedToilet!.id)));

  const displayedItems = useMemo<NearbyToiletWithDistance[]>(() => {
    if (isShowingSingleSelected && selectedToilet) {
      return [{ toilet: selectedToilet, distanceKm: selectedToiletDistanceKm }];
    }
    if (isNearby500mMode) {
      return nearbyTopThree;
    }
    return popularTopTen;
  }, [
    isShowingSingleSelected,
    selectedToilet,
    selectedToiletDistanceKm,
    isNearby500mMode,
    nearbyTopThree,
    popularTopTen,
  ]);

  const handleCloseCards = () => {
    setIsSingleSelectedMode(false);
    setIsNearby500mMode(false);
    setSelectedToiletId(null);
  };

  const handleMapBackgroundPress = (event: MapPressEvent) => {
    if (event.nativeEvent.action !== 'marker-press') {
      handleCloseCards();
    }
  };

  const handleMarkerPress = (toiletId: string) => {
    const currentList = isNearby500mMode ? nearbyTopThree : popularTopTen;
    const idxInCurrentList = currentList.findIndex(
      (item) => item.toilet.id === toiletId
    );

    if (idxInCurrentList >= 0) {
      setIsSingleSelectedMode(false);
      setSelectedToiletId(toiletId);
      listRef.current?.scrollToIndex({
        index: idxInCurrentList,
        animated: true,
        viewPosition: 0.1,
      });
      return;
    }

    // Outside of top-10 popular list or Map-page 3-card within-500m list:
    const isInside500m = nearbyWithin500m.some(
      (item) => item.toilet.id === toiletId
    );
    if (isInside500m) {
      setSelectedToiletId(toiletId);
      router.push({
        pathname: '/nearby',
        params: { selectedId: toiletId },
      });
      return;
    }

    setIsNearby500mMode(false);
    setIsSingleSelectedMode(true);
    setSelectedToiletId(toiletId);
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  };

  // Centers on user's GPS position and opens the 500 m nearby list
  const activateNearMeOnMap = useCallback(
    async (isAutoLaunch = false) => {
      setIsSingleSelectedMode(false);
      setIsNearby500mMode(true);

      const coords = userLocation ?? (await requestUserLocation());
      if (!coords) {
        setIsNearby500mMode(false);
        if (!isAutoLaunch) {
          Alert.alert(
            t.map.permissionAlertTitle,
            t.map.permissionAlertBody
          );
        }
        return;
      }

      mapRef.current?.animateToRegion(
        {
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 0.014,
          longitudeDelta: 0.014,
        },
        600
      );

      const nearbyNow = filteredToilets
        .map((toilet) => ({
          toilet,
          distanceKm: calculateDistanceKm(
            coords.latitude,
            coords.longitude,
            toilet.latitude,
            toilet.longitude
          ),
        }))
        .filter((item) => item.distanceKm <= maxRadiusKm)
        .sort((a, b) => a.distanceKm - b.distanceKm);

      setSelectedToiletId(null);
      if (nearbyNow.length === 0) {
        showToast(t.map.noToilets500mToast);
      }
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    },
    [
      userLocation,
      requestUserLocation,
      filteredToilets,
      maxRadiusKm,
      setSelectedToiletId,
      showToast,
    ]
  );

  const activateNearMeRef = useRef(activateNearMeOnMap);
  activateNearMeRef.current = activateNearMeOnMap;

  useEffect(() => {
    if (isLoading || !pendingNearMeActivation) {
      return;
    }

    // Start in default Popular Toilets view, then switch to Within 500 m after 0.5s
    setIsSingleSelectedMode(false);
    setIsNearby500mMode(false);
    setSelectedToiletId(null);

    const timer = setTimeout(() => {
      setPendingNearMeActivation(false);
      void activateNearMeRef.current(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [
    isLoading,
    pendingNearMeActivation,
    setPendingNearMeActivation,
    setSelectedToiletId,
  ]);

  // Toggles 500m nearby mode on/off when Near Me is pressed
  const handleCenterOnMe = async () => {
    if (isNearby500mMode) {
      setIsSingleSelectedMode(false);
      setIsNearby500mMode(false);
      setSelectedToiletId(null);
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
      return;
    }

    await activateNearMeOnMap();
  };

  const handleResetCompass = () => {
    mapRef.current?.animateCamera(
      { heading: 0, pitch: 0 },
      { duration: 350 }
    );
    setMapHeading(0);
  };

  const handleRegionChangeComplete = async () => {
    try {
      const camera = await mapRef.current?.getCamera();
      if (camera && typeof camera.heading === 'number') {
        setMapHeading(camera.heading);
      }
    } catch {
      // Ignore if map ref is unmounted
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <StatusBar style="dark" />
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>{t.map.loading}</Text>
      </View>
    );
  }

  const sectionTitle = isShowingSingleSelected
    ? t.map.selectedToilet
    : isNearby500mMode
      ? t.map.within500m
      : t.map.popularToilets;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Top Rounded Map Container */}
      <View style={[styles.mapHeroShadow, { height: mapHeroHeight }]}>
        <View style={styles.mapHeroClipped}>
          <MapView
            ref={mapRef}
            style={styles.map}
            initialRegion={ISTANBUL_INITIAL_REGION}
            showsUserLocation={Boolean(userLocation) && !locationPermissionDenied}
            showsMyLocationButton={false}
            showsCompass={false}
            onRegionChangeComplete={handleRegionChangeComplete}
            onPress={handleMapBackgroundPress}
          >
            {/* 500-meter radius circle around the user's current GPS position (shown only when Near Me is active) */}
            {isNearby500mMode && !locationPermissionDenied && userLocation ? (
              <Circle
                center={{
                  latitude: userLocation.latitude,
                  longitude: userLocation.longitude,
                }}
                radius={USER_LOCATION_RADIUS_METERS}
                strokeWidth={2}
                strokeColor={COLORS.radiusStroke}
                fillColor={COLORS.radiusFill}
              />
            ) : null}

            {/* Unclipped location pin markers: Green when open, Red when closed */}
            {filteredToilets.map((toilet) => (
              <ToiletMapMarker
                key={toilet.id}
                toilet={toilet}
                isSelected={toilet.id === selectedToiletId}
                onPress={() => handleMarkerPress(toilet.id)}
              />
            ))}
          </MapView>

          {/* Dark top gradient behind Toilet Finder title */}
          <LinearGradient
            colors={['rgba(10,13,18,0.85)', 'rgba(10,13,18,0)']}
            style={styles.topTitleGradient}
            pointerEvents="none"
          />

          {/* Top Floating Bar: Compass Reset (left), App Title (center), Add Toilet (right) */}
          <View
            style={[
              styles.topFloatingBar,
              { top: Math.max(insets.top, SPACING.md) + SPACING.xs },
            ]}
            pointerEvents="box-none"
          >
            <Pressable
              style={({ pressed }) => [
                styles.topActionCircleButton,
                pressed ? styles.topActionCircleButtonPressed : null,
              ]}
              onPress={handleResetCompass}
              accessibilityLabel={t.map.compassA11y}
            >
              <Ionicons
                name={ICONS.compass.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.glassText}
                style={[
                  styles.glassIconShadow,
                  { transform: [{ rotate: `${-mapHeading}deg` }] },
                ]}
              />
            </Pressable>

            <Text
              style={styles.floatingAppTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {t.map.appTitle}
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.topActionCircleButton,
                pressed ? styles.topActionCircleButtonPressed : null,
              ]}
              onPress={() => router.push('/(tabs)/add')}
              accessibilityLabel={t.map.addA11y}
            >
              <Ionicons
                name={ICONS.addPlain.filled}
                size={SIZES.cardTrustIcon + 2}
                color={COLORS.glassText}
                style={styles.glassIconShadow}
              />
            </Pressable>
          </View>

          {/* Auto-dismissing Toast positioned cleanly below the floating bar */}
          {toastMessage ? (
            <View
              style={[
                styles.toastPositioner,
                {
                  top:
                    Math.max(insets.top, SPACING.md) +
                    SIZES.headerCircleButton +
                    SPACING.sm +
                    SPACING.xs,
                },
              ]}
              pointerEvents="box-none"
            >
              <Toast message={toastMessage} />
            </View>
          ) : null}

          {/* Bottom Floating Filter Chips */}
          <View style={styles.filterOverlayBottom}>
            <FilterBar
              floating
              filters={filters}
              onToggleFilter={toggleFilter}
            />
          </View>
        </View>
      </View>

      {/* Lower White "Nearby" Section */}
      <View style={styles.lowerSection}>
        {isOffline ? (
          <Pressable
            style={({ pressed }) => [
              styles.offlineBanner,
              pressed ? styles.permissionBannerPressed : null,
            ]}
            onPress={() => router.push('/guide')}
          >
            <Ionicons
              name={ICONS.wifiOff.outline}
              size={SIZES.smallIcon}
              color={COLORS.primary}
            />
            <Text style={styles.offlineBannerText}>
              {t.map.offlineBanner}
            </Text>
            <Ionicons
              name={ICONS.chevronRight.outline}
              size={SIZES.smallIcon}
              color={COLORS.primary}
            />
          </Pressable>
        ) : null}

        {locationPermissionDenied ? (
          <Pressable
            style={({ pressed }) => [
              styles.permissionBanner,
              pressed ? styles.permissionBannerPressed : null,
            ]}
            onPress={requestUserLocation}
          >
            <Ionicons
              name={ICONS.warning.outline}
              size={SIZES.smallIcon}
              color={COLORS.danger}
            />
            <Text style={styles.permissionText}>
              {t.map.permissionBanner}
            </Text>
          </Pressable>
        ) : null}

        {/* Section Header Row */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
        </View>

        {/* Scrollable Toilet Cards List */}
        {filteredToilets.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name={ICONS.info.outline}
              size={SIZES.mapCircleButton}
              color={COLORS.inactive}
            />
            <Text style={styles.emptyTitle}>{t.map.emptyFilterTitle}</Text>
            <Text style={styles.emptySubtitle}>
              {t.map.emptyFilterSubtitle}
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.resetButton,
                pressed ? styles.resetButtonPressed : null,
              ]}
              onPress={resetFilters}
            >
              <Text style={styles.resetButtonText}>{t.common.resetFilters}</Text>
            </Pressable>
          </View>
        ) : isNearby500mMode &&
          !isShowingSingleSelected &&
          nearbyTopThree.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name={ICONS.info.outline}
              size={SIZES.mapCircleButton}
              color={COLORS.inactive}
            />
            <Text style={styles.emptyTitle}>{t.map.empty500mTitle}</Text>
            <Text style={styles.emptySubtitle}>
              {t.map.empty500mSubtitle}
            </Text>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={displayedItems}
            keyExtractor={(item) => item.toilet.id}
            showsVerticalScrollIndicator={false}
            onScrollToIndexFailed={(info) => {
              setTimeout(() => {
                listRef.current?.scrollToOffset({
                  offset: info.averageItemLength * info.index,
                  animated: true,
                });
              }, 80);
            }}
            contentContainerStyle={[
              styles.listContent,
              {
                paddingBottom: SIZES.floatingTabBarClearance + insets.bottom,
              },
            ]}
            renderItem={({ item }) => (
              <SwipeableToiletCard
                toilet={item.toilet}
                distanceKm={item.distanceKm}
                style={[
                  styles.mapListCard,
                  item.toilet.id === selectedToiletId
                    ? styles.mapListCardSelected
                    : null,
                ]}
                onPress={() => {
                  if (item.toilet.id === selectedToiletId) {
                    setIsSingleSelectedMode(false);
                    setSelectedToiletId(null);
                  } else {
                    setSelectedToiletId(item.toilet.id);
                  }
                }}
                onSwipeLeftToDetail={() => {
                  setSelectedToiletId(item.toilet.id);
                  router.push(`/toilet/${item.toilet.id}`);
                }}
                onPressDirections={
                  item.toilet.id === selectedToiletId
                    ? () => openDirectionsForToilet(item.toilet)
                    : undefined
                }
                onPressDetails={
                  item.toilet.id === selectedToiletId
                    ? () => router.push(`/toilet/${item.toilet.id}`)
                    : undefined
                }
              />
            )}
            ListFooterComponent={
              !isShowingSingleSelected &&
              isNearby500mMode &&
              hasMoreThanThreeNearby ? (
                <Pressable
                  style={({ pressed }) => [
                    styles.showMoreFooterCard,
                    pressed ? styles.showMoreFooterCardPressed : null,
                  ]}
                  onPress={() => router.push('/nearby')}
                >
                  <Text style={styles.showMoreText}>
                    {t.map.showMore500m}
                  </Text>
                  <View style={styles.showMoreIconCircle}>
                    <Ionicons
                      name={ICONS.arrowForward.outline}
                      size={SIZES.detailIcon}
                      color={COLORS.primary}
                    />
                  </View>
                </Pressable>
              ) : !isShowingSingleSelected &&
                !isNearby500mMode &&
                popularTopTen.length === 10 ? (
                <Pressable
                  style={({ pressed }) => [
                    styles.showMoreFooterCard,
                    pressed ? styles.showMoreFooterCardPressed : null,
                  ]}
                  onPress={() => router.push('/(tabs)/list')}
                >
                  <Text style={styles.showMoreText}>{t.map.showMore}</Text>
                  <View style={styles.showMoreIconCircle}>
                    <Ionicons
                      name={ICONS.arrowForward.outline}
                      size={SIZES.detailIcon}
                      color={COLORS.primary}
                    />
                  </View>
                </Pressable>
              ) : undefined
            }
          />
        )}
      </View>

      {/* Floating Near Me Button at Bottom Right (aligned with FloatingTabBar) */}
      <Animated.View
        style={[
          styles.nearMeFloatingWrapper,
          {
            bottom: Math.max(insets.bottom, SPACING.md),
            transform: [{ scale: nearMeScale }],
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.nearMeFloatingPill,
            isNearby500mMode
              ? pressed
                ? styles.nearMeFloatingPillActivePressed
                : styles.nearMeFloatingPillActive
              : pressed
                ? styles.nearMeFloatingPillIdlePressed
                : styles.nearMeFloatingPillIdle,
          ]}
          onPressIn={handleNearMePressIn}
          onPressOut={handleNearMePressOut}
          onPress={handleCenterOnMe}
          accessibilityRole="button"
          accessibilityState={isNearby500mMode ? { selected: true } : {}}
          accessibilityLabel={t.map.nearMeA11y}
        >
          <Ionicons
            name={getIconName(ICONS.myLocation, isNearby500mMode)}
            size={SIZES.floatingTabIconSize}
            color={
              isNearby500mMode ? COLORS.onPrimary : COLORS.nearMeIconInactive
            }
          />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  mapHeroShadow: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: RADIUS.heroMap,
    borderBottomRightRadius: RADIUS.heroMap,
    borderCurve: CORNER_CURVE,
    ...APPLE_SHADOWS.card,
  },
  mapHeroClipped: {
    flex: 1,
    borderBottomLeftRadius: RADIUS.heroMap,
    borderBottomRightRadius: RADIUS.heroMap,
    borderCurve: CORNER_CURVE,
    overflow: 'hidden',
    backgroundColor: COLORS.iosSecondaryFill,
  },
  map: {
    flex: 1,
  },
  topTitleGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
  },
  topFloatingBar: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  topActionCircleButton: {
    width: SIZES.headerCircleButton,
    height: SIZES.headerCircleButton,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...GLASS_CHROME.surface,
  },
  topActionCircleButtonPressed: {
    ...GLASS_CHROME.surfacePressed,
  },
  glassIconShadow: {
    ...GLASS_CHROME.contentShadow,
  },
  floatingAppTitle: {
    flex: 1,
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
    textAlign: 'center',
  },
  toastPositioner: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 100,
  },
  filterOverlayBottom: {
    position: 'absolute',
    bottom: SPACING.sm + 2,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.filterChipGap,
  },
  nearMeFloatingWrapper: {
    position: 'absolute',
    right: SPACING.md,
  },
  nearMeFloatingPill: {
    width: SIZES.floatingTabBarHeight,
    height: SIZES.floatingTabBarHeight,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    ...APPLE_SHADOWS.floating,
  },
  nearMeFloatingPillIdle: {
    backgroundColor: COLORS.nearMeSurface,
    borderColor: COLORS.nearMeBorder,
  },
  nearMeFloatingPillIdlePressed: {
    backgroundColor: COLORS.nearMeSurfacePressed,
    borderColor: COLORS.nearMeBorder,
  },
  nearMeFloatingPillActive: {
    backgroundColor: COLORS.nearMeSurfaceActive,
    borderColor: COLORS.nearMeBorderActive,
  },
  nearMeFloatingPillActivePressed: {
    backgroundColor: COLORS.nearMeSurfaceActivePressed,
    borderColor: COLORS.nearMeBorderActive,
  },
  lowerSection: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  permissionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  permissionBannerPressed: {
    opacity: 0.85,
  },
  permissionText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
  },
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.iosTintedBg,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  offlineBannerText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.primary,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm + 4,
    paddingBottom: SPACING.xs + 2,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  mapListCard: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.transparent,
    shadowOpacity: 0,
    elevation: 0,
  },
  mapListCardSelected: {
    backgroundColor: COLORS.cardPressed,
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  emptyCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.lg,
    marginHorizontal: SPACING.md,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  emptySubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  resetButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    height: SIZES.appleButtonMd,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  resetButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  resetButtonText: {
    fontFamily: FONTS.body,
    color: COLORS.onPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
  },
  showMoreFooterCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  showMoreFooterCardPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  showMoreIconCircle: {
    width: SIZES.appleButtonSm,
    height: SIZES.appleButtonSm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosTintedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  showMoreText: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
});
