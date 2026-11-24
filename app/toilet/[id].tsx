import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Linking,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  ICONS,
  RADIUS,
  SPACING,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { VerifiedBadge } from '../../components/VerifiedBadge';
import { StarRating } from '../../components/StarRating';
import { formatOpeningHours, isToiletOpenNow } from '../../utils/openingHours';
import {
  MIN_CONFIRMATIONS_FOR_VERIFIED,
  MIN_RATINGS_FOR_VERIFIED,
} from '../../utils/trust';
import { PaymentMethod } from '../../types';

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  istanbulkart: 'Istanbulkart',
  bankcard: 'Bank / Credit Card',
  cash: 'Cash (TRY)',
};

export default function ToiletDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const {
    toilets,
    reviews,
    confirmations,
    users,
    currentUser,
    confirmToilet,
    saveReview,
  } = useAppContext();

  const toilet = useMemo(
    () => toilets.find((item) => item.id === id) ?? null,
    [toilets, id]
  );

  const toiletReviews = useMemo(
    () => reviews.filter((r) => r.toiletId === id),
    [reviews, id]
  );

  const existingUserReview = useMemo(
    () =>
      toiletReviews.find((r) => r.userId === currentUser.id) ?? null,
    [toiletReviews, currentUser.id]
  );

  const hasUserConfirmed = useMemo(
    () =>
      confirmations.some(
        (c) => c.toiletId === id && c.userId === currentUser.id
      ),
    [confirmations, id, currentUser.id]
  );

  const [isRatingFormVisible, setIsRatingFormVisible] =
    useState<boolean>(false);
  const [selectedStars, setSelectedStars] = useState<number>(
    existingUserReview?.rating ?? 5
  );
  const [commentText, setCommentText] = useState<string>(
    existingUserReview?.comment ?? ''
  );

  // Sync rating form inputs if the user already has a saved review
  useEffect(() => {
    if (existingUserReview) {
      setSelectedStars(existingUserReview.rating);
      setCommentText(existingUserReview.comment ?? '');
    }
  }, [existingUserReview]);

  if (!toilet) {
    return (
      <View style={styles.centered}>
        <Ionicons name={ICONS.warning.outline} size={48} color={COLORS.danger} />
        <Text style={styles.notFoundTitle}>Toilet Not Found</Text>
        <Text style={styles.notFoundSubtitle}>
          We could not find a toilet with ID &quot;{id}&quot; in the local database.
        </Text>
      </View>
    );
  }

  const isOpen = isToiletOpenNow(toilet.openingHours);
  const hoursLabel = formatOpeningHours(toilet.openingHours);

  const handleConfirmExists = async () => {
    if (hasUserConfirmed) {
      Alert.alert(
        'Already Confirmed',
        'You have already confirmed that this toilet exists. Each user can confirm a toilet once.'
      );
      return;
    }

    await confirmToilet(toilet.id);
    Alert.alert(
      'Thank You!',
      'Your confirmation has been saved and helps verify this toilet for other users.'
    );
  };

  const handleSaveRating = async () => {
    if (selectedStars < 1 || selectedStars > 5) {
      Alert.alert('Invalid Rating', 'Please select between 1 and 5 stars.');
      return;
    }

    await saveReview(toilet.id, selectedStars, commentText);
    setIsRatingFormVisible(false);
    Alert.alert(
      existingUserReview ? 'Rating Updated' : 'Rating Saved',
      'Your review has been saved to the local SQLite database.'
    );
  };

  const handleOpenDirections = async () => {
    const { latitude, longitude, name } = toilet;
    const encodedLabel = encodeURIComponent(name);

    const nativeUrl = Platform.select({
      ios: `maps:0,0?q=${encodedLabel}@${latitude},${longitude}`,
      android: `geo:0,0?q=${latitude},${longitude}(${encodedLabel})`,
    });
    const webFallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

    try {
      if (nativeUrl && (await Linking.canOpenURL(nativeUrl))) {
        await Linking.openURL(nativeUrl);
      } else {
        await Linking.openURL(webFallbackUrl);
      }
    } catch {
      Alert.alert(
        'Could Not Open Maps',
        'Unable to launch the maps application on your device.'
      );
    }
  };

  const handleSuggestUpdate = () => {
    router.push({
      pathname: '/(tabs)/add',
      params: { editId: toilet.id },
    });
  };

  const toiletTypeItems = [
    { key: 'sit', label: 'Western (Sit)', enabled: toilet.types.sit },
    { key: 'squat', label: 'Alaturka (Squat)', enabled: toilet.types.squat },
    { key: 'urinal', label: 'Urinal', enabled: toilet.types.urinal },
    {
      key: 'accessible',
      label: 'Wheelchair Accessible',
      enabled: toilet.types.accessible,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Photo or Missing Photo Edge Case Placeholder */}
      {toilet.photoUri ? (
        <Image
          source={{ uri: toilet.photoUri }}
          style={styles.photo}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.missingPhotoBox}>
          <Ionicons
            name={ICONS.image.outline}
            size={40}
            color={COLORS.inactive}
          />
          <Text style={styles.missingPhotoTitle}>No Photo Available Yet</Text>
          <Text style={styles.missingPhotoSubtitle}>
            No photo has been added for this toilet. Tap &quot;Suggest an update&quot; below to attach one.
          </Text>
        </View>
      )}

      {/* Main Title, Badge & Trust Summary Card */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{toilet.name}</Text>
          <VerifiedBadge trust={toilet.trust} />
        </View>

        {toilet.address ? (
          <View style={styles.addressRow}>
            <Ionicons
              name={ICONS.pin.outline}
              size={16}
              color={COLORS.textSecondary}
            />
            <Text style={styles.address}>{toilet.address}</Text>
          </View>
        ) : null}

        {/* Trust System Breakdown */}
        <View style={styles.trustBox}>
          <View style={styles.trustStatsRow}>
            <View style={styles.trustStat}>
              <StarRating rating={toilet.trust.averageRating} size={18} />
              <Text style={styles.trustStatValue}>
                {toilet.trust.ratingCount > 0
                  ? `${toilet.trust.averageRating.toFixed(1)} / 5 (${toilet.trust.ratingCount} ratings)`
                  : 'No ratings yet'}
              </Text>
            </View>

            <View style={styles.trustStat}>
              <Ionicons
                name={getIconName(
                  ICONS.confirm,
                  toilet.trust.confirmationCount >=
                    MIN_CONFIRMATIONS_FOR_VERIFIED
                )}
                size={18}
                color={
                  toilet.trust.confirmationCount >=
                  MIN_CONFIRMATIONS_FOR_VERIFIED
                    ? COLORS.verified
                    : COLORS.unverified
                }
              />
              <Text style={styles.trustStatValue}>
                {toilet.trust.confirmationCount} user confirmations
              </Text>
            </View>
          </View>

          <Text style={styles.trustRuleText}>
            {toilet.trust.isVerified
              ? `Verified community toilet (meets ≥ ${MIN_CONFIRMATIONS_FOR_VERIFIED} confirmations and ≥ ${MIN_RATINGS_FOR_VERIFIED} ratings).`
              : `Unverified: needs at least ${MIN_CONFIRMATIONS_FOR_VERIFIED} confirmations (currently ${toilet.trust.confirmationCount}) and ${MIN_RATINGS_FOR_VERIFIED} ratings (currently ${toilet.trust.ratingCount}).`}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsGrid}>
          {/* 1. Confirm this toilet exists */}
          <TouchableOpacity
            style={[
              styles.actionButton,
              hasUserConfirmed
                ? styles.actionButtonFilled
                : styles.actionButtonOutline,
            ]}
            onPress={handleConfirmExists}
            activeOpacity={0.85}
          >
            <Ionicons
              name={getIconName(ICONS.confirm, hasUserConfirmed)}
              size={20}
              color={hasUserConfirmed ? COLORS.onPrimary : COLORS.primary}
            />
            <Text
              style={[
                styles.actionButtonText,
                {
                  color: hasUserConfirmed ? COLORS.onPrimary : COLORS.primary,
                },
              ]}
            >
              {hasUserConfirmed
                ? 'You confirmed this toilet exists'
                : 'Confirm this toilet exists'}
            </Text>
          </TouchableOpacity>

          {/* 2. Rate / Edit Rating */}
          <TouchableOpacity
            style={[
              styles.actionButton,
              isRatingFormVisible || existingUserReview
                ? styles.actionButtonFilled
                : styles.actionButtonOutline,
            ]}
            onPress={() => setIsRatingFormVisible((prev) => !prev)}
            activeOpacity={0.85}
          >
            <Ionicons
              name={getIconName(
                ICONS.star,
                isRatingFormVisible || Boolean(existingUserReview)
              )}
              size={20}
              color={
                isRatingFormVisible || existingUserReview
                  ? COLORS.onPrimary
                  : COLORS.primary
              }
            />
            <Text
              style={[
                styles.actionButtonText,
                {
                  color:
                    isRatingFormVisible || existingUserReview
                      ? COLORS.onPrimary
                      : COLORS.primary,
                },
              ]}
            >
              {existingUserReview
                ? `Edit Your Rating (${existingUserReview.rating}★)`
                : 'Rate This Toilet'}
            </Text>
          </TouchableOpacity>

          <View style={styles.secondaryActionsRow}>
            {/* 3. Open directions */}
            <TouchableOpacity
              style={[styles.halfButton, styles.actionButtonFilled]}
              onPress={handleOpenDirections}
              activeOpacity={0.85}
            >
              <Ionicons
                name={ICONS.location.filled}
                size={18}
                color={COLORS.onPrimary}
              />
              <Text
                style={[styles.actionButtonText, { color: COLORS.onPrimary }]}
              >
                Open directions
              </Text>
            </TouchableOpacity>

            {/* 4. Suggest an update */}
            <TouchableOpacity
              style={[styles.halfButton, styles.actionButtonOutline]}
              onPress={handleSuggestUpdate}
              activeOpacity={0.85}
            >
              <Ionicons
                name={ICONS.edit.outline}
                size={18}
                color={COLORS.primary}
              />
              <Text
                style={[styles.actionButtonText, { color: COLORS.primary }]}
              >
                Suggest an update
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Expandable Rate / Edit Review Form */}
      {isRatingFormVisible ? (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {existingUserReview
              ? 'Update Your Rating'
              : 'Rate This Public Toilet'}
          </Text>
          <Text style={styles.ratingHint}>
            Tap a star from 1 to 5 (one rating per user; you can update it anytime):
          </Text>

          <View style={styles.interactiveStarWrapper}>
            <StarRating
              rating={selectedStars}
              size={34}
              interactive
              onSelectRating={setSelectedStars}
            />
            <Text style={styles.selectedStarsLabel}>{selectedStars} / 5</Text>
          </View>

          <TextInput
            style={styles.commentInput}
            placeholder="Optional comment (cleanliness, soap/paper, accessibility)..."
            placeholderTextColor={COLORS.textMuted}
            value={commentText}
            onChangeText={setCommentText}
            multiline
            numberOfLines={3}
          />

          <View style={styles.ratingButtonsRow}>
            <TouchableOpacity
              style={styles.cancelRatingButton}
              onPress={() => setIsRatingFormVisible(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelRatingText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.submitRatingButton}
              onPress={handleSaveRating}
              activeOpacity={0.85}
            >
              <Text style={styles.submitRatingText}>
                {existingUserReview ? 'Update Rating' : 'Save Rating'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* Complete Facility Details Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Facility Information</Text>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Entry Fee</Text>
          <Text
            style={[
              styles.detailValue,
              {
                color: toilet.isFree ? COLORS.verified : COLORS.primary,
                fontWeight: '700',
              },
            ]}
          >
            {toilet.isFree ? 'Free' : `${toilet.price} TRY`}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payment Methods</Text>
          <Text style={styles.detailValue}>
            {toilet.isFree
              ? 'No payment needed'
              : toilet.paymentMethods.length > 0
                ? toilet.paymentMethods
                    .map((method) => PAYMENT_LABELS[method])
                    .join(', ')
                : 'Not specified'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Opening Hours</Text>
          <View style={styles.hoursValueRow}>
            <View
              style={[
                styles.openStatusDot,
                {
                  backgroundColor: isOpen ? COLORS.verified : COLORS.danger,
                },
              ]}
            />
            <Text style={styles.detailValue}>
              {isOpen ? 'Open Now' : 'Closed'} ({hoursLabel})
            </Text>
          </View>
        </View>

        {toilet.description ? (
          <View style={styles.descriptionBlock}>
            <Text style={styles.detailLabel}>Description & Notes</Text>
            <Text style={styles.descriptionText}>{toilet.description}</Text>
          </View>
        ) : null}

        <Text style={[styles.detailLabel, { marginTop: SPACING.sm }]}>
          Available Toilet Types
        </Text>
        <View style={styles.typesGrid}>
          {toiletTypeItems.map((typeItem) => (
            <View
              key={typeItem.key}
              style={[
                styles.typeChip,
                typeItem.enabled
                  ? styles.typeChipEnabled
                  : styles.typeChipDisabled,
              ]}
            >
              <Ionicons
                name={getIconName(ICONS.checkbox, typeItem.enabled)}
                size={18}
                color={typeItem.enabled ? COLORS.primary : COLORS.inactive}
              />
              <Text
                style={[
                  styles.typeChipText,
                  {
                    color: typeItem.enabled
                      ? COLORS.text
                      : COLORS.textMuted,
                  },
                ]}
              >
                {typeItem.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Reviews Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          User Reviews ({toiletReviews.length})
        </Text>

        {toiletReviews.length === 0 ? (
          <Text style={styles.emptyReviewsText}>
            No reviews yet. Be the first to rate this toilet!
          </Text>
        ) : (
          toiletReviews.map((rev) => {
            const author =
              users.find((u) => u.id === rev.userId)?.displayName ??
              'Community User';
            const isCurrentUser = rev.userId === currentUser.id;

            return (
              <View key={rev.id} style={styles.reviewItem}>
                <View style={styles.reviewHeaderRow}>
                  <Text style={styles.reviewAuthor}>
                    {author} {isCurrentUser ? '(You)' : ''}
                  </Text>
                  <StarRating rating={rev.rating} size={14} />
                </View>
                {rev.comment ? (
                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                ) : null}
              </View>
            );
          })
        )}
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
    paddingBottom: SPACING.xl,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  notFoundTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  notFoundSubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  photo: {
    width: '100%',
    height: 210,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.border,
  },
  missingPhotoBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
  },
  missingPhotoTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  missingPhotoSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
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
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: SPACING.md,
  },
  address: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  trustBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  trustStatsRow: {
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  trustStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  trustStatValue: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  trustRuleText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginTop: 4,
  },
  actionsGrid: {
    gap: SPACING.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minHeight: 48,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  actionButtonFilled: {
    backgroundColor: COLORS.primary,
  },
  actionButtonOutline: {
    backgroundColor: COLORS.surface,
  },
  actionButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  secondaryActionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 48,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  ratingHint: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  interactiveStarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  selectedStarsLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.primary,
  },
  commentInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: SPACING.md,
  },
  ratingButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  cancelRatingButton: {
    flex: 1,
    minHeight: 46,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  cancelRatingText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  submitRatingButton: {
    flex: 2,
    minHeight: 46,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  submitRatingText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  hoursValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  openStatusDot: {
    width: 8,
    height: 8,
    borderRadius: RADIUS.full,
  },
  descriptionBlock: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 4,
  },
  descriptionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 20,
  },
  typesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  typeChipEnabled: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  typeChipDisabled: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  typeChipText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  emptyReviewsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },
  reviewItem: {
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 4,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewAuthor: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text,
  },
  reviewComment: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
