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
import { formatDistance } from '../utils/location';
import { isToiletOpenNow } from '../utils/openingHours';

interface ToiletCardProps {
  toilet: ToiletWithTrust;
  distanceKm: number;
  onPress: () => void;
  onPressDirections?: () => void;
  onClose?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function ToiletCard({
  toilet,
  distanceKm,
  onPress,
  onPressDirections,
  onClose,
  style,
}: ToiletCardProps) {
  const isVerified = toilet.trust.isVerified;
  const isOpen = isToiletOpenNow(toilet.openingHours);

  const openStatusLabel = toilet.openingHours.is24Hours
    ? 'Open 24/7'
    : isOpen
      ? 'Open now'
      : 'Closed';

  const openStatusColor = isOpen ? COLORS.verified : COLORS.danger;

  const nonAccessibleTypeLabels: string[] = [];
  if (toilet.types.sit) nonAccessibleTypeLabels.push('Sit');
  if (toilet.types.squat) nonAccessibleTypeLabels.push('Squat');
  if (toilet.types.urinal) nonAccessibleTypeLabels.push('Urinal');

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Top Info Section */}
      <View style={styles.topContent}>
        {/* Header Row: Title + Verified check icon on left, optional X close button on right (Map page only) */}
        <View style={styles.headerRow}>
          <View style={styles.titleWithBadgeRow}>
            <Text style={styles.title} numberOfLines={1}>
              {toilet.name}
            </Text>
            {isVerified ? (
              <Ionicons
                name={ICONS.confirm.filled}
                size={SIZES.cardTrustIcon}
                color={COLORS.verified}
                accessibilityLabel="Verified"
                accessible
              />
            ) : null}
          </View>

          {onClose ? (
            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeIconButton,
                pressed ? styles.closeIconButtonPressed : null,
              ]}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Close toilet card"
            >
              <Ionicons
                name={ICONS.closePlain.outline}
                size={SIZES.detailIcon}
                color={COLORS.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>

        {toilet.address ? (
          <Text style={styles.address} numberOfLines={1}>
            {toilet.address}
          </Text>
        ) : null}

        {/* Details row: Free/Paid in main blue outline box, with Distance placed directly next to it */}
        <View style={styles.detailsRow}>
          <View style={styles.priceOutlineBox}>
            <Ionicons
              name={toilet.isFree ? ICONS.free.outline : ICONS.cash.outline}
              size={SIZES.detailIcon}
              color={COLORS.primary}
            />
            <Text style={styles.priceOutlineText}>
              {toilet.isFree ? 'Free' : `₺${toilet.price}`}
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

        {/* Plain-text toilet types line with wheelchair icon at the end when accessible */}
        {nonAccessibleTypeLabels.length > 0 || toilet.types.accessible ? (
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
        ) : null}
      </View>

      {/* Bottom Section Glued to the Bottom of the Card: Rating + Confirmations + Directions Button */}
      <View style={styles.bottomPinnedSection}>
        <View style={styles.footerRow}>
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
              size={SIZES.smallIcon}
              color={COLORS.textSecondary}
            />
            <Text style={styles.statText}>
              {toilet.trust.confirmationCount} confirmations
            </Text>
          </View>
        </View>

        {/* Directions button shown only on the Map page card */}
        {onPressDirections ? (
          <Pressable
            style={({ pressed }) => [
              styles.directionsButton,
              pressed ? styles.directionsButtonPressed : null,
            ]}
            onPress={onPressDirections}
          >
            <Ionicons
              name={ICONS.location.filled}
              size={SIZES.detailIcon}
              color={COLORS.onPrimary}
            />
            <Text style={styles.directionsButtonText}>Directions</Text>
          </Pressable>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    justifyContent: 'space-between',
    ...APPLE_SHADOWS.card,
  },
  topContent: {
    marginBottom: SPACING.sm,
  },
  bottomPinnedSection: {
    marginTop: 'auto',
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
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  closeIconButton: {
    width: SIZES.cardCloseCircle,
    height: SIZES.cardCloseCircle,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosSecondaryFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIconButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  address: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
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
  typesLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typesPlainText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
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
    gap: SPACING.xs,
  },
  statText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHTS.medium,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.sm,
  },
  directionsButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  directionsButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
});
