import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, ICONS, SPACING, getIconName } from '../constants/theme';

interface StarRatingProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onSelectRating?: (rating: number) => void;
}

const STAR_VALUES = [1, 2, 3, 4, 5];

export function StarRating({
  rating,
  size = 24,
  interactive = false,
  onSelectRating,
}: StarRatingProps) {
  return (
    <View style={styles.row}>
      {STAR_VALUES.map((starValue) => {
        const isSelected = starValue <= Math.round(rating);
        const iconName = getIconName(ICONS.star, isSelected);
        // Interactive stars use primary blue (#305CDE) when selected and neutral gray when not.
        const iconColor = interactive
          ? isSelected
            ? COLORS.primary
            : COLORS.inactive
          : isSelected
            ? COLORS.star
            : COLORS.inactive;

        if (interactive && onSelectRating) {
          return (
            <TouchableOpacity
              key={starValue}
              onPress={() => onSelectRating(starValue)}
              style={styles.starButton}
              activeOpacity={0.7}
            >
              <Ionicons name={iconName} size={size} color={iconColor} />
            </TouchableOpacity>
          );
        }

        return (
          <Ionicons
            key={starValue}
            name={iconName}
            size={size}
            color={iconColor}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  starButton: {
    padding: SPACING.xs,
  },
});
