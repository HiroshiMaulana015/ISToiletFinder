import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';

export default function ToiletDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { toilets, reviews, users } = useAppContext();

  const toilet = toilets.find((item) => item.id === id);
  const toiletReviews = reviews.filter((r) => r.toiletId === id);

  if (!toilet) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Toilet not found (ID: {id})</Text>
      </View>
    );
  }

  const isVerified = toilet.trust.isVerified;
  const hoursText = toilet.openingHours.is24Hours
    ? '24/7'
    : `${toilet.openingHours.openTime} - ${toilet.openingHours.closeTime}`;

  const activeTypes = Object.entries(toilet.types)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key)
    .join(', ');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{toilet.name}</Text>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: isVerified
                  ? COLORS.verifiedBg
                  : COLORS.unverifiedBg,
              },
            ]}
          >
            <Ionicons
              name={isVerified ? ICONS.confirm.filled : ICONS.info.outline}
              size={16}
              color={isVerified ? COLORS.verified : COLORS.unverified}
            />
            <Text
              style={[
                styles.badgeText,
                { color: isVerified ? COLORS.verified : COLORS.unverified },
              ]}
            >
              {toilet.trust.badgeLabel}
            </Text>
          </View>
        </View>

        {toilet.address ? (
          <Text style={styles.address}>{toilet.address}</Text>
        ) : null}

        <View style={styles.divider} />

        <Text style={styles.rowText}>
          <Text style={styles.label}>Trust Stats: </Text>
          ★ {toilet.trust.averageRating.toFixed(1)} ({toilet.trust.ratingCount} ratings) •{' '}
          {toilet.trust.confirmationCount} confirmations
        </Text>

        <Text style={styles.rowText}>
          <Text style={styles.label}>Price: </Text>
          {toilet.isFree ? 'Free' : `${toilet.price} TRY`}
        </Text>

        <Text style={styles.rowText}>
          <Text style={styles.label}>Payment Methods: </Text>
          {toilet.isFree
            ? 'None (Free)'
            : toilet.paymentMethods.join(', ') || 'Not specified'}
        </Text>

        <Text style={styles.rowText}>
          <Text style={styles.label}>Opening Hours: </Text>
          {hoursText}
        </Text>

        <Text style={styles.rowText}>
          <Text style={styles.label}>Toilet Types: </Text>
          {activeTypes}
        </Text>

        <Text style={styles.rowText}>
          <Text style={styles.label}>Coordinates: </Text>
          {toilet.latitude.toFixed(4)}, {toilet.longitude.toFixed(4)}
        </Text>

        {toilet.description ? (
          <Text style={styles.rowText}>
            <Text style={styles.label}>Description: </Text>
            {toilet.description}
          </Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Seeded Reviews ({toiletReviews.length})
        </Text>
        {toiletReviews.map((rev) => {
          const author =
            users.find((u) => u.id === rev.userId)?.displayName ?? rev.userId;
          return (
            <View key={rev.id} style={styles.reviewItem}>
              <Text style={styles.reviewHeader}>
                {author} • ★ {rev.rating}/5
              </Text>
              {rev.comment ? (
                <Text style={styles.reviewComment}>{rev.comment}</Text>
              ) : null}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  centered: {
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
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  title: {
    flex: 1,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  address: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  rowText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.xs,
  },
  label: {
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  reviewItem: {
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  reviewHeader: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  reviewComment: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});
