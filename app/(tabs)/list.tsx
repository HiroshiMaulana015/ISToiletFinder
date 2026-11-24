import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS, RADIUS, SPACING } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { ToiletWithTrust } from '../../types';

export default function ListScreen() {
  const router = useRouter();
  const { toilets, isLoading } = useAppContext();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading SQLite seed data...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: ToiletWithTrust }) => {
    const isVerified = item.trust.isVerified;

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/toilet/${item.id}`)}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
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
              size={14}
              color={isVerified ? COLORS.verified : COLORS.unverified}
            />
            <Text
              style={[
                styles.badgeText,
                { color: isVerified ? COLORS.verified : COLORS.unverified },
              ]}
            >
              {item.trust.badgeLabel}
            </Text>
          </View>
        </View>

        {item.address ? (
          <Text style={styles.address} numberOfLines={1}>
            {item.address}
          </Text>
        ) : null}

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name={ICONS.star.filled} size={15} color={COLORS.star} />
            <Text style={styles.metaText}>
              {item.trust.averageRating.toFixed(1)} ({item.trust.ratingCount} ratings)
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons
              name={ICONS.confirm.outline}
              size={15}
              color={COLORS.textSecondary}
            />
            <Text style={styles.metaText}>
              {item.trust.confirmationCount} confirmations
            </Text>
          </View>

          <Text style={styles.priceTag}>
            {item.isFree ? 'Free' : `${item.price} TRY`}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          SQLite Seed Preview: {toilets.length} Istanbul toilets loaded (tap any toilet to view its seeded fields)
        </Text>
      </View>

      <FlatList
        data={toilets}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  loadingText: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  banner: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  bannerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  listContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  name: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  address: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  priceTag: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
