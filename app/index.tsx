import React, { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
} from '../constants/theme';
import { useAppContext } from '../context/AppContext';

export default function LandingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    setPendingNearMeActivation,
    requestLocationPermission,
    language,
    setLanguage,
    t,
  } = useAppContext();
  const isNavigatingRef = useRef(false);

  const handleNearMePress = async () => {
    if (isNavigatingRef.current) return;
    isNavigatingRef.current = true;
    try {
      const granted = await requestLocationPermission();
      setPendingNearMeActivation(granted);
    } catch {
      setPendingNearMeActivation(false);
    } finally {
      router.replace('/(tabs)/map');
    }
  };

  const handleNotNowPress = () => {
    if (isNavigatingRef.current) return;
    isNavigatingRef.current = true;
    setPendingNearMeActivation(false);
    router.replace('/(tabs)/map');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View
        style={[
          styles.langToggleTrack,
          { top: Math.max(insets.top, SPACING.md) + SPACING.xs },
        ]}
      >
        {(['en', 'tr'] as const).map((code) => {
          const active = language === code;
          return (
            <Pressable
              key={code}
              onPress={() => setLanguage(code)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[
                styles.langOption,
                active ? styles.langOptionActive : null,
              ]}
            >
              <Text
                style={[
                  styles.langOptionText,
                  active
                    ? styles.langOptionTextActive
                    : styles.langOptionTextInactive,
                ]}
              >
                {code.toUpperCase()}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.centerContent}>
        <Text
          style={styles.title}
          numberOfLines={2}
          adjustsFontSizeToFit
        >
          {t.landing.title}
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.nearMeButton,
            pressed ? styles.nearMeButtonPressed : null,
          ]}
          onPress={handleNearMePress}
          accessibilityRole="button"
          accessibilityLabel={t.landing.nearMe}
        >
          <Ionicons
            name={ICONS.myLocation.filled}
            size={SIZES.cardTrustIcon}
            color={COLORS.primary}
          />
          <Text style={styles.nearMeText}>{t.landing.nearMe}</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.notNowButton,
            pressed ? styles.notNowButtonPressed : null,
          ]}
          onPress={handleNotNowPress}
          accessibilityRole="button"
          accessibilityLabel={t.landing.notNow}
        >
          <Text style={styles.notNowText}>{t.landing.notNow}</Text>
        </Pressable>
      </View>

      {language === 'en' ? (
        <Text
          style={[
            styles.ibbBottomNote,
            { bottom: Math.max(insets.bottom, SPACING.md) + SPACING.xs },
          ]}
        >
          {t.ibb.explanation}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  langToggleTrack: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkSurfacePressed,
    borderWidth: 1,
    borderColor: COLORS.darkBorder,
    borderRadius: RADIUS.full,
    padding: SIZES.segmentedTrackPadding,
    gap: 2,
  },
  langOption: {
    paddingHorizontal: SPACING.md - 2,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.full,
  },
  langOptionActive: {
    backgroundColor: COLORS.surface,
  },
  langOptionText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.bold,
  },
  langOptionTextActive: {
    color: COLORS.primary,
  },
  langOptionTextInactive: {
    color: COLORS.darkTabInactive,
  },
  centerContent: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: FONT_SIZES.landingTitle,
    lineHeight: FONT_SIZES.landingTitleLineHeight,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.onPrimary,
    textAlign: 'center',
  },
  nearMeButton: {
    marginTop: SPACING.lg,
    height: SIZES.appleButtonLg,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    ...APPLE_SHADOWS.floating,
  },
  nearMeButtonPressed: {
    backgroundColor: COLORS.cardPressed,
  },
  nearMeText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.primary,
  },
  notNowButton: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  notNowButtonPressed: {
    opacity: 0.7,
  },
  notNowText: {
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    color: COLORS.textMuted,
    textDecorationLine: 'underline',
  },
  ibbBottomNote: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    textAlign: 'center',
    fontFamily: FONTS.body,
    fontSize: FONT_SIZES.xs,
    color: COLORS.darkTabInactive,
  },
});
