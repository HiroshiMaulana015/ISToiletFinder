import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  RADIUS,
  SIZES,
  SPACING,
  WHEELCHAIR_ICON,
} from '../constants/theme';

export interface ToiletFilters {
  freeOnly: boolean;
  accessibleOnly: boolean;
  openNowOnly: boolean;
}

interface FilterBarProps {
  filters: ToiletFilters;
  onToggleFilter: (key: keyof ToiletFilters) => void;
  floating?: boolean;
}

interface FilterChipConfig {
  key: keyof ToiletFilters;
  label: string;
  showWheelchairIcon?: boolean;
}

const FILTER_CHIPS: FilterChipConfig[] = [
  { key: 'openNowOnly', label: 'Open now' },
  { key: 'freeOnly', label: 'Free' },
  {
    key: 'accessibleOnly',
    label: 'Accessible',
    showWheelchairIcon: true,
  },
];

export function FilterBar({
  filters,
  onToggleFilter,
  floating = false,
}: FilterBarProps) {
  return (
    <View style={floating ? styles.floatingWrapper : styles.barWrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
        keyboardShouldPersistTaps="handled"
      >
        {FILTER_CHIPS.map((chip) => {
          const isSelected = filters[chip.key];
          const iconColor = isSelected ? COLORS.onPrimary : COLORS.inactive;

          return (
            <Pressable
              key={chip.key}
              style={({ pressed }) => [
                styles.chip,
                floating ? APPLE_SHADOWS.floating : null,
                isSelected
                  ? pressed
                    ? styles.chipActivePressed
                    : styles.chipActive
                  : floating
                    ? pressed
                      ? styles.chipFloatingPressed
                      : styles.chipFloating
                    : pressed
                      ? styles.chipDockedPressed
                      : styles.chipDocked,
              ]}
              onPress={() => onToggleFilter(chip.key)}
            >
              {chip.showWheelchairIcon ? (
                <FontAwesome
                  name={WHEELCHAIR_ICON}
                  size={SIZES.filterChipIcon}
                  color={iconColor}
                />
              ) : null}
              <Text
                style={[
                  styles.chipText,
                  isSelected ? styles.chipTextActive : styles.chipTextInactive,
                ]}
                numberOfLines={1}
              >
                {chip.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  barWrapper: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  floatingWrapper: {
    alignItems: 'flex-start',
    flexShrink: 1,
  },
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.filterChipGap,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.filterChipHeight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.filterChipPaddingV,
    borderRadius: RADIUS.full,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipActivePressed: {
    backgroundColor: COLORS.primaryDark,
  },
  chipFloating: {
    backgroundColor: COLORS.surface,
  },
  chipFloatingPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  chipDocked: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  chipDockedPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  chipText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.filterChip,
    fontWeight: FONT_WEIGHTS.detail,
  },
  chipTextActive: {
    color: COLORS.onPrimary,
  },
  chipTextInactive: {
    color: COLORS.textSecondary,
  },
});
