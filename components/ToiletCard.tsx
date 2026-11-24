import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../constants/theme';
import { ToiletWithTrust } from '../types';
import { formatDistance } from '../utils/location';
import { formatOpeningHours, isToiletOpenNow } from '../utils/openingHours';
import { VerifiedBadge } from './VerifiedBadge';

interface ToiletCardProps {
  toilet: ToiletWithTrust;
  distanceKm: number;
  onPress: () => void;
}

export function ToiletCard({ toilet, distanceKm, onPress }: ToiletCardProps) {
  const isOpen = isToiletOpenNow(toilet.openingHours);
  const hoursLabel = formatOpeningHours(toilet.openingHours);

  const enabledTypeLabels: string[] = [];
  if (toilet.types.sit) enabledTypeLabels.push('Sit');
  if (toilet.types.squat) enabledTypeLabels.push('Squat');
  if (toilet.types.urinal) enabledTypeLabels.push('Urinal');
  if (toilet.types.accessible) enabledTypeLabels.push('Accessible');

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {toilet.name}
        </Text>
        <VerifiedBadge trust={toilet.trust} />
      </View>

      {toilet.address ? (
        <Text style={styles.address} numberOfLines={1}>
          {toilet.address}
        </Text>
      ) : null}

      <View style={styles.tagsRow}>
        <View style={styles.distanceTag}>
          <Ionicons name={ICONS.pin.outline} size={13} color={COLORS.primary} />
          <Text style={styles.distanceText}>{formatDistance(distanceKm)}</Text>
        </View>

        <View
          style={[
            styles.priceTag,
            {
              backgroundColor: toilet.isFree
                ? COLORS.verifiedBg
                : COLORS.primaryLight,
            },
          ]}
        >
          <Text
            style={[
              styles.priceText,
              { color: toilet.isFree ? COLORS.verified : COLORS.primary },
            ]}
          >
            {toilet.isFree ? 'Free' : `${toilet.price} TRY`}
          </Text>
        </View>

        <View style={styles.hoursTag}>
          <Ionicons
            name={isOpen ? ICONS.openNow.filled : ICONS.openNow.outline}
            size={13}
            color={isOpen ? COLORS.verified : COLORS.danger}
          />
          <Text
            style={[
              styles.hoursText,
              { color: isOpen ? COLORS.verified : COLORS.danger },
            ]}
          >
            {isOpen ? 'Open' : 'Closed'} ({hoursLabel})
          </Text>
        </View>

        {enabledTypeLabels.length > 0 ? (
          <View style={styles.typesTag}>
            <Ionicons
              name={
                toilet.types.accessible
                  ? ICONS.accessible.filled
                  : ICONS.checkbox.filled
              }
              size={13}
              color={COLORS.primary}
            />
            <Text style={styles.typesText}>
              {enabledTypeLabels.join(' • ')}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.footerRow}>
        <View style={styles.statItem}>
          <Ionicons
            name={
              toilet.trust.ratingCount > 0
                ? ICONS.star.filled
                : ICONS.star.outline
            }
            size={15}
            color={COLORS.star}
          />
          <Text style={styles.statText}>
            {toilet.trust.ratingCount > 0
              ? `${toilet.trust.averageRating.toFixed(1)} (${toilet.trust.ratingCount} ratings)`
              : 'No ratings yet'}
          </Text>
        </View>

        <View style={styles.statItem}>
          <Ionicons
            name={
              toilet.trust.confirmationCount > 0
                ? ICONS.confirm.filled
                : ICONS.confirm.outline
            }
            size={15}
            color={COLORS.textSecondary}
          />
          <Text style={styles.statText}>
            {toilet.trust.confirmationCount} confirmations
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
  },
  address: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  distanceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  distanceText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
    color: COLORS.primary,
  },
  priceTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  priceText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  hoursTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  hoursText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  typesTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  typesText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.primary,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});
