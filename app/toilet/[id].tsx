import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';

export default function ToiletDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { toilets } = useAppContext();

  const toilet = toilets.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name={ICONS.info.outline} size={48} color={COLORS.primary} />
        <Text style={styles.title}>{toilet ? toilet.name : `Toilet ID: ${id}`}</Text>
        {toilet ? (
          <Text style={styles.subtitle}>
            Status: {toilet.trust.badgeLabel} • Rating: {toilet.trust.averageRating} ({toilet.trust.ratingCount} ratings, {toilet.trust.confirmationCount} confirmations){'\n\n'}
            Full detail view with Rate, Confirm, Suggest Update, and Directions buttons will be added in Phase 4.
          </Text>
        ) : (
          <Text style={styles.subtitle}>Toilet record loaded from SQLite in Phase 4.</Text>
        )}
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
