import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface ToggleIconPair {
  outline: IoniconName;
  filled: IoniconName;
}

// Shared color palette, icon pairs, spacing, typography, and default map coordinates.
export const COLORS = {
  primary: '#305CDE',       // Primary royal blue for selected/focused icons, active tab, headers, and main buttons
  primaryDark: '#2447B2',   // Darker shade of #305CDE for pressed states
  primaryLight: '#EBF0FC',  // Soft blue background tint for active chips and highlights
  onPrimary: '#FFFFFF',     // White text/icons on top of a #305CDE primary background
  inactive: '#64748B',      // Neutral gray for unselected/inactive icons and tab labels
  verified: '#16A34A',      // Green for Verified toilets (>= 3 confirmations & >= 2 ratings)
  verifiedBg: '#DCFCE7',
  successBg: '#DCFCE7',     // Light green background for Free/Paid box
  successText: '#166534',   // Dark green icon and text for Free/Paid box
  unverified: '#D97706',    // Amber/orange for Unverified toilets
  unverifiedBg: '#FEF3C7',
  danger: '#DC2626',        // Red for validation errors and warnings
  dangerBg: '#FEE2E2',
  background: '#F8FAFC',    // Light gray-blue screen background
  surface: '#FFFFFF',       // White card and input background
  text: '#0F172A',          // Dark slate primary text for high readability
  textSecondary: '#475569', // Muted slate for subtitles and labels
  textMuted: '#94A3B8',     // Light slate for placeholders
  border: '#E2E8F0',        // Subtle card and input border
  star: '#F59E0B',          // Gold star color for ratings
  overlayBackdrop: 'rgba(15, 23, 42, 0.45)',
};

// Centralized outline (unselected) and filled (selected/focused) Ionicons names.
export const ICONS: Record<string, ToggleIconPair> = {
  map: {
    outline: 'map-outline',
    filled: 'map',
  },
  list: {
    outline: 'list-outline',
    filled: 'list',
  },
  add: {
    outline: 'add-circle-outline',
    filled: 'add-circle',
  },
  profile: {
    outline: 'person-outline',
    filled: 'person',
  },
  info: {
    outline: 'information-circle-outline',
    filled: 'information-circle',
  },
  star: {
    outline: 'star-outline',
    filled: 'star',
  },
  starHalf: {
    outline: 'star-half-outline',
    filled: 'star-half',
  },
  confirm: {
    outline: 'checkmark-circle-outline',
    filled: 'checkmark-circle',
  },
  checkbox: {
    outline: 'square-outline',
    filled: 'checkbox',
  },
  free: {
    outline: 'pricetag-outline',
    filled: 'pricetag',
  },
  accessible: {
    outline: 'accessibility-outline',
    filled: 'accessibility',
  },
  openNow: {
    outline: 'time-outline',
    filled: 'time',
  },
  location: {
    outline: 'navigate-outline',
    filled: 'navigate',
  },
  myLocation: {
    outline: 'ellipse-outline',
    filled: 'ellipse',
  },
  pin: {
    outline: 'location-outline',
    filled: 'location',
  },
  close: {
    outline: 'close-circle-outline',
    filled: 'close-circle',
  },
  warning: {
    outline: 'alert-circle-outline',
    filled: 'alert-circle',
  },
  edit: {
    outline: 'create-outline',
    filled: 'create',
  },
  camera: {
    outline: 'camera-outline',
    filled: 'camera',
  },
  image: {
    outline: 'image-outline',
    filled: 'image',
  },
  back: {
    outline: 'arrow-back-outline',
    filled: 'arrow-back',
  },
  refresh: {
    outline: 'refresh-outline',
    filled: 'refresh',
  },
  walk: {
    outline: 'walk-outline',
    filled: 'walk',
  },
  cash: {
    outline: 'cash-outline',
    filled: 'cash',
  },
  search: {
    outline: 'search-outline',
    filled: 'search',
  },
  chevronDown: {
    outline: 'chevron-down-outline',
    filled: 'chevron-down',
  },
  chevronRight: {
    outline: 'chevron-forward-outline',
    filled: 'chevron-forward',
  },
  expand: {
    outline: 'expand-outline',
    filled: 'expand',
  },
};

export const WHEELCHAIR_ICON = 'wheelchair' as const;

// Helper to pick the filled icon when selected/focused and outline when not.
export function getIconName(pair: ToggleIconPair, isSelected: boolean): IoniconName {
  return isSelected ? pair.filled : pair.outline;
}

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  filterChipPaddingH: 10,
  filterChipPaddingV: 5,
  filterChipGap: 6,
};

export const FONT_SIZES = {
  xs: 12,
  filterChip: 12,
  sm: 14,
  detail: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 26,
};

export const FONT_WEIGHTS = {
  medium: '500' as const,
  detail: '600' as const,
  bold: '700' as const,
};

export const SIZES = {
  mapCircleButton: 32,
  mapButtonIcon: 18,
  headerCircleButton: 40,
  heroHeight: 280,
  miniMapSize: 80,
  bottomPillHeight: 50,
  cardTrustIcon: 20,
  detailIcon: 16,
  smallIcon: 15,
  filterChipIcon: 14,
  filterChipHeight: 32,
  compactIcon: 13,
  searchBarHeight: 40,
  wheelItemHeight: 44,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

// Default map region centered on central Istanbul (spanning European & Asian sides)
export const ISTANBUL_INITIAL_REGION = {
  latitude: 41.015137,
  longitude: 28.97953,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};
