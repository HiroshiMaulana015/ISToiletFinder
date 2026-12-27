import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
  WHEELCHAIR_ICON,
} from '../constants/theme';
import { ToiletWithTrust } from '../types';
import { useAppContext } from '../context/AppContext';
import { formatDistance } from '../utils/location';
import { isToiletOpenNow } from '../utils/openingHours';

interface ToiletCardProps {
  toilet: ToiletWithTrust;
  distanceKm: number;
  onPress: () => void;
  onPressDirections?: () => void;
  onPressDetails?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function ToiletCard({
  toilet,
  distanceKm,
  onPress,
  onPressDirections,
  onPressDetails,
  style,
}: ToiletCardProps) {
  const { t } = useAppContext();
  const isVerified = toilet.trust.isVerified;
  const isOpen = isToiletOpenNow(toilet.openingHours);

  const openStatusLabel = toilet.openingHours.is24Hours
    ? t.hours.open247
    : isOpen
      ? t.hours.openNow
      : t.hours.closed;

  const openStatusColor = isOpen ? COLORS.verified : COLORS.danger;

  const nonAccessibleTypeLabels: string[] = [];
  if (toilet.types.sit) nonAccessibleTypeLabels.push(t.types.sit);
  if (toilet.types.squat) nonAccessibleTypeLabels.push(t.types.squat);
  if (toilet.types.urinal) nonAccessibleTypeLabels.push(t.types.urinal);

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Top Info Section */}
      <View>
        {/* Header Row: Title + Verified check icon */}
        <View style={styles.headerRow}>
          <View style={styles.titleWithBadgeRow}>
            <Text style={styles.title} numberOfLines={1}>
              {toilet.name}
            </Text>
            {toilet.trust.badgeLabel === 'İBB' ? (
              <View style={styles.ibbBadge}>
                <Text style={styles.ibbBadgeText}>İBB</Text>
              </View>
            ) : isVerified ? (
              <Ionicons
                name={ICONS.confirm.filled}
                size={SIZES.mapButtonIcon}
                color={COLORS.verified}
                accessibilityLabel="Verified"
                accessible
              />
            ) : null}
          </View>
        </View>

        {/* Details row: Free/Paid in main blue outline box, with Distance placed directly next to it */}
        <View style={styles.detailsRow}>
          <View style={styles.priceOutlineBox}>
            <Ionicons
              name={toilet.isFree ? ICONS.free.outline : ICONS.cash.outline}
              size={SIZES.detailIcon}
              color={COLORS.primary}
            />
            <Text style={styles.priceOutlineText}>
              {toilet.isFree ? t.common.free : `₺${toilet.price}`}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons
              name={ICONS.walk.outline}
              size={SIZES.detailIcon}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>{formatDistance(distanceKm)}</Text>
          </View>
        </View>

        {/* Left-aligned opening hours status */}
        <View style={styles.hoursRow}>
          <Ionicons
            name={ICONS.openNow.outline}
            size={SIZES.detailIcon}
            color={openStatusColor}
          />
          <Text style={[styles.detailText, { color: openStatusColor }]}>
            {openStatusLabel}
          </Text>
        </View>

        {/* Bottom Meta Row: Toilet types on bottom-left, compact Rating + Confirmations on bottom-right */}
        <View style={styles.bottomMetaRow}>
          <View style={styles.typesLineRow}>
            {nonAccessibleTypeLabels.length > 0 ? (
              <Text style={styles.typesPlainText} numberOfLines={1}>
                {nonAccessibleTypeLabels.join(' · ')}
                {toilet.types.accessible ? ' · ' : ''}
              </Text>
            ) : null}
            {toilet.types.accessible ? (
              <FontAwesome
                name={WHEELCHAIR_ICON}
                size={SIZES.compactIcon}
                color={COLORS.textSecondary}
                accessibilityLabel="Accessible"
                accessible
              />
            ) : null}
          </View>

          <View style={styles.statsRightGroup}>
            <View style={styles.statItem}>
              <Ionicons
                name={
                  toilet.trust.ratingCount > 0
                    ? ICONS.star.filled
                    : ICONS.star.outline
                }
                size={SIZES.smallIcon}
                color={COLORS.star}
              />
              <Text style={styles.statText}>
                {toilet.trust.ratingCount > 0
                  ? `${toilet.trust.averageRating.toFixed(1)} (${toilet.trust.ratingCount})`
                  : t.trust.noRatings}
              </Text>
            </View>

            <View style={styles.statItem}>
              <Ionicons
                name={
                  toilet.trust.confirmationCount > 0
                    ? ICONS.confirm.filled
                    : ICONS.confirm.outline
                }
                size={SIZES.smallIcon}
                color={COLORS.textSecondary}
              />
              <Text style={styles.statText}>
                {toilet.trust.confirmationCount}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Directions and Details buttons shown only when the card is selected */}
      {onPressDirections || onPressDetails ? (
        <View style={styles.selectedActionsRow}>
          {onPressDirections ? (
            <Pressable
              style={({ pressed }) => [
                styles.directionsButton,
                pressed ? styles.directionsButtonPressed : null,
              ]}
              onPress={(e) => {
                e.stopPropagation?.();
                onPressDirections();
              }}
            >
              <Ionicons
                name={ICONS.location.filled}
                size={SIZES.detailIcon}
                color={COLORS.onPrimary}
              />
              <Text style={styles.directionsButtonText}>{t.card.navigate}</Text>
            </Pressable>
          ) : null}

          {onPressDetails ? (
            <Pressable
              style={({ pressed }) => [
                styles.detailsButton,
                pressed ? styles.detailsButtonPressed : null,
              ]}
              onPress={(e) => {
                e.stopPropagation?.();
                onPressDetails();
              }}
            >
              <Text style={styles.directionsButtonText}>{t.card.details}</Text>
              <Ionicons
                name={ICONS.chevronRight.outline}
                size={SIZES.detailIcon}
                color={COLORS.onPrimary}
              />
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    ...APPLE_SHADOWS.card,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  titleWithBadgeRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  title: {
    flexShrink: 1,
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.cardTitle,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  ibbBadge: {
    backgroundColor: COLORS.nearMeSurface,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  ibbBadgeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.tabLabel,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: SPACING.md,
    marginBottom: SPACING.xs,
  },
  priceOutlineBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.iosTintedBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  priceOutlineText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.detail,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.primary,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  detailText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.detail,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
  },
  bottomMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  typesLineRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typesPlainText: {
    flexShrink: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  statsRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHTS.medium,
  },
  selectedActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  directionsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
  },
  directionsButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.buttonSecondaryDark,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
  },
  detailsButtonPressed: {
    backgroundColor: COLORS.buttonSecondaryDarkPressed,
  },
  directionsButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
});
