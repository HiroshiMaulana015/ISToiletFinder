import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  COLORS,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
} from '../constants/theme';
import { AppProvider, useAppContext } from '../context/AppContext';

function RootStack() {
  const { t } = useAppContext();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.onPrimary,
        headerTitleStyle: {
          fontFamily: FONTS.display,
          fontWeight: FONT_WEIGHTS.bold,
          fontSize: FONT_SIZES.headerTitle,
        },
        headerBackTitleStyle: {
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.sm,
        },
        contentStyle: { backgroundColor: COLORS.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ headerShown: false, animation: 'fade' }}
      />
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false, gestureEnabled: false }}
      />
      <Stack.Screen
        name="toilet/[id]"
        options={{
          title: t.nav.toiletDetails,
          headerBackTitle: t.common.back,
          headerShown: false,
          animation: 'slide_from_right',
          animationDuration: 280,
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
        }}
      />
      <Stack.Screen
        name="nearby"
        options={{
          title: t.nav.nearbyTitle,
          headerBackTitle: t.tabs.map,
        }}
      />
      <Stack.Screen
        name="guide"
        options={{
          title: t.nav.guideTitle,
          headerBackTitle: t.common.back,
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name="navigation/[id]"
        options={{
          headerShown: false,
          gestureEnabled: false,
          animation: 'slide_from_bottom',
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [FONTS.display]: require('../assets/fonts/Unbounded-VariableFont_wght.ttf'),
    [FONTS.body]: require('../assets/fonts/DMSans-VariableFont.ttf'),
    [FONTS.bodyItalic]: require('../assets/fonts/DMSans-Italic-VariableFont.ttf'),
  });

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <AppProvider>
      <StatusBar style="light" />
      <RootStack />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});
