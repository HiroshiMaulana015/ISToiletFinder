import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';

export default function MapScreen() {
  const router = useRouter();
  const { toilets, isLoading } = useAppContext();

  const verifiedCount = toilets.filter((t) => t.trust.isVerified).length;
  const unverifiedCount = toilets.length - verifiedCount;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name={ICONS.map.outline} size={48} color={COLORS.primary} />
        <Text style={styles.title}>Istanbul Toilet Map</Text>
        <Text style={styles.subtitle}>
          Interactive Istanbul map with Verified and Unverified markers will be rendered here in Phase 3.
        </Text>

        {isLoading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={styles.statusBox} />
        ) : (
          <View style={styles.statusBox}>
            <Text style={styles.statusTitle}>SQLite Database Connected</Text>
            <Text style={styles.statusText}>
              {toilets.length} seeded toilets ({verifiedCount} Verified, {unverifiedCount} Unverified)
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/(tabs)/list')}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Browse All 10 Seeded Toilets</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/toilet/toilet-1')}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Preview Taksim Toilet Details</Text>
        </TouchableOpacity>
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
    marginBottom: SPACING.md,
  },
  statusBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    width: '100%',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  statusTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  statusText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom: SPACING.sm,
  },
  buttonText: {
    color: COLORS.onPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
});
