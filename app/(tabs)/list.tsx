import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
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
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { FilterBar } from '../../components/FilterBar';
import { SwipeableToiletCard } from '../../components/SwipeableToiletCard';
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
    openDirectionsForToilet,
    t,
  } = useAppContext();

  const [selectedId, setSelectedId] = useState<string | null>(null);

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
        <Text style={styles.loadingText}>{t.list.loading}</Text>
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
            {t.list.permissionBanner}
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          {t.list.summary(sortedToilets.length, toilets.length)}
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
            <Text style={styles.emptyTitle}>{t.list.emptyTitle}</Text>
            <Text style={styles.emptySubtitle}>
              {t.list.emptySubtitle}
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
        </View>
      ) : (
        <FlatList
          data={sortedToilets}
          keyExtractor={(item) => item.toilet.id}
          renderItem={({ item }) => (
            <SwipeableToiletCard
              toilet={item.toilet}
              distanceKm={item.distanceKm}
              style={item.toilet.id === selectedId ? styles.selectedCard : undefined}
              onPress={() =>
                setSelectedId((prev) =>
                  prev === item.toilet.id ? null : item.toilet.id
                )
              }
              onSwipeLeftToDetail={() => {
                setSelectedId(item.toilet.id);
                router.push(`/toilet/${item.toilet.id}`);
              }}
              onPressDirections={
                item.toilet.id === selectedId
                  ? () => openDirectionsForToilet(item.toilet)
                  : undefined
              }
              onPressDetails={
                item.toilet.id === selectedId
                  ? () => router.push(`/toilet/${item.toilet.id}`)
                  : undefined
              }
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
    fontFamily: FONTS.body,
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
    fontFamily: FONTS.body,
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
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.primary,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SIZES.floatingTabBarClearance,
    gap: SPACING.sm,
  },
  selectedCard: {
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
    marginBottom: SPACING.lg,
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
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.detail,
  },
});
