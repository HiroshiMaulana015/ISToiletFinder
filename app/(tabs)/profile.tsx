import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  CORNER_CURVE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
} from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { Toast } from '../../components/Toast';

export default function ProfileScreen() {
  const router = useRouter();
  const {
    currentUser,
    toilets,
    reviews,
    confirmations,
    toastMessage,
    showToast,
    updateDisplayName,
    language,
    setLanguage,
    t,
  } = useAppContext();

  const [nameInput, setNameInput] = useState<string>(currentUser.displayName);
  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [nameError, setNameError] = useState<string | null>(null);

  useEffect(() => {
    setNameInput(currentUser.displayName);
  }, [currentUser.displayName]);

  // Compute live contribution counts for the local user from SQLite state
  const myToilets = useMemo(
    () => toilets.filter((t) => t.createdBy === currentUser.id),
    [toilets, currentUser.id]
  );

  const myReviews = useMemo(
    () => reviews.filter((r) => r.userId === currentUser.id),
    [reviews, currentUser.id]
  );

  const myConfirmations = useMemo(
    () => confirmations.filter((c) => c.userId === currentUser.id),
    [confirmations, currentUser.id]
  );

  const totalContributions =
    myToilets.length + myReviews.length + myConfirmations.length;

  // Build a combined list of toilets this user has contributed to
  const contributedToilets = useMemo(() => {
    const relatedIds = new Set<string>([
      ...myToilets.map((t) => t.id),
      ...myReviews.map((r) => r.toiletId),
      ...myConfirmations.map((c) => c.toiletId),
    ]);
    return toilets.filter((t) => relatedIds.has(t.id));
  }, [toilets, myToilets, myReviews, myConfirmations]);

  const handleSaveName = async () => {
    const trimmed = nameInput.trim();
    if (trimmed.length < 2) {
      setNameError(t.profile.nameTooShort);
      return;
    }
    if (trimmed.length > 35) {
      setNameError(t.profile.nameTooLong);
      return;
    }

    setNameError(null);
    await updateDisplayName(trimmed);
    setIsEditingName(false);
    showToast(t.profile.nameSavedToast);
  };

  const handleCancelEditName = () => {
    setNameInput(currentUser.displayName);
    setNameError(null);
    setIsEditingName(false);
  };

  return (
    <View style={styles.screenContainer}>
      <Toast message={toastMessage} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Local User Profile Card */}
        <View style={styles.card}>
          <View style={styles.avatarHeaderRow}>
            <View style={styles.avatarCircle}>
              <Ionicons
                name={ICONS.profile.filled}
                size={SIZES.mapCircleButton}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.userInfoColumn}>
              <Text style={styles.profileLabel}>{t.profile.localProfile}</Text>
              {!isEditingName ? (
                <View style={styles.displayNameRow}>
                  <Text style={styles.displayNameText} numberOfLines={1}>
                    {currentUser.displayName}
                  </Text>
                  <Pressable
                    style={({ pressed }) => [
                      styles.editIconButton,
                      pressed ? styles.editIconButtonPressed : null,
                    ]}
                    onPress={() => setIsEditingName(true)}
                    accessibilityLabel={t.profile.displayNameLabel}
                  >
                    <Ionicons
                      name={ICONS.edit.outline}
                      size={SIZES.detailIcon}
                      color={COLORS.primary}
                    />
                  </Pressable>
                </View>
              ) : null}
            </View>
          </View>

          {isEditingName ? (
            <View style={styles.editNameBlock}>
              <Text style={styles.inputLabel}>{t.profile.displayNameLabel}</Text>
              <TextInput
                style={[
                  styles.nameInput,
                  nameError ? styles.inputError : null,
                ]}
                value={nameInput}
                onChangeText={(text) => {
                  setNameInput(text);
                  if (nameError) setNameError(null);
                }}
                placeholder={t.profile.displayNamePlaceholder}
                placeholderTextColor={COLORS.textMuted}
                maxLength={35}
                autoFocus
              />
              {nameError ? (
                <Text style={styles.errorText}>{nameError}</Text>
              ) : null}

              <View style={styles.editButtonsRow}>
                <Pressable
                  style={({ pressed }) => [
                    styles.cancelBtn,
                    pressed ? styles.cancelBtnPressed : null,
                  ]}
                  onPress={handleCancelEditName}
                >
                  <Text style={styles.cancelBtnText}>{t.common.cancel}</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.saveBtn,
                    pressed ? styles.saveBtnPressed : null,
                  ]}
                  onPress={handleSaveName}
                >
                  <Text style={styles.saveBtnText}>{t.common.save}</Text>
                </Pressable>
              </View>
            </View>
          ) : null}
        </View>

        {/* App Language Row */}
        <View style={[styles.card, styles.guideMenuRow]}>
          <View style={styles.guideMenuLeft}>
            <View style={styles.guideMenuIconCircle}>
              <Ionicons
                name={ICONS.globe.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.guideMenuTextCol}>
              <Text style={styles.guideMenuTitle}>{t.profile.languageRowTitle}</Text>
              <Text style={styles.guideMenuSubtitle}>
                {t.profile.languageRowSubtitle}
              </Text>
            </View>
          </View>
          <View style={styles.langToggleTrack}>
            {(['en', 'tr'] as const).map((lang) => {
              const active = language === lang;
              return (
                <Pressable
                  key={lang}
                  onPress={() => setLanguage(lang)}
                  style={[
                    styles.langToggleOption,
                    active ? styles.langToggleOptionActive : null,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={lang === 'en' ? 'English' : 'Turkish'}
                >
                  <Text
                    style={[
                      styles.langToggleText,
                      active ? styles.langToggleTextActive : null,
                    ]}
                  >
                    {lang.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Offline Istanbul Toilet Guide Menu Row */}
        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.guideMenuRow,
            pressed ? styles.guideMenuRowPressed : null,
          ]}
          onPress={() => router.push('/guide')}
        >
          <View style={styles.guideMenuLeft}>
            <View style={styles.guideMenuIconCircle}>
              <Ionicons
                name={ICONS.book.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.primary}
              />
            </View>
            <View style={styles.guideMenuTextCol}>
              <Text style={styles.guideMenuTitle}>
                {t.profile.guideRowTitle}
              </Text>
              <Text style={styles.guideMenuSubtitle}>
                {t.profile.guideRowSubtitle}
              </Text>
            </View>
          </View>
          <Ionicons
            name={ICONS.chevronRight.outline}
            size={SIZES.mapButtonIcon}
            color={COLORS.inactive}
          />
        </Pressable>

        {/* Contributions Summary Card */}
        <View style={styles.card}>
          <View style={styles.contributionsHeaderRow}>
            <Text style={styles.sectionTitle}>{t.profile.myContributions}</Text>
            <View style={styles.totalBadge}>
              <Text style={styles.totalBadgeText}>
                {t.profile.totalSuffix(totalContributions)}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Ionicons
                name={ICONS.add.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.primary}
              />
              <Text style={styles.statNumber}>{myToilets.length}</Text>
              <Text style={styles.statLabel}>{t.profile.toiletsAdded}</Text>
            </View>

            <View style={styles.statBox}>
              <Ionicons
                name={ICONS.confirm.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.verified}
              />
              <Text style={styles.statNumber}>{myConfirmations.length}</Text>
              <Text style={styles.statLabel}>{t.profile.confirmations}</Text>
            </View>

            <View style={styles.statBox}>
              <Ionicons
                name={ICONS.star.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.star}
              />
              <Text style={styles.statNumber}>{myReviews.length}</Text>
              <Text style={styles.statLabel}>{t.profile.ratings}</Text>
            </View>
          </View>
        </View>

        {/* Contributed Toilets List / Empty State */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.profile.placesHelpedVerify}</Text>

          {contributedToilets.length === 0 ? (
            <View style={styles.emptyContributionsBox}>
              <Ionicons
                name={ICONS.info.outline}
                size={SIZES.mapCircleButton}
                color={COLORS.inactive}
              />
              <Text style={styles.emptyTitle}>{t.profile.noContributionsTitle}</Text>
              <Text style={styles.emptySubtitle}>
                {t.profile.noContributionsSubtitle}
              </Text>
            </View>
          ) : (
            contributedToilets.map((toilet, index) => {
              const addedByMe = toilet.createdBy === currentUser.id;
              const confirmedByMe = myConfirmations.some(
                (c) => c.toiletId === toilet.id
              );
              const myReview = myReviews.find((r) => r.toiletId === toilet.id);

              const actionTags: string[] = [];
              if (addedByMe) actionTags.push(t.profile.tagAdded);
              if (confirmedByMe) actionTags.push(t.profile.tagConfirmed);
              if (myReview) actionTags.push(t.profile.tagRated(myReview.rating));

              return (
                <Pressable
                  key={toilet.id}
                  style={({ pressed }) => [
                    styles.contributedItem,
                    index > 0 ? styles.contributedItemBorder : null,
                    pressed ? styles.contributedItemPressed : null,
                  ]}
                  onPress={() => router.push(`/toilet/${toilet.id}`)}
                >
                  <View style={styles.contributedTextCol}>
                    <View style={styles.contributedTitleRow}>
                      <Text style={styles.contributedName} numberOfLines={1}>
                        {toilet.name}
                      </Text>
                      {toilet.trust.isVerified ? (
                        <Ionicons
                          name={ICONS.confirm.filled}
                          size={SIZES.detailIcon}
                          color={COLORS.verified}
                        />
                      ) : null}
                    </View>
                    <Text style={styles.contributedTags}>
                      {actionTags.join(' · ')}
                    </Text>
                  </View>

                  <Ionicons
                    name={ICONS.chevronRight.outline}
                    size={SIZES.detailIcon}
                    color={COLORS.inactive}
                  />
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SIZES.floatingTabBarClearance,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    ...APPLE_SHADOWS.card,
  },
  avatarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatarCircle: {
    width: SIZES.bottomPillHeight + SPACING.sm,
    height: SIZES.bottomPillHeight + SPACING.sm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosTintedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfoColumn: {
    flex: 1,
    gap: 2,
  },
  profileLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
  },
  displayNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  displayNameText: {
    flexShrink: 1,
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  editIconButton: {
    width: SIZES.appleButtonSm,
    height: SIZES.appleButtonSm,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosTintedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIconButtonPressed: {
    backgroundColor: COLORS.iosTintedPressed,
  },
  editNameBlock: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  nameInput: {
    fontFamily: FONTS.body,
    backgroundColor: COLORS.iosSecondaryFill,
    borderWidth: 1,
    borderColor: COLORS.transparent,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    height: SIZES.appleButtonMd,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
  },
  errorText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.danger,
    marginTop: SPACING.xs,
  },
  editButtonsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm + 2,
  },
  cancelBtn: {
    flex: 1,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.iosSecondaryFill,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtnPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  cancelBtnText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  saveBtn: {
    flex: 1,
    height: SIZES.appleButtonMd,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  saveBtnText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  contributionsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  totalBadge: {
    backgroundColor: COLORS.iosTintedBg,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  totalBadgeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.iosSecondaryFill,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statNumber: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  statLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  emptyContributionsBox: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    gap: SPACING.xs,
  },
  emptyTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  emptySubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: FONT_SIZES.lg,
  },
  contributedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.xs,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
    gap: SPACING.sm,
  },
  contributedItemPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  contributedItemBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: COLORS.border,
  },
  contributedTextCol: {
    flex: 1,
    gap: 2,
  },
  contributedTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  contributedName: {
    flexShrink: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  contributedTags: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.medium,
  },
  guideMenuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  guideMenuRowPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  guideMenuLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
  },
  guideMenuIconCircle: {
    width: SIZES.headerCircleButton,
    height: SIZES.headerCircleButton,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.iosTintedBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideMenuTextCol: {
    flex: 1,
    gap: 2,
  },
  guideMenuTitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  guideMenuSubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  langToggleTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.iosSecondaryFill,
    borderRadius: RADIUS.full,
    padding: 2,
    gap: 2,
  },
  langToggleOption: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
  },
  langToggleOptionActive: {
    backgroundColor: COLORS.primary,
  },
  langToggleText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
  },
  langToggleTextActive: {
    color: COLORS.onPrimary,
  },
});
