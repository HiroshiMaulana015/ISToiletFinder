import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Animated,
} from 'react-native';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SIZES,
  SPACING,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { FilterBar } from '../../components/FilterBar';
import { ToiletCard } from '../../components/ToiletCard';
import { Toast } from '../../components/Toast';
import {
  calculateDistanceKm,
  openToiletDirections,
} from '../../utils/location';

export default function MapScreen() {
  const router = useRouter();
  const mapRef = useRef<MapView | null>(null);
  const {
    filteredToilets,
    isLoading,
    userLocation,
    locationPermissionDenied,
    filters,
    toggleFilter,
    selectedToiletId,
    setSelectedToiletId,
    toastMessage,
    requestUserLocation,
  } = useAppContext();

  const [cardHeight, setCardHeight] = useState<number>(220);
  const buttonsBottomAnim = useRef(new Animated.Value(SPACING.md)).current;

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const selectedToilet = useMemo(
    () => filteredToilets.find((t) => t.id === selectedToiletId) ?? null,
    [filteredToilets, selectedToiletId]
  );

  // Smoothly animate the circular my-location button up above the detail card when selected, and back down when closed
  useEffect(() => {
    const targetBottom = selectedToilet
      ? cardHeight + SPACING.md + SPACING.sm
      : SPACING.md;

    Animated.timing(buttonsBottomAnim, {
      toValue: targetBottom,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [selectedToilet, cardHeight, buttonsBottomAnim]);

  // Automatically center the map on the selected toilet (including right after adding or updating)
  useEffect(() => {
    if (selectedToilet && mapRef.current) {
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
  }, [selectedToilet]);

  const selectedToiletDistanceKm = useMemo(() => {
    if (!selectedToilet) return 0;
    return calculateDistanceKm(
      referenceCoords.latitude,
      referenceCoords.longitude,
      selectedToilet.latitude,
      selectedToilet.longitude
    );
  }, [selectedToilet, referenceCoords]);

  const handleMapBackgroundPress = (event: MapPressEvent) => {
    if (event.nativeEvent.action !== 'marker-press') {
      setSelectedToiletId(null);
    }
  };

  const handleCenterOnMe = async () => {
    const coords = userLocation ?? (await requestUserLocation());
    if (!coords) {
      Alert.alert(
        'Location Permission Required',
        'Location permission was denied. Please enable location access in your phone settings to center the map on your position.'
      );
      return;
    }

    mapRef.current?.animateToRegion(
      {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.025,
        longitudeDelta: 0.025,
      },
      600
    );
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading Istanbul toilet map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={ISTANBUL_INITIAL_REGION}
        showsUserLocation={!locationPermissionDenied}
        showsMyLocationButton={false}
        onPress={handleMapBackgroundPress}
      >
        {filteredToilets.map((toilet) => (
          <Marker
            key={toilet.id}
            coordinate={{
              latitude: toilet.latitude,
              longitude: toilet.longitude,
            }}
            title={toilet.name}
            description={`${toilet.trust.badgeLabel} • ${
              toilet.isFree ? 'Free' : `₺${toilet.price}`
            }`}
            pinColor={
              toilet.trust.isVerified ? COLORS.verified : COLORS.unverified
            }
            onPress={() => setSelectedToiletId(toilet.id)}
          />
        ))}
      </MapView>

      {/* Auto-dismissing Toast notification at top of screen */}
      <Toast message={toastMessage} />

      {/* Top compact filter chips row and optional messages */}
      <View
        style={[
          styles.topOverlayWrapper,
          toastMessage ? styles.topOverlayBelowToast : null,
        ]}
      >
        <FilterBar
          floating
          filters={filters}
          onToggleFilter={toggleFilter}
        />

        {filteredToilets.length === 0 ? (
          <View style={styles.noMatchPill}>
            <Ionicons
              name={ICONS.info.outline}
              size={SIZES.smallIcon}
              color={COLORS.textSecondary}
            />
            <Text style={styles.noMatchText}>
              No toilets match these filters
            </Text>
          </View>
        ) : null}

        {locationPermissionDenied ? (
          <TouchableOpacity
            style={styles.permissionBanner}
            onPress={requestUserLocation}
            activeOpacity={0.85}
          >
            <Ionicons
              name={ICONS.warning.outline}
              size={SIZES.smallIcon}
              color={COLORS.danger}
            />
            <Text style={styles.permissionText}>
              Location permission denied. Tap here to retry enabling GPS.
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Floating circular my-location button (same height/diameter as filter button height) */}
      <Animated.View
        style={[styles.floatingButtonsColumn, { bottom: buttonsBottomAnim }]}
      >
        <Pressable
          onPress={handleCenterOnMe}
          accessibilityLabel="Reset my location view"
          style={({ pressed }) => [
            styles.circleButton,
            pressed ? styles.circleButtonActive : styles.circleButtonInactive,
          ]}
        >
          {({ pressed }) => (
            <Ionicons
              name={getIconName(ICONS.myLocation, pressed)}
              size={SIZES.mapButtonIcon}
              color={pressed ? COLORS.onPrimary : COLORS.primary}
            />
          )}
        </Pressable>
      </Animated.View>

      {/* Single-container bottom detail card for the selected toilet */}
      {selectedToilet ? (
        <View
          style={styles.bottomCardPositioner}
          onLayout={(event) => setCardHeight(event.nativeEvent.layout.height)}
        >
          <ToiletCard
            toilet={selectedToilet}
            distanceKm={selectedToiletDistanceKm}
            onPress={() => router.push(`/toilet/${selectedToilet.id}`)}
            onPressDirections={() =>
              openToiletDirections(
                selectedToilet.latitude,
                selectedToilet.longitude,
                selectedToilet.name
              )
            }
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  map: {
    flex: 1,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  topOverlayWrapper: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.md,
    right: SPACING.md,
    gap: SPACING.xs,
  },
  topOverlayBelowToast: {
    top: SPACING.xl + SPACING.lg,
  },
  noMatchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  noMatchText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
  },
  permissionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  permissionText: {
    flex: 1,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
  },
  floatingButtonsColumn: {
    position: 'absolute',
    right: SPACING.md,
    alignItems: 'center',
  },
  circleButton: {
    width: SIZES.filterChipHeight,
    height: SIZES.filterChipHeight,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  circleButtonActive: {
    backgroundColor: COLORS.primary,
  },
  circleButtonInactive: {
    backgroundColor: COLORS.surface,
  },
  bottomCardPositioner: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    bottom: SPACING.md,
  },
});
