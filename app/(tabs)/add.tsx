import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';

export default function AddToiletScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name={ICONS.add.outline} size={48} color={COLORS.primary} />
        <Text style={styles.title}>Add / Edit Toilet</Text>
        <Text style={styles.subtitle}>
          Phase 1 placeholder: The form with price, payment methods, opening hours, toilet types, photo picker, and map location picker will be built in Phase 5.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
