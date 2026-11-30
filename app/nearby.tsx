import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import MapView, { Circle } from 'react-native-maps';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SIZES,
  SPACING,
  USER_LOCATION_RADIUS_METERS,
} from '../constants/theme';
import { useAppContext } from '../context/AppContext';
import { FilterBar } from '../components/FilterBar';
import { SwipeableToiletCard } from '../components/SwipeableToiletCard';
import { ToiletMapMarker } from '../components/ToiletMapMarker';
import { calculateDistanceKm } from '../utils/location';
import { ToiletWithTrust } from '../types';

interface NearbyToiletItem {
  toilet: ToiletWithTrust;
  distanceKm: number;
}

export default function NearbyToiletsScreen() {
  const router = useRouter();
  const { selectedId: routeSelectedId } = useLocalSearchParams<{
    selectedId?: string;
  }>();
  const insets = useSafeAreaInsets();
  const mapWindowRef = useRef<MapView | null>(null);
  const {
    filteredToilets,
    userLocation,
    locationPermissionDenied,
    filters,
    toggleFilter,
    openDirectionsForToilet,
  } = useAppContext();

  const [selectedId, setSelectedId] = useState<string | null>(
    routeSelectedId ?? null
  );

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const maxRadiusKm = USER_LOCATION_RADIUS_METERS / 1000;

  const nearbyToilets = useMemo<NearbyToiletItem[]>(() => {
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
      .filter((item) => item.distanceKm <= maxRadiusKm)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [
    filteredToilets,
    referenceCoords.latitude,
    referenceCoords.longitude,
    maxRadiusKm,
  ]);

  const selectedNearbyItem = useMemo(
    () => nearbyToilets.find((item) => item.toilet.id === selectedId) ?? null,
    [nearbyToilets, selectedId]
  );

  useEffect(() => {
    if (!routeSelectedId) return;
    setSelectedId(routeSelectedId);
    const target = nearbyToilets.find(
      (item) => item.toilet.id === routeSelectedId
    );
    if (target) {
      mapWindowRef.current?.animateToRegion(
        {
          latitude: target.toilet.latitude,
          longitude: target.toilet.longitude,
          latitudeDelta: 0.009,
          longitudeDelta: 0.009,
        },
        400
      );
    }
  }, [routeSelectedId, nearbyToilets]);

  const handleSelectToilet = (toilet: ToiletWithTrust) => {
    setSelectedId((prev) => {
      const nextId = prev === toilet.id ? null : toilet.id;
      if (nextId) {
        mapWindowRef.current?.animateToRegion(
          {
            latitude: toilet.latitude,
            longitude: toilet.longitude,
            latitudeDelta: 0.009,
            longitudeDelta: 0.009,
          },
          400
        );
      }
      return nextId;
    });
  };

  return (
    <View style={styles.container}>
      {/* Rectangle Map Window showing user position, 500m circle, and nearby toilet points */}
      <View style={styles.mapWindowWrapper}>
        <MapView
          ref={mapWindowRef}
          style={styles.mapWindow}
          initialRegion={{
            latitude: referenceCoords.latitude,
            longitude: referenceCoords.longitude,
            latitudeDelta: 0.012,
            longitudeDelta: 0.012,
          }}
          showsUserLocation={!locationPermissionDenied}
          showsMyLocationButton={false}
        >
          {!locationPermissionDenied && userLocation ? (
            <Circle
              center={{
                latitude: userLocation.latitude,
                longitude: userLocation.longitude,
              }}
              radius={USER_LOCATION_RADIUS_METERS}
              strokeWidth={1.5}
              strokeColor={COLORS.radiusStroke}
              fillColor={COLORS.radiusFill}
            />
          ) : null}

          {nearbyToilets.map(({ toilet }) => (
            <ToiletMapMarker
              key={toilet.id}
              toilet={toilet}
              isSelected={toilet.id === selectedId}
              onPress={() => handleSelectToilet(toilet)}
            />
          ))}
        </MapView>
      </View>

      {/* Filter Bar directly under the rectangle map window */}
      <FilterBar filters={filters} onToggleFilter={toggleFilter} />

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          {nearbyToilets.length} within {USER_LOCATION_RADIUS_METERS} m • Tap card to select, swipe left for details
        </Text>
      </View>

      {nearbyToilets.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyCard}>
            <Ionicons
              name={ICONS.info.outline}
              size={SIZES.headerCircleButton}
              color={COLORS.inactive}
            />
            <Text style={styles.emptyTitle}>No toilets within 500 m</Text>
            <Text style={styles.emptySubtitle}>
              No matching public toilets were found inside a 500-meter radius of your location.
            </Text>
          </View>
        </View>
      ) : (
        <FlatList
          data={nearbyToilets}
          keyExtractor={(item) => item.toilet.id}
          renderItem={({ item }) => (
            <SwipeableToiletCard
              toilet={item.toilet}
              distanceKm={item.distanceKm}
              style={
                item.toilet.id === selectedId
                  ? styles.selectedCardDarker
                  : undefined
              }
              onPress={() => handleSelectToilet(item.toilet)}
              onSwipeLeftToDetail={() => {
                setSelectedId(item.toilet.id);
                router.push(`/toilet/${item.toilet.id}`);
              }}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Bottom Directions Button (appears when one of the cards is pressed/selected) */}
      {selectedNearbyItem ? (
        <View
          style={[
            styles.bottomDirectionsBar,
            { paddingBottom: Math.max(insets.bottom, SPACING.md) },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.directionsBottomButton,
              pressed ? styles.directionsBottomButtonPressed : null,
            ]}
            onPress={() => openDirectionsForToilet(selectedNearbyItem.toilet)}
          >
            <Ionicons
              name={ICONS.location.filled}
              size={SIZES.detailIcon}
              color={COLORS.onPrimary}
            />
            <Text style={styles.directionsBottomButtonText}>Directions</Text>
          </Pressable>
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
  mapWindowWrapper: {
    width: '100%',
    height: SIZES.nearbyMapHeight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
  },
  mapWindow: {
    flex: 1,
  },
  summaryBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    backgroundColor: COLORS.primaryLight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.primary,
  },
  listContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  selectedCardDarker: {
    backgroundColor: COLORS.cardPressed,
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    width: '100%',
    ...APPLE_SHADOWS.card,
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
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
  },
  bottomDirectionsBar: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  directionsBottomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.primary,
  },
  directionsBottomButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  directionsBottomButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
});
