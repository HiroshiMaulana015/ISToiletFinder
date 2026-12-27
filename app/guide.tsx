import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
} from '../constants/theme';
import { useAppContext } from '../context/AppContext';
import {
  ISTANBUL_TRANSIT_LINES,
  TransitLineInfo,
} from '../data/istanbulStations';

const SIGN_KEYWORDS = ['WC', 'TUVALET', 'BAY / BAYAN', 'ENGELLİ', 'BEBEK BAKIM'];

export default function IstanbulGuideScreen() {
  const insets = useSafeAreaInsets();
  const { isOffline, t } = useAppContext();

  const [selectedLineCode, setSelectedLineCode] = useState<string>(
    ISTANBUL_TRANSIT_LINES[1]?.code ?? ISTANBUL_TRANSIT_LINES[0].code
  );
  const [isLinePickerOpen, setIsLinePickerOpen] = useState<boolean>(false);

  const selectedLine: TransitLineInfo = useMemo(
    () =>
      ISTANBUL_TRANSIT_LINES.find((line) => line.code === selectedLineCode) ??
      ISTANBUL_TRANSIT_LINES[0],
    [selectedLineCode]
  );

  const handleSelectLine = (line: TransitLineInfo) => {
    setSelectedLineCode(line.code);
    setIsLinePickerOpen(false);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, SPACING.lg) + SPACING.md },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Offline Status Banner */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerTopRow}>
            <View style={styles.offlinePill}>
              <Ionicons
                name={isOffline ? ICONS.wifiOff.filled : ICONS.confirm.filled}
                size={SIZES.filterChipIcon}
                color={COLORS.onPrimary}
              />
              <Text style={styles.offlinePillText}>
                {isOffline ? t.guide.offlineActive : t.guide.offlineReady}
              </Text>
            </View>
            <View style={styles.ibbBadge}>
              <Text style={styles.ibbBadgeText}>{t.guide.ibbLocalBadge}</Text>
            </View>
          </View>
          <Text style={styles.bannerTitle}>{t.guide.bannerTitle}</Text>
        </View>

        {/* 2. Where to Find Toilets in Istanbul & Turkey */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            {t.guide.whereToFindTitle}
          </Text>
          <Text style={styles.sectionHint}>
            {t.guide.signsHint}
          </Text>
          <View style={styles.signsRow}>
            {SIGN_KEYWORDS.map((sign) => (
              <View key={sign} style={styles.signChip}>
                <Text style={styles.signChipText}>{sign}</Text>
              </View>
            ))}
          </View>

          <View style={styles.itemsStack}>
            {t.guide.whereItems.map((item) => (
              <View key={item.title} style={styles.infoBox}>
                <Text style={styles.infoBoxTitle}>{item.title}</Text>
                <Text style={styles.infoBoxSubtitle}>{item.subtitle}</Text>
                <Text style={styles.infoBoxBody}>{item.detail}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 3. How to Ask in Turkish */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{t.guide.howToAskTitle}</Text>
          <View style={styles.itemsStack}>
            {t.guide.phrases.map((phrase) => (
              <View key={phrase.tr} style={styles.phraseCard}>
                <Text style={styles.phraseTr}>{phrase.tr}</Text>
                <Text style={styles.phraseEn}>{phrase.meaning}</Text>
                <Text style={styles.phrasePron}>
                  {t.guide.sayPrefix} {phrase.pron}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* 4. Who to Ask */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{t.guide.whoToAskTitle}</Text>
          <View style={styles.itemsStack}>
            {t.guide.whoItems.map((person) => (
              <View key={person.role} style={styles.whoRow}>
                <Ionicons
                  name={ICONS.profile.outline}
                  size={SIZES.mapButtonIcon}
                  color={COLORS.primary}
                />
                <View style={styles.whoTextCol}>
                  <Text style={styles.whoRole}>{person.role}</Text>
                  <Text style={styles.whoCue}>{person.cue}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 5. Public Transport Station Toilet Checker (Line Filter + Station List) */}
        <View style={styles.sectionCard}>
          <View style={styles.checkerHeaderRow}>
            <Text style={styles.sectionTitle}>{t.guide.checkerTitle}</Text>
            <View style={styles.ibbBadge}>
              <Text style={styles.ibbBadgeText}>İBB</Text>
            </View>
          </View>
          <Text style={styles.sectionHint}>
            {t.guide.checkerHint}
          </Text>

          <Text style={styles.dropdownLabel}>{t.guide.transitLineLabel}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.dropdownButton,
              pressed ? styles.dropdownButtonPressed : null,
            ]}
            onPress={() => setIsLinePickerOpen(true)}
          >
            <Text style={styles.dropdownValueText} numberOfLines={1}>
              {selectedLine.label}
            </Text>
            <Ionicons
              name={ICONS.chevronDown.outline}
              size={SIZES.mapButtonIcon}
              color={COLORS.textSecondary}
            />
          </Pressable>

          {/* Direct Station Availability List */}
          <View style={styles.stationList}>
            {selectedLine.stations.map((station) => (
              <View
                key={station.name}
                style={[
                  styles.stationRow,
                  station.available
                    ? styles.stationRowAvailable
                    : styles.stationRowUnavailable,
                ]}
              >
                <Text style={styles.stationRowName} numberOfLines={1}>
                  {station.name}
                </Text>

                <View style={styles.stationRowRight}>
                  {station.available ? (
                    <View style={styles.ibbBadge}>
                      <Text style={styles.ibbBadgeText}>İBB</Text>
                    </View>
                  ) : null}
                  <Text
                    style={[
                      styles.stationStatusLabel,
                      station.available
                        ? styles.stationStatusAvailable
                        : styles.stationStatusUnavailable,
                    ]}
                  >
                    {station.available
                      ? t.guide.available
                      : t.guide.unavailable}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Transit Line Picker Modal */}
      <Modal
        visible={isLinePickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsLinePickerOpen(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setIsLinePickerOpen(false)}
        >
          <Pressable style={styles.modalSheet} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.guide.selectTransitLine}</Text>
              <Pressable
                onPress={() => setIsLinePickerOpen(false)}
                hitSlop={10}
                accessibilityLabel="Close picker"
              >
                <Ionicons
                  name={ICONS.closePlain.outline}
                  size={SIZES.cardTrustIcon}
                  color={COLORS.textSecondary}
                />
              </Pressable>
            </View>

            <ScrollView style={styles.modalList}>
              {ISTANBUL_TRANSIT_LINES.map((line) => {
                const active = line.code === selectedLine.code;
                return (
                  <Pressable
                    key={line.code}
                    style={({ pressed }) => [
                      styles.modalOption,
                      active ? styles.modalOptionActive : null,
                      pressed ? styles.modalOptionPressed : null,
                    ]}
                    onPress={() => handleSelectLine(line)}
                  >
                    <Text
                      style={[
                        styles.modalOptionText,
                        active ? styles.modalOptionTextActive : null,
                      ]}
                    >
                      {line.label}
                    </Text>
                    {active ? (
                      <Ionicons
                        name={ICONS.confirm.filled}
                        size={SIZES.mapButtonIcon}
                        color={COLORS.primary}
                      />
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  bannerCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...APPLE_SHADOWS.card,
  },
  bannerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.verified,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  offlinePillText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  ibbBadge: {
    backgroundColor: COLORS.nearMeSurface,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  ibbBadgeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.tabLabel,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  bannerTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    padding: SPACING.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    gap: SPACING.sm,
    ...APPLE_SHADOWS.card,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  sectionHint: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  signsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs + 2,
  },
  signChip: {
    backgroundColor: COLORS.iosTintedBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.xs,
    borderCurve: CORNER_CURVE,
  },
  signChipText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  itemsStack: {
    gap: SPACING.sm,
  },
  infoBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    padding: SPACING.sm + 2,
    gap: 2,
  },
  infoBoxTitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  infoBoxSubtitle: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.nearMeSurface,
  },
  infoBoxBody: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 17,
    marginTop: 2,
  },
  phraseCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    padding: SPACING.sm + 2,
    gap: 2,
  },
  phraseTr: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  phraseEn: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.textSecondary,
  },
  phrasePron: {
    fontFamily: FONTS.bodyItalic,
    fontSize: FONT_SIZES.xs,
    color: COLORS.inactive,
  },
  whoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    padding: SPACING.sm + 2,
  },
  whoTextCol: {
    flex: 1,
    gap: 2,
  },
  whoRole: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  whoCue: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  checkerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    backgroundColor: COLORS.iosSecondaryFill,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    height: SIZES.appleButtonMd,
  },
  dropdownButtonPressed: {
    backgroundColor: COLORS.iosSecondaryFillPressed,
  },
  dropdownValueText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.detail,
    color: COLORS.text,
  },
  stationList: {
    marginTop: SPACING.xs,
    gap: SPACING.xs + 2,
  },
  stationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderWidth: 1,
  },
  stationRowAvailable: {
    backgroundColor: COLORS.verifiedBg,
    borderColor: COLORS.verified,
  },
  stationRowUnavailable: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  stationRowName: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  stationRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs + 2,
  },
  stationStatusLabel: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  stationStatusAvailable: {
    color: COLORS.verified,
  },
  stationStatusUnavailable: {
    color: COLORS.textSecondary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlayBackdrop,
    justifyContent: 'center',
    padding: SPACING.md,
  },
  modalSheet: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.card,
    borderCurve: CORNER_CURVE,
    maxHeight: '70%',
    overflow: 'hidden',
    ...APPLE_SHADOWS.floating,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  modalList: {
    padding: SPACING.sm,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    borderRadius: RADIUS.md,
    borderCurve: CORNER_CURVE,
    gap: SPACING.sm,
  },
  modalOptionActive: {
    backgroundColor: COLORS.iosTintedBg,
  },
  modalOptionPressed: {
    backgroundColor: COLORS.iosSecondaryFill,
  },
  modalOptionText: {
    flex: 1,
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: COLORS.text,
  },
  modalOptionTextActive: {
    fontWeight: FONT_WEIGHTS.bold,
  },
});
