import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  APPLE_SHADOWS,
  COLORS,
  ICONS,
  RADIUS,
  SIZES,
  SPACING,
  ToggleIconPair,
  getIconName,
} from '../constants/theme';

type FloatingTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

const ROUTE_ICON_MAP: Record<string, ToggleIconPair> = {
  map: ICONS.map,
  list: ICONS.list,
  profile: ICONS.profile,
};

export function FloatingTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: FloatingTabBarProps) {
  const focusedRoute = state.routes[state.index];
  const focusedOptions = focusedRoute
    ? descriptors[focusedRoute.key]?.options
    : undefined;
  const flatTabStyle = StyleSheet.flatten(focusedOptions?.tabBarStyle);

  if (flatTabStyle && flatTabStyle.display === 'none') {
    return null;
  }

  return (
    <View
      style={[
        styles.wrapper,
        { bottom: Math.max(insets.bottom, SPACING.md) },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.pill}>
        {state.routes.map((route, index) => {
          const iconPair = ROUTE_ICON_MAP[route.name];
          if (!iconPair) {
            return null;
          }

          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={
                options.tabBarAccessibilityLabel ?? options.title ?? route.name
              }
              onPress={onPress}
              onLongPress={onLongPress}
              style={({ pressed }) => [
                styles.tabItem,
                isFocused
                  ? styles.tabItemActive
                  : pressed
                    ? styles.tabItemPressed
                    : styles.tabItemInactive,
              ]}
            >
              <Ionicons
                name={getIconName(iconPair, isFocused)}
                size={SIZES.floatingTabIconSize}
                color={isFocused ? COLORS.onPrimary : COLORS.darkTabInactive}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    height: SIZES.floatingTabBarHeight,
    paddingHorizontal: SPACING.sm,
    gap: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.darkSurface,
    borderWidth: 1,
    borderColor: COLORS.darkBorder,
    ...APPLE_SHADOWS.floating,
  },
  tabItem: {
    width: SIZES.floatingTabItemSize,
    height: SIZES.floatingTabItemSize,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabItemActive: {
    backgroundColor: COLORS.tabPillActiveBg,
  },
  tabItemPressed: {
    backgroundColor: COLORS.darkSurfacePressed,
  },
  tabItemInactive: {
    backgroundColor: COLORS.transparent,
  },
});
