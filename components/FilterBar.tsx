import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  ICONS,
  RADIUS,
  SPACING,
  ToggleIconPair,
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
}

interface FilterChipConfig {
  key: keyof ToiletFilters;
  label: string;
  iconPair: ToggleIconPair;
}

const FILTER_CHIPS: FilterChipConfig[] = [
  { key: 'freeOnly', label: 'Free Only', iconPair: ICONS.free },
  { key: 'accessibleOnly', label: 'Accessible', iconPair: ICONS.accessible },
  { key: 'openNowOnly', label: 'Open Now', iconPair: ICONS.openNow },
];

export function FilterBar({ filters, onToggleFilter }: FilterBarProps) {
  return (
    <View style={styles.container}>
      {FILTER_CHIPS.map((chip) => {
        const isSelected = filters[chip.key];
        return (
          <TouchableOpacity
            key={chip.key}
            style={[
              styles.chip,
              isSelected ? styles.chipActive : styles.chipInactive,
            ]}
            onPress={() => onToggleFilter(chip.key)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={getIconName(chip.iconPair, isSelected)}
              size={16}
              color={isSelected ? COLORS.onPrimary : COLORS.inactive}
            />
            <Text
              style={[
                styles.chipText,
                isSelected ? styles.chipTextActive : styles.chipTextInactive,
              ]}
            >
              {chip.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    minHeight: 40,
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
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  chipTextActive: {
    color: COLORS.onPrimary,
  },
  chipTextInactive: {
    color: COLORS.textSecondary,
  },
});
