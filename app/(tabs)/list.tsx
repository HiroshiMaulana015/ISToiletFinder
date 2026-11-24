import React, { useMemo, useState } from 'react';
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
  ICONS,
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SPACING,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { FilterBar, ToiletFilters } from '../../components/FilterBar';
import { ToiletCard } from '../../components/ToiletCard';
import { calculateDistanceKm } from '../../utils/location';
import { isToiletOpenNow } from '../../utils/openingHours';
import { ToiletWithTrust } from '../../types';

interface ToiletWithDistance {
  toilet: ToiletWithTrust;
  distanceKm: number;
}

const INITIAL_FILTERS: ToiletFilters = {
  freeOnly: false,
  accessibleOnly: false,
  openNowOnly: false,
};

export default function ListScreen() {
  const router = useRouter();
  const {
    toilets,
    isLoading,
    userLocation,
    locationPermissionDenied,
    requestUserLocation,
  } = useAppContext();

  const [filters, setFilters] = useState<ToiletFilters>(INITIAL_FILTERS);

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };

  const handleToggleFilter = (key: keyof ToiletFilters) => {
    setFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const filteredAndSortedToilets = useMemo<ToiletWithDistance[]>(() => {
    return toilets
      .filter((toilet) => {
        if (filters.freeOnly && !toilet.isFree) {
          return false;
        }
        if (filters.accessibleOnly && !toilet.types.accessible) {
          return false;
        }
        if (filters.openNowOnly && !isToiletOpenNow(toilet.openingHours)) {
          return false;
        }
        return true;
      })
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
  }, [toilets, filters, referenceCoords.latitude, referenceCoords.longitude]);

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
      <FilterBar filters={filters} onToggleFilter={handleToggleFilter} />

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
            Location permission denied. Distances shown from central Istanbul — tap to retry GPS.
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          Showing {filteredAndSortedToilets.length} of {toilets.length} toilets • Sorted by distance
        </Text>
      </View>

      {filteredAndSortedToilets.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyCard}>
            <Ionicons
              name={ICONS.info.outline}
              size={44}
              color={COLORS.inactive}
            />
            <Text style={styles.emptyTitle}>No Matching Toilets</Text>
            <Text style={styles.emptySubtitle}>
              No public toilets match your active filters. Try turning off one of the filters or reset all filters below.
            </Text>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={handleResetFilters}
              activeOpacity={0.85}
            >
              <Text style={styles.resetButtonText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <FlatList
          data={filteredAndSortedToilets}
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
    fontWeight: '600',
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
    fontWeight: '600',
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
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  emptySubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  resetButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    minHeight: 46,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  resetButtonText: {
    color: COLORS.onPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
});
