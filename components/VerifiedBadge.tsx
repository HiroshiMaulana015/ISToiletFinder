import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../constants/theme';
import { ToiletTrustInfo } from '../types';

interface VerifiedBadgeProps {
  trust: ToiletTrustInfo;
}

export function VerifiedBadge({ trust }: VerifiedBadgeProps) {
  const isVerified = trust.isVerified;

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
        {trust.badgeLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  label: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
});
