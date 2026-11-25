import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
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
      setNameError('Display name must be at least 2 characters.');
      return;
    }
    if (trimmed.length > 35) {
      setNameError('Display name must be 35 characters or fewer.');
      return;
    }

    setNameError(null);
    await updateDisplayName(trimmed);
    setIsEditingName(false);
    showToast('Display name saved!');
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
              <Text style={styles.profileLabel}>Local Profile</Text>
              {!isEditingName ? (
                <View style={styles.displayNameRow}>
                  <Text style={styles.displayNameText} numberOfLines={1}>
                    {currentUser.displayName}
                  </Text>
                  <TouchableOpacity
                    style={styles.editIconButton}
                    onPress={() => setIsEditingName(true)}
                    accessibilityLabel="Edit display name"
                    activeOpacity={0.75}
                  >
                    <Ionicons
                      name={ICONS.edit.outline}
                      size={SIZES.detailIcon + 2}
                      color={COLORS.primary}
                    />
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          </View>

          {isEditingName ? (
            <View style={styles.editNameBlock}>
              <Text style={styles.inputLabel}>Display Name</Text>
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
                placeholder="Enter your display name"
                placeholderTextColor={COLORS.textMuted}
                maxLength={35}
                autoFocus
              />
              {nameError ? (
                <Text style={styles.errorText}>{nameError}</Text>
              ) : null}

              <View style={styles.editButtonsRow}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={handleCancelEditName}
                  activeOpacity={0.85}
                >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={handleSaveName}
                  activeOpacity={0.85}
                >
                  <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : null}
        </View>

        {/* Contributions Summary Card */}
        <View style={styles.card}>
          <View style={styles.contributionsHeaderRow}>
            <Text style={styles.sectionTitle}>My Contributions</Text>
            <View style={styles.totalBadge}>
              <Text style={styles.totalBadgeText}>
                {totalContributions} total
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
              <Text style={styles.statLabel}>Toilets Added</Text>
            </View>

            <View style={styles.statBox}>
              <Ionicons
                name={ICONS.confirm.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.verified}
              />
              <Text style={styles.statNumber}>{myConfirmations.length}</Text>
              <Text style={styles.statLabel}>Confirmations</Text>
            </View>

            <View style={styles.statBox}>
              <Ionicons
                name={ICONS.star.outline}
                size={SIZES.cardTrustIcon}
                color={COLORS.star}
              />
              <Text style={styles.statNumber}>{myReviews.length}</Text>
              <Text style={styles.statLabel}>Ratings</Text>
            </View>
          </View>
        </View>

        {/* Contributed Toilets List / Empty State */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Places I Helped Verify</Text>

          {contributedToilets.length === 0 ? (
            <View style={styles.emptyContributionsBox}>
              <Ionicons
                name={ICONS.info.outline}
                size={SIZES.mapCircleButton}
                color={COLORS.inactive}
              />
              <Text style={styles.emptyTitle}>No contributions yet</Text>
              <Text style={styles.emptySubtitle}>
                Add a public toilet, confirm an existing toilet, or leave a star rating to build community trust!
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
              if (addedByMe) actionTags.push('Added');
              if (confirmedByMe) actionTags.push('Confirmed');
              if (myReview) actionTags.push(`Rated ${myReview.rating}★`);

              return (
                <TouchableOpacity
                  key={toilet.id}
                  style={[
                    styles.contributedItem,
                    index > 0 ? styles.contributedItemBorder : null,
                  ]}
                  onPress={() => router.push(`/toilet/${toilet.id}`)}
                  activeOpacity={0.8}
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
                </TouchableOpacity>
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
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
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
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfoColumn: {
    flex: 1,
    gap: 2,
  },
  profileLabel: {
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
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  editIconButton: {
    padding: SPACING.xs,
  },
  editNameBlock: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  inputLabel: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  nameInput: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    height: SIZES.searchBarHeight,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
  },
  errorText: {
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
    height: SIZES.searchBarHeight,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  saveBtn: {
    flex: 1,
    height: SIZES.searchBarHeight,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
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
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  totalBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
  },
  totalBadgeText: {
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
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  statNumber: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  statLabel: {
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
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginTop: SPACING.xs,
  },
  emptySubtitle: {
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
    gap: SPACING.sm,
  },
  contributedItemBorder: {
    borderTopWidth: 1,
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
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  contributedTags: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHTS.medium,
  },
});
