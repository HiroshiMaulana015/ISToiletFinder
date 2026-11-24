import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';

export default function AddToiletScreen() {
  const { editId } = useLocalSearchParams<{ editId?: string }>();
  const { toilets } = useAppContext();

  const editingToilet = editId
    ? toilets.find((t) => t.id === editId)
    : undefined;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons
          name={editingToilet ? ICONS.edit.outline : ICONS.add.outline}
          size={48}
          color={COLORS.primary}
        />
        <Text style={styles.title}>
          {editingToilet
            ? `Suggest Update: ${editingToilet.name}`
            : 'Add a Public Toilet'}
        </Text>
        <Text style={styles.subtitle}>
          Phase 5 will replace this placeholder with the full validated form (price, payment methods, opening hours, toilet types, photo picker, and map location picker).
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
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
