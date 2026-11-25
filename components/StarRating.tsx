import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  ICONS,
  IoniconName,
  SPACING,
  getIconName,
} from '../constants/theme';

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
        if (interactive && onSelectRating) {
          const isSelected = starValue <= Math.round(rating);
          const iconName = getIconName(ICONS.star, isSelected);
          const iconColor = isSelected ? COLORS.primary : COLORS.inactive;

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

        // Read-only 5-star visualization of average rating (supports full, half, and empty stars)
        const isFullStar = rating >= starValue - 0.25;
        const isHalfStar = !isFullStar && rating >= starValue - 0.75;

        const iconName: IoniconName = isFullStar
          ? ICONS.star.filled
          : isHalfStar
            ? ICONS.starHalf.filled
            : ICONS.star.outline;

        const iconColor =
          isFullStar || isHalfStar ? COLORS.star : COLORS.inactive;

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
