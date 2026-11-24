import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONT_SIZES, ICONS } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.onPrimary,
        headerTitleStyle: { fontWeight: '700', fontSize: FONT_SIZES.lg },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Map',
          headerTitle: 'Tuvalet Bul • Istanbul',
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
