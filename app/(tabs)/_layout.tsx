import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  DEFAULT_TAB_BAR_STYLE,
  FONTS,
  FONT_SIZES,
  FONT_WEIGHTS,
  ICONS,
} from '../../constants/theme';
import { FloatingTabBar } from '../../components/FloatingTabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.onPrimary,
        headerTitleStyle: {
          fontFamily: FONTS.display,
          fontWeight: FONT_WEIGHTS.bold,
          fontSize: FONT_SIZES.headerTitle,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,
        tabBarStyle: DEFAULT_TAB_BAR_STYLE,
        tabBarLabelStyle: {
          fontFamily: FONTS.body,
          fontSize: FONT_SIZES.tabLabel,
          fontWeight: FONT_WEIGHTS.detail,
        },
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          headerShown: false,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? ICONS.map.filled : ICONS.map.outline}
              size={size}
              color={focused ? COLORS.primary : COLORS.inactive}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="list"
        options={{
          title: 'List',
          headerTitle: 'Nearby Toilets',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? ICONS.list.filled : ICONS.list.outline}
              size={size}
              color={focused ? COLORS.primary : COLORS.inactive}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Add',
          headerTitle: 'Add a Public Toilet',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? ICONS.add.filled : ICONS.add.outline}
              size={size}
              color={focused ? COLORS.primary : COLORS.inactive}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerTitle: 'My Profile',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name={focused ? ICONS.profile.filled : ICONS.profile.outline}
              size={size}
              color={focused ? COLORS.primary : COLORS.inactive}
            />
          ),
        }}
      />
    </Tabs>
  );
}
