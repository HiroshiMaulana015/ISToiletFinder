import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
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
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { FilterBar } from '../../components/FilterBar';
import { ToiletCard } from '../../components/ToiletCard';
import { calculateDistanceKm } from '../../utils/location';
import { ToiletWithTrust } from '../../types';

interface ToiletWithDistance {
  toilet: ToiletWithTrust;
  distanceKm: number;
}

export default function ListScreen() {
  const router = useRouter();
  const {
    toilets,
    filteredToilets,
    isLoading,
    userLocation,
    locationPermissionDenied,
    filters,
    toggleFilter,
    resetFilters,
    requestUserLocation,
  } = useAppContext();

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const sortedToilets = useMemo<ToiletWithDistance[]>(() => {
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
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [filteredToilets, referenceCoords.latitude, referenceCoords.longitude]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading nearby toilets...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FilterBar
        filters={filters}
        onToggleFilter={toggleFilter}
      />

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
            Location permission denied. Distances shown from central Istanbul — tap to retry GPS.
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          Showing {sortedToilets.length} of {toilets.length} toilets • Sorted by distance
        </Text>
      </View>

      {sortedToilets.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyCard}>
            <Ionicons
              name={ICONS.info.outline}
              size={SIZES.mapCircleButton}
              color={COLORS.inactive}
            />
            <Text style={styles.emptyTitle}>No toilets match these filters</Text>
            <Text style={styles.emptySubtitle}>
              Try turning off one of the filters above or reset all filters below.
            </Text>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetFilters}
              activeOpacity={0.85}
            >
              <Text style={styles.resetButtonText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <FlatList
          data={sortedToilets}
          keyExtractor={(item) => item.toilet.id}
          renderItem={({ item }) => (
            <ToiletCard
              toilet={item.toilet}
              distanceKm={item.distanceKm}
              onPress={() => router.push(`/toilet/${item.toilet.id}`)}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
  permissionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.danger,
  },
  permissionText: {
    flex: 1,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
  },
  summaryBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    backgroundColor: COLORS.primaryLight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.primary,
  },
  listContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
  },
  emptyTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  emptySubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  resetButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    minHeight: SIZES.mapCircleButton,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  resetButtonText: {
    color: COLORS.onPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.detail,
  },
});
