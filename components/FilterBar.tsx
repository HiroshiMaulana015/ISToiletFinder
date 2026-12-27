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
  COLORS,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  GLASS_CHROME,
  RADIUS,
  SIZES,
  SPACING,
  WHEELCHAIR_ICON,
} from '../constants/theme';
import { useAppContext } from '../context/AppContext';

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
  labelKey: 'openNow' | 'free' | 'accessible';
  showWheelchairIcon?: boolean;
}

const FILTER_CHIPS: FilterChipConfig[] = [
  { key: 'openNowOnly', labelKey: 'openNow' },
  { key: 'freeOnly', labelKey: 'free' },
  {
    key: 'accessibleOnly',
    labelKey: 'accessible',
    showWheelchairIcon: true,
  },
];

export function FilterBar({
  filters,
  onToggleFilter,
  floating = false,
}: FilterBarProps) {
  const { t } = useAppContext();

  return (
    <View style={floating ? styles.floatingWrapper : styles.barWrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.chipsRow,
          floating ? styles.floatingChipsRow : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {FILTER_CHIPS.map((chip) => {
          const isSelected = filters[chip.key];
          const iconColor = floating
            ? isSelected
              ? COLORS.primary
              : COLORS.glassText
            : isSelected
              ? COLORS.onPrimary
              : COLORS.inactive;

          return (
            <Pressable
              key={chip.key}
              style={({ pressed }) => [
                styles.chip,
                floating
                  ? isSelected
                    ? [
                        styles.chipFloatingActive,
                        pressed ? styles.chipFloatingActivePressed : null,
                      ]
                    : [
                        styles.chipFloating,
                        pressed ? styles.chipFloatingPressed : null,
                      ]
                  : isSelected
                    ? pressed
                      ? styles.chipActivePressed
                      : styles.chipActive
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
                  style={
                    floating && !isSelected
                      ? styles.chipIconFloatingShadow
                      : undefined
                  }
                />
              ) : null}
              <Text
                style={[
                  styles.chipText,
                  floating
                    ? isSelected
                      ? styles.chipTextFloatingActive
                      : styles.chipTextFloatingInactive
                    : isSelected
                      ? styles.chipTextActive
                      : styles.chipTextInactive,
                ]}
                numberOfLines={1}
              >
                {t.filters[chip.labelKey]}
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
  floatingChipsRow: {
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.sm + 2,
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
    ...GLASS_CHROME.surface,
  },
  chipFloatingPressed: {
    ...GLASS_CHROME.surfacePressed,
  },
  chipFloatingActive: {
    ...GLASS_CHROME.surfaceActive,
  },
  chipFloatingActivePressed: {
    ...GLASS_CHROME.surfaceActivePressed,
  },
  chipDocked: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  chipDockedPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  chipIconFloatingShadow: {
    ...GLASS_CHROME.contentShadow,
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
  chipTextFloatingActive: {
    color: COLORS.primary,
  },
  chipTextFloatingInactive: {
    color: COLORS.glassText,
    ...GLASS_CHROME.contentShadow,
  },
});
