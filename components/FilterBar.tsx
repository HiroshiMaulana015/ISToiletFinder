import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
  ToggleIconPair,
  WHEELCHAIR_ICON,
  getIconName,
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
  iconPair: ToggleIconPair;
  useWheelchairIcon?: boolean;
}

const FILTER_CHIPS: FilterChipConfig[] = [
  { key: 'freeOnly', label: 'Free', iconPair: ICONS.free },
  {
    key: 'accessibleOnly',
    label: 'Accessible',
    iconPair: ICONS.accessible,
    useWheelchairIcon: true,
  },
  { key: 'openNowOnly', label: 'Open now', iconPair: ICONS.openNow },
];

export function FilterBar({
  filters,
  onToggleFilter,
  floating = false,
}: FilterBarProps) {
  return (
    <View style={floating ? styles.floatingWrapper : styles.barWrapper}>
      <View style={styles.chipsRow}>
        {FILTER_CHIPS.map((chip) => {
          const isSelected = filters[chip.key];
          const iconColor = isSelected ? COLORS.onPrimary : COLORS.inactive;

          return (
            <TouchableOpacity
              key={chip.key}
              style={[
                styles.chip,
                isSelected ? styles.chipActive : styles.chipInactive,
              ]}
              onPress={() => onToggleFilter(chip.key)}
              activeOpacity={0.85}
            >
              {chip.useWheelchairIcon ? (
                <FontAwesome
                  name={WHEELCHAIR_ICON}
                  size={SIZES.filterChipIcon}
                  color={iconColor}
                />
              ) : (
                <Ionicons
                  name={getIconName(chip.iconPair, isSelected)}
                  size={SIZES.filterChipIcon}
                  color={iconColor}
                />
              )}
              <Text
                style={[
                  styles.chipText,
                  isSelected ? styles.chipTextActive : styles.chipTextInactive,
                ]}
                numberOfLines={1}
              >
                {chip.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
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
    width: '100%',
  },
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: SPACING.filterChipGap,
  },
  chip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.filterChipHeight,
    paddingHorizontal: SPACING.filterChipPaddingH,
    paddingVertical: SPACING.filterChipPaddingV,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipInactive: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  chipText: {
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
