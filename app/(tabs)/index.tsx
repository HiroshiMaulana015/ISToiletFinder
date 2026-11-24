import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  ICONS,
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SPACING,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { ToiletCard } from '../../components/ToiletCard';
import { Toast } from '../../components/Toast';
import { calculateDistanceKm } from '../../utils/location';

export default function MapScreen() {
  const router = useRouter();
  const mapRef = useRef<MapView | null>(null);
  const {
    toilets,
    isLoading,
    userLocation,
    locationPermissionDenied,
    selectedToiletId,
    setSelectedToiletId,
    toastMessage,
    requestUserLocation,
  } = useAppContext();

  const [isCenteredOnUser, setIsCenteredOnUser] = useState<boolean>(false);

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const selectedToilet = useMemo(
    () => toilets.find((t) => t.id === selectedToiletId) ?? null,
    [toilets, selectedToiletId]
  );

  // Automatically center the map on the selected toilet (including right after adding or updating)
  useEffect(() => {
    if (selectedToilet && mapRef.current) {
      setIsCenteredOnUser(false);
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

    setIsCenteredOnUser(true);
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

  const handleResetToIstanbul = () => {
    setIsCenteredOnUser(false);
    setSelectedToiletId(null);
    mapRef.current?.animateToRegion(ISTANBUL_INITIAL_REGION, 600);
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
        {toilets.map((toilet) => (
          <Marker
            key={toilet.id}
            coordinate={{
              latitude: toilet.latitude,
              longitude: toilet.longitude,
            }}
            title={toilet.name}
            description={`${toilet.trust.badgeLabel} • ${
              toilet.isFree ? 'Free' : `${toilet.price} TRY`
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

      {/* Top overlay: legend and location permission edge-case banner */}
      <View
        style={[
          styles.topOverlay,
          toastMessage ? styles.topOverlayBelowToast : null,
        ]}
      >
        <View style={styles.legendCard}>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendDot, { backgroundColor: COLORS.verified }]}
            />
            <Text style={styles.legendText}>Verified</Text>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendDot, { backgroundColor: COLORS.unverified }]}
            />
            <Text style={styles.legendText}>Unverified</Text>
          </View>
          <TouchableOpacity onPress={handleResetToIstanbul} activeOpacity={0.7}>
            <Text style={styles.resetViewLink}>Reset Istanbul View</Text>
          </TouchableOpacity>
        </View>

        {locationPermissionDenied ? (
          <TouchableOpacity
            style={styles.permissionBanner}
            onPress={requestUserLocation}
            activeOpacity={0.85}
          >
            <Ionicons
              name={ICONS.warning.outline}
              size={18}
              color={COLORS.danger}
            />
            <Text style={styles.permissionText}>
              Location permission denied. Tap here to retry enabling GPS.
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Floating "Center on Me" button */}
      <TouchableOpacity
        style={[
          styles.centerButton,
          isCenteredOnUser
            ? styles.centerButtonActive
            : styles.centerButtonInactive,
        ]}
        onPress={handleCenterOnMe}
        activeOpacity={0.85}
      >
        <Ionicons
          name={getIconName(ICONS.location, isCenteredOnUser)}
          size={20}
          color={isCenteredOnUser ? COLORS.onPrimary : COLORS.primary}
        />
        <Text
          style={[
            styles.centerButtonText,
            { color: isCenteredOnUser ? COLORS.onPrimary : COLORS.primary },
          ]}
        >
          Center on me
        </Text>
      </TouchableOpacity>

      {/* Selected toilet bottom preview card */}
      {selectedToilet ? (
        <View style={styles.previewContainer}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewHeaderLabel}>
              Selected Toilet (Tap card for full details)
            </Text>
            <TouchableOpacity
              onPress={() => setSelectedToiletId(null)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={ICONS.close.filled}
                size={22}
                color={COLORS.inactive}
              />
            </TouchableOpacity>
          </View>
          <ToiletCard
            toilet={selectedToilet}
            distanceKm={selectedToiletDistanceKm}
            onPress={() => router.push(`/toilet/${selectedToilet.id}`)}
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
  topOverlay: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.md,
    right: SPACING.md,
    gap: SPACING.xs,
  },
  topOverlayBelowToast: {
    top: 62,
  },
  legendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: RADIUS.full,
  },
  legendText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.text,
  },
  resetViewLink: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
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
    fontWeight: '600',
    color: COLORS.danger,
  },
  centerButton: {
    position: 'absolute',
    right: SPACING.md,
    bottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    minHeight: 46,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  centerButtonActive: {
    backgroundColor: COLORS.primary,
  },
  centerButtonInactive: {
    backgroundColor: COLORS.surface,
  },
  centerButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  previewContainer: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    bottom: 68,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  previewHeaderLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});
