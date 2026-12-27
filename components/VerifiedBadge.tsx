import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { ToiletTrustInfo } from '../types';
import { useAppContext } from '../context/AppContext';

interface VerifiedBadgeProps {
  trust: ToiletTrustInfo;
}

export function VerifiedBadge({ trust }: VerifiedBadgeProps) {
  const { t } = useAppContext();
  const isVerified = trust.isVerified;
  const labelText =
    trust.badgeLabel === 'İBB'
      ? 'İBB'
      : isVerified
        ? t.trust.verified
        : t.trust.unverified;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: isVerified ? COLORS.verifiedBg : COLORS.unverifiedBg,
        },
      ]}
    >
      <Ionicons
        name={isVerified ? ICONS.confirm.filled : ICONS.confirm.outline}
        size={14}
        color={isVerified ? COLORS.verified : COLORS.unverified}
      />
      <Text
        style={[
          styles.label,
          { color: isVerified ? COLORS.verified : COLORS.unverified },
        ]}
      >
        {labelText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
});
