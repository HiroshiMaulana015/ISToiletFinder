import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Image,
  Alert,
  PanResponder,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  ISTANBUL_INITIAL_REGION,
  RADIUS,
  SIZES,
  SPACING,
  WHEELCHAIR_ICON,
  getIconName,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { StarRating } from '../../components/StarRating';
import { formatOpeningHours, isToiletOpenNow } from '../../utils/openingHours';
import {
  calculateDistanceKm,
  formatDistance,
} from '../../utils/location';
import { PaymentMethod } from '../../types';

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  istanbulkart: 'Istanbulkart',
  bankcard: 'Card',
  cash: 'Cash',
};

export default function ToiletDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Swipe right anywhere on the detail page to navigate back
  const swipeBackResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        gestureState.dx > 25 &&
        Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > 60) {
          router.back();
        }
      },
    })
  ).current;
  const {
    toilets,
    reviews,
    confirmations,
    users,
    currentUser,
    userLocation,
    confirmToilet,
    saveReview,
    openDirectionsForToilet,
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
    () => toiletReviews.find((r) => r.userId === currentUser.id) ?? null,
    [toiletReviews, currentUser.id]
  );

  const hasUserConfirmed = useMemo(
    () =>
      confirmations.some(
        (c) => c.toiletId === id && c.userId === currentUser.id
      ),
    [confirmations, id, currentUser.id]
  );

  const [selectedStars, setSelectedStars] = useState<number>(
    existingUserReview?.rating ?? 0
  );
  const [commentText, setCommentText] = useState<string>(
    existingUserReview?.comment ?? ''
  );

  useEffect(() => {
    if (existingUserReview) {
      setSelectedStars(existingUserReview.rating);
      setCommentText(existingUserReview.comment ?? '');
    } else {
      setSelectedStars(0);
      setCommentText('');
    }
  }, [existingUserReview]);

  if (!toilet) {
    return (
      <View style={styles.centered}>
        <Ionicons
          name={ICONS.warning.outline}
          size={SIZES.headerCircleButton}
          color={COLORS.danger}
        />
        <Text style={styles.notFoundTitle}>Toilet Not Found</Text>
        <Text style={styles.notFoundSubtitle}>
          We could not find a toilet with ID &quot;{id}&quot; in the local database.
        </Text>
      </View>
    );
  }

  const referenceCoords = userLocation ?? {
    latitude: ISTANBUL_INITIAL_REGION.latitude,
    longitude: ISTANBUL_INITIAL_REGION.longitude,
  };
  const distanceKm = calculateDistanceKm(
    referenceCoords.latitude,
    referenceCoords.longitude,
    toilet.latitude,
    toilet.longitude
  );

  const isVerified = toilet.trust.isVerified;
  const isOpen = isToiletOpenNow(toilet.openingHours);
  const hoursLabel = formatOpeningHours(toilet.openingHours);

  const paymentSummary = toilet.isFree
    ? 'Public free entry'
    : toilet.paymentMethods.length > 0
      ? toilet.paymentMethods.map((m) => PAYMENT_LABELS[m]).join(' · ')
      : 'Paid entry';

  const nonAccessibleTypes: string[] = [];
  if (toilet.types.sit) nonAccessibleTypes.push('Sit');
  if (toilet.types.squat) nonAccessibleTypes.push('Squat');
  if (toilet.types.urinal) nonAccessibleTypes.push('Urinal');

  const handleConfirmExists = () => {
    if (hasUserConfirmed) {
      Alert.alert(
        'Already Confirmed',
        'You have already confirmed that this toilet exists. Each user can confirm a toilet once.'
      );
      return;
    }

    Alert.alert(
      'Confirm Toilet',
      'Do you want to confirm that the toilet is exist?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, its exist',
          onPress: async () => {
            await confirmToilet(toilet.id);
          },
        },
      ]
    );
  };

  const handleSaveRating = async () => {
    if (selectedStars < 1 || selectedStars > 5) {
      Alert.alert('Select a Rating', 'Please tap between 1 and 5 stars before saving.');
      return;
    }

    await saveReview(toilet.id, selectedStars, commentText);
    Alert.alert(
      existingUserReview ? 'Rating Updated' : 'Rating Saved',
      'Your review has been saved to the local SQLite database.'
    );
  };

  const handleOpenDirections = async () => {
    await openDirectionsForToilet(toilet);
  };

  const handleSuggestUpdate = () => {
    router.push({
      pathname: '/(tabs)/add',
      params: { editId: toilet.id },
    });
  };

  return (
    <View
      style={styles.screenContainer}
      {...swipeBackResponder.panHandlers}
    >
      <Stack.Screen
        options={{
          headerShown: false,
          animation: 'slide_from_right',
          animationDuration: 280,
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Hero Image / Placeholder with Floating Buttons & Mini-Map */}
        <View style={styles.heroContainer}>
          {toilet.photoUri ? (
            <Image
              source={{ uri: toilet.photoUri }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.heroPlaceholder}>
              <Ionicons
                name={ICONS.image.outline}
                size={SIZES.headerCircleButton}
                color={COLORS.inactive}
              />
              <Text style={styles.heroPlaceholderTitle}>
                No Photo Available Yet
              </Text>
              <Text style={styles.heroPlaceholderSubtitle}>
                Tap the edit icon above or &quot;Suggest an update&quot; to attach a photo
              </Text>
            </View>
          )}

          {/* Floating Top Header Buttons (Back on left, Actions on right) */}
          <View
            style={[
              styles.floatingHeaderRow,
              { top: Math.max(insets.top, SPACING.md) },
            ]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.headerCircleBtn,
                pressed ? styles.headerCircleBtnPressed : null,
              ]}
              onPress={() => router.back()}
              accessibilityLabel="Go back"
            >
              <Ionicons
                name={ICONS.back.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.text}
              />
            </Pressable>

            <View style={styles.headerRightGroup}>
              <Pressable
                style={({ pressed }) => [
                  styles.headerCircleBtn,
                  hasUserConfirmed
                    ? pressed
                      ? styles.headerCircleBtnActivePressed
                      : styles.headerCircleBtnActive
                    : pressed
                      ? styles.headerCircleBtnPressed
                      : null,
                ]}
                onPress={handleConfirmExists}
                accessibilityLabel="Confirm this toilet exists"
              >
                <Ionicons
                  name={getIconName(ICONS.confirm, hasUserConfirmed)}
                  size={SIZES.cardTrustIcon}
                  color={hasUserConfirmed ? COLORS.onPrimary : COLORS.text}
                />
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.headerCircleBtn,
                  pressed ? styles.headerCircleBtnPressed : null,
                ]}
                onPress={handleSuggestUpdate}
                accessibilityLabel="Suggest an update"
              >
                <Ionicons
                  name={ICONS.edit.outline}
                  size={SIZES.cardTrustIcon}
                  color={COLORS.text}
                />
              </Pressable>
            </View>
          </View>

          {/* Bottom-Right Mini-Map Thumbnail */}
          <Pressable
            style={({ pressed }) => [
              styles.miniMapCard,
              pressed ? styles.miniMapCardPressed : null,
            ]}
            onPress={handleOpenDirections}
          >
            <MapView
              style={styles.miniMap}
              pointerEvents="none"
              initialRegion={{
                latitude: toilet.latitude,
                longitude: toilet.longitude,
                latitudeDelta: 0.008,
                longitudeDelta: 0.008,
              }}
            >
              <Marker
                coordinate={{
                  latitude: toilet.latitude,
                  longitude: toilet.longitude,
                }}
                pinColor={isOpen ? COLORS.verified : COLORS.danger}
              />
            </MapView>
          </Pressable>
        </View>

        {/* Overlapping Rounded White Content Sheet */}
        <View style={styles.sheetContainer}>
          {/* Title with inline Verified Check right beside the title text */}
          <Text style={styles.titleText}>
            {toilet.name}
            {isVerified ? (
              <>
                {' '}
                <Ionicons
                  name={ICONS.confirm.filled}
                  size={SIZES.mapButtonIcon}
                  color={COLORS.verified}
                  accessibilityLabel="Verified"
                />
              </>
            ) : null}
          </Text>

          {/* Toilet Address */}
          {toilet.address ? (
            <Text style={styles.addressText}>{toilet.address}</Text>
          ) : null}

          {/* 5-Star Average Rating Visualization under the address */}
          <View style={styles.ratingUnderAddressRow}>
            <StarRating
              rating={toilet.trust.averageRating}
              size={SIZES.detailIcon}
            />
            <Text style={styles.ratingUnderAddressText}>
              {toilet.trust.ratingCount > 0
                ? `${toilet.trust.averageRating.toFixed(1)} (${toilet.trust.ratingCount})`
                : 'No ratings yet'}
            </Text>
          </View>

          <View style={styles.divider} />

          {/* 1 Unified Card with the 4 Stacked Detail Sections */}
          <View style={styles.unifiedDetailCard}>
            {/* 1. Entry Fee & Payment Methods */}
            <View style={styles.detailSectionItem}>
              <Text style={styles.cardCategoryLabel}>Entry Fee & Payment</Text>
              <Text style={styles.cardMainValue}>{paymentSummary}</Text>
              <View style={styles.cardPriceBadge}>
                <Text style={styles.cardPriceBadgeText}>
                  {toilet.isFree ? 'Free' : `₺${toilet.price}`}
                </Text>
              </View>
            </View>

            <View style={styles.cardInnerDivider} />

            {/* 2. Opening Hours & Live Status */}
            <View style={styles.detailSectionItem}>
              <Text style={styles.cardCategoryLabel}>Opening Hours</Text>
              <Text
                style={[
                  styles.cardMainValue,
                  toilet.openingHours.is24Hours
                    ? { color: COLORS.verified }
                    : null,
                ]}
              >
                {hoursLabel}
              </Text>
              {!toilet.openingHours.is24Hours ? (
                <Text
                  style={[
                    styles.openStatusDownText,
                    { color: isOpen ? COLORS.verified : COLORS.danger },
                  ]}
                >
                  {isOpen ? 'Open now' : 'Closed'}
                </Text>
              ) : null}
            </View>

            <View style={styles.cardInnerDivider} />

            {/* 3. Toilet Types & Wheelchair Icon */}
            <View style={styles.detailSectionItem}>
              <Text style={styles.cardCategoryLabel}>Toilet Types</Text>
              <View style={styles.typesValueInlineRow}>
                {nonAccessibleTypes.length > 0 ? (
                  <Text style={styles.cardMainValue}>
                    {nonAccessibleTypes.join(' · ')}
                    {toilet.types.accessible ? ' · ' : ''}
                  </Text>
                ) : null}
                {toilet.types.accessible ? (
                  <FontAwesome
                    name={WHEELCHAIR_ICON}
                    size={SIZES.detailIcon}
                    color={COLORS.text}
                    accessibilityLabel="Accessible"
                    accessible
                  />
                ) : null}
              </View>
            </View>

            <View style={styles.cardInnerDivider} />

            {/* 4. Distance */}
            <View style={styles.detailSectionItem}>
              <Text style={styles.cardCategoryLabel}>Distance</Text>
              <Text style={styles.cardMainValue}>
                {formatDistance(distanceKm)} from your location
              </Text>
            </View>

            <View style={styles.cardInnerDivider} />

            {/* 5. Description & Suggest an Update Button */}
            <View style={styles.detailSectionItem}>
              <Text style={styles.cardCategoryLabel}>Description</Text>
              <Text style={styles.descriptionParagraph}>
                {toilet.description
                  ? toilet.description
                  : 'Public toilet in Istanbul. Help keep this information accurate by suggesting an update.'}
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.suggestUpdateButton,
                  pressed ? styles.suggestUpdateButtonPressed : null,
                ]}
                onPress={handleSuggestUpdate}
              >
                <Ionicons
                  name={ICONS.edit.outline}
                  size={SIZES.detailIcon}
                  color={COLORS.primary}
                />
                <Text style={styles.suggestUpdateButtonText}>
                  Suggest an update
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Always-visible Rating Card */}
          <View style={styles.ratingFormBox}>
            <Text style={styles.sectionTitle}>Rate this toilet</Text>

            <View style={styles.interactiveStarWrapper}>
              <StarRating
                rating={selectedStars}
                size={SIZES.mapCircleButton}
                interactive
                onSelectRating={setSelectedStars}
              />
              <Text style={styles.selectedStarsLabel}>
                {selectedStars} / 5
              </Text>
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

            <Pressable
              style={({ pressed }) => [
                styles.submitRatingButton,
                pressed ? styles.submitRatingButtonPressed : null,
              ]}
              onPress={handleSaveRating}
            >
              <Text style={styles.submitRatingText}>
                {existingUserReview ? 'Update Rating' : 'Save Rating'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.divider} />

          {/* Community Reviews Section */}
          <Text style={styles.sectionTitle}>
            Reviews ({toiletReviews.length})
          </Text>

          {toiletReviews.length === 0 ? (
            <Text style={styles.emptyReviewsText}>
              No reviews yet. Tap &quot;Rate&quot; below to share your experience!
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
                    <StarRating rating={rev.rating} size={SIZES.filterChipIcon} />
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

      {/* Fixed Bottom Action Bar (Confirm Toilet in grey & Directions in blue) */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, SPACING.md) },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.confirmGreyBottomButton,
            pressed ? styles.confirmGreyBottomButtonPressed : null,
          ]}
          onPress={handleConfirmExists}
        >
          <Ionicons
            name={getIconName(ICONS.confirm, hasUserConfirmed)}
            size={SIZES.detailIcon}
            color={hasUserConfirmed ? COLORS.verified : COLORS.text}
          />
          <Text style={styles.confirmGreyBottomButtonText}>
            {hasUserConfirmed ? 'Confirmed exists' : 'Confirm toilet'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.directionsBlueBottomButton,
            pressed ? styles.directionsBlueBottomButtonPressed : null,
          ]}
          onPress={handleOpenDirections}
        >
          <Ionicons
            name={ICONS.location.filled}
            size={SIZES.detailIcon}
            color={COLORS.onPrimary}
          />
          <Text style={styles.directionsBlueBottomButtonText}>Navigate</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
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
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  notFoundSubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  heroContainer: {
    width: '100%',
    height: SIZES.heroHeight,
    backgroundColor: COLORS.primaryLight,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    backgroundColor: COLORS.primaryLight,
  },
  heroPlaceholderTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  heroPlaceholderSubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  floatingHeaderRow: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  headerCircleBtn: {
    width: SIZES.headerCircleButton,
    height: SIZES.headerCircleButton,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...APPLE_SHADOWS.floating,
  },
  headerCircleBtnPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  headerCircleBtnActive: {
    backgroundColor: COLORS.primary,
  },
  headerCircleBtnActivePressed: {
    backgroundColor: COLORS.primaryDark,
  },
  miniMapCard: {
    position: 'absolute',
    right: SPACING.md,
    bottom: SPACING.xl + SPACING.xs,
    width: SIZES.miniMapSize,
    height: SIZES.miniMapSize,
    borderRadius: RADIUS.lg,
    borderCurve: CORNER_CURVE,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.surface,
    backgroundColor: COLORS.surface,
    ...APPLE_SHADOWS.floating,
  },
  miniMapCardPressed: {
    opacity: 0.9,
  },
  miniMap: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.sheet,
    borderTopRightRadius: RADIUS.sheet,
    borderCurve: CORNER_CURVE,
    marginTop: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  titleText: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  addressText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  ratingUnderAddressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  ratingUnderAddressText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  unifiedDetailCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  detailSectionItem: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  cardInnerDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm + 2,
  },
  cardCategoryLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
  },
  cardMainValue: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  typesValueInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  cardPriceBadge: {
    marginTop: 2,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosTintedBg,
  },
  cardPriceBadgeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  openStatusDownText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    marginTop: 2,
  },
  descriptionParagraph: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: FONT_SIZES.xl,
  },
  suggestUpdateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosTintedBg,
    width: '100%',
  },
  suggestUpdateButtonPressed: {
    backgroundColor: COLORS.iosTintedPressed,
  },
  suggestUpdateButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  ratingFormBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  interactiveStarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  selectedStarsLabel: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  commentInput: {
    fontFamily: FONTS.body,
    backgroundColor: COLORS.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    minHeight: SIZES.miniMapSize,
    textAlignVertical: 'top',
    marginBottom: SPACING.md,
  },
  submitRatingButton: {
    width: '100%',
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  submitRatingButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  submitRatingText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  emptyReviewsText: {
    fontFamily: FONTS.bodyItalic,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  reviewItem: {
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SPACING.xs,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewAuthor: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  reviewComment: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  confirmGreyBottomButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
  },
  confirmGreyBottomButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  confirmGreyBottomButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  directionsBlueBottomButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    height: SIZES.appleButtonLg,
    borderRadius: RADIUS.buttonLg,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.primary,
  },
  directionsBlueBottomButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  directionsBlueBottomButtonText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
});
