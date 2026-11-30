import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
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
  const { setPendingNearMeActivation } = useAppContext();

  const handleNearMePress = () => {
    setPendingNearMeActivation(true);
    router.replace('/(tabs)/map');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.centerContent}>
        <Text
          style={styles.title}
          numberOfLines={2}
          adjustsFontSizeToFit
        >
          {'Toilet\nFinder'}
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.nearMeButton,
            pressed ? styles.nearMeButtonPressed : null,
          ]}
          onPress={handleNearMePress}
          accessibilityRole="button"
          accessibilityLabel="Near me"
        >
          <Ionicons
            name={ICONS.myLocation.filled}
            size={SIZES.cardTrustIcon}
            color={COLORS.primary}
          />
          <Text style={styles.nearMeText}>Near me</Text>
        </Pressable>
      </View>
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
});
