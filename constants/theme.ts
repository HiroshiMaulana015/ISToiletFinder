import { ComponentProps } from 'react';
import { TextStyle, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface ToggleIconPair {
  outline: IoniconName;
  filled: IoniconName;
}

// Shared color palette, icon pairs, spacing, typography, and default map coordinates.
export const COLORS = {
  primary: '#18181B',       // Sleek dark charcoal for primary buttons, active chips, and headers
  primaryDark: '#09090B',   // Deeper charcoal for pressed states
  primaryLight: '#F4F4F5',  // Soft light-gray tint for active highlights
  onPrimary: '#FFFFFF',     // White text/icons on top of dark charcoal primary background
  inactive: '#71717A',      // Neutral gray for unselected/inactive icons and tab labels
  verified: '#16A34A',      // Green for Verified toilets & open pins
  verifiedBg: '#DCFCE7',
  successBg: '#DCFCE7',     // Light green background for Free/Paid box
  successText: '#166534',   // Dark green icon and text for Free/Paid box
  unverified: '#D97706',    // Amber/orange for Unverified toilets
  unverifiedBg: '#FEF3C7',
  danger: '#DC2626',        // Red for closed pins, validation errors, and warnings
  dangerDark: '#B91C1C',    // Deeper red for pressed End Navigation button
  dangerBg: '#FEE2E2',
  background: '#F4F5F7',    // Soft light-gray canvas and card background
  surface: '#FFFFFF',       // Crisp white surface background
  cardPressed: '#E4E4E7',   // Darker gray surface for a pressed/selected card
  text: '#18181B',          // Dark charcoal primary text for high readability
  textSecondary: '#52525B', // Muted gray for subtitles and labels
  textMuted: '#A1A1AA',     // Light gray for placeholders
  border: '#E4E4E7',        // Subtle card and input border
  borderStrong: '#A1A1AA',  // Stronger border for selected cards
  star: '#F59E0B',          // Gold star color for ratings
  overlayBackdrop: 'rgba(9, 9, 11, 0.48)',
  radiusStroke: 'rgba(37, 99, 235, 0.85)',  // Crisp vibrant blue border for 500m GPS radius
  radiusFill: 'rgba(59, 130, 246, 0.18)',   // Bright translucent sky-blue fill for 500m GPS radius
  routeLine: '#2563EB',                     // Active walking route polyline color
  routeLineCasing: 'rgba(255, 255, 255, 0.92)', // Crisp outer casing for walking route polyline
  routeLineWalked: 'rgba(113, 113, 122, 0.45)', // Muted trail for already-walked segments
  pinInnerDot: 'rgba(0, 0, 0, 0.28)',
  iosTintedBg: 'rgba(24, 24, 27, 0.08)',      // Apple UIButton Tinted resting fill
  iosTintedPressed: 'rgba(24, 24, 27, 0.15)', // Apple UIButton Tinted pressed fill
  iosSecondaryFill: '#EFEFF2',                 // Apple UIButton Gray / UISegmentedControl / input fill
  iosSecondaryFillPressed: '#E2E2E7',          // Apple UIButton Gray pressed fill
  buttonSecondaryDark: '#3F3F46',              // Dark grey secondary button on selected toilet card
  buttonSecondaryDarkPressed: '#27272A',       // Pressed dark grey secondary button
  iosGrabber: '#D4D4D8',                       // Apple sheet top grabber handle color
  iosShadow: '#09090B',                        // Ambient shadow color for floating iOS surfaces
  darkSurface: '#18181B',                      // Floating dark pill tab bar background
  darkSurfaceElevated: 'rgba(24, 24, 27, 0.86)', // Floating translucent dark map buttons & status pill
  darkSurfacePressed: '#27272A',               // Pressed state on dark floating chrome
  tabPillActiveBg: '#2E2E33',                  // Active circular highlight inside floating pill tab bar
  darkTabInactive: '#8E8E93',                  // Inactive icon tint inside floating pill tab bar
  darkBorder: 'rgba(255, 255, 255, 0.16)',     // Subtle border on dark floating chrome
  nearMeSurface: '#2563EB',                    // Floating blue pill background for Near Me button
  nearMeSurfacePressed: '#1D4ED8',             // Darker blue when pressed in idle state
  nearMeSurfaceActive: '#1E40AF',              // Deep blue when Within 500 m mode is active
  nearMeSurfaceActivePressed: '#1E3A8A',       // Deepest navy blue when pressed while active
  nearMeBorder: 'rgba(255, 255, 255, 0.24)',   // Subtle light border in idle state
  nearMeBorderActive: 'rgba(255, 255, 255, 0.5)', // Brighter border rim when active
  nearMeIconInactive: 'rgba(255, 255, 255, 0.88)', // Resting icon tint
  glassSurface: 'rgba(14, 16, 22, 0.44)',              // Darker smoked crystal glass tint for map overlay buttons
  glassSurfacePressed: 'rgba(14, 16, 22, 0.60)',       // Deeper smoked refraction when pressed
  glassBorder: 'rgba(255, 255, 255, 0.40)',            // Crisp luminous white glass bevel
  glassBorderPressed: 'rgba(255, 255, 255, 0.62)',     // Brighter glass bevel when pressed
  glassText: '#FFFFFF',                                // Crisp white icon & label tint on glass
  glassTextShadow: 'rgba(0, 0, 0, 0.38)',              // Subtle shadow keeping white icons/text legible over light maps
  glassActiveSurface: 'rgba(255, 255, 255, 0.68)',     // Translucent frosted white glass fill when active
  glassActiveSurfacePressed: 'rgba(255, 255, 255, 0.82)', // Pressed frosted white glass fill
  glassActiveBorder: 'rgba(255, 255, 255, 0.92)',      // Bright white bevel for active glass chip
  transparent: 'transparent',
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
    outline: 'locate-outline',
    filled: 'locate',
  },
  pin: {
    outline: 'location-outline',
    filled: 'location',
  },
  close: {
    outline: 'close-circle-outline',
    filled: 'close-circle',
  },
  closePlain: {
    outline: 'close-outline',
    filled: 'close',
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
  arrowForward: {
    outline: 'arrow-forward-outline',
    filled: 'arrow-forward',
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
  addPlain: {
    outline: 'add-outline',
    filled: 'add',
  },
  compass: {
    outline: 'compass-outline',
    filled: 'compass',
  },
  arrowUp: {
    outline: 'arrow-up-outline',
    filled: 'arrow-up',
  },
  turnLeft: {
    outline: 'return-up-back-outline',
    filled: 'return-up-back',
  },
  turnRight: {
    outline: 'return-up-forward-outline',
    filled: 'return-up-forward',
  },
  uTurn: {
    outline: 'return-down-back-outline',
    filled: 'return-down-back',
  },
  roundabout: {
    outline: 'sync-outline',
    filled: 'sync',
  },
  flag: {
    outline: 'flag-outline',
    filled: 'flag',
  },
  externalOpen: {
    outline: 'open-outline',
    filled: 'open',
  },
  book: {
    outline: 'book-outline',
    filled: 'book',
  },
  wifiOff: {
    outline: 'cloud-offline-outline',
    filled: 'cloud-offline',
  },
  globe: {
    outline: 'globe-outline',
    filled: 'globe',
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

export const FONTS = {
  display: 'Unbounded',       // Brand headers, screen/card titles, section headings, key display numbers
  body: 'DMSans',             // Body copy, addresses, labels, inputs, chips, buttons, metadata
  bodyItalic: 'DMSansItalic', // Italic body notes / empty states
} as const;

export const FONT_FAMILY = FONTS.display;

export const FONT_SIZES = {
  tabLabel: 11,
  xs: 12,
  filterChip: 13,
  sm: 14,
  detail: 14,
  md: 15,
  cardTitle: 15.5,
  headerTitle: 16,
  lg: 17,
  xl: 20,
  xxl: 22,
  heroTitle: 24,
  landingTitle: 54,
  landingTitleLineHeight: 62,
};

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  detail: '600' as const,
  bold: '700' as const,
};

export const SIZES = {
  mapCircleButton: 32,
  mapButtonIcon: 18,
  markerIdle: 32,
  markerSelected: 42,
  markerIdleIcon: 18,
  markerSelectedIcon: 24,
  markerIdlePin: 28,
  markerSelectedPin: 38,
  markerIdleCanvas: 36,
  markerSelectedCanvas: 46,
  teardropIdle: 24,
  teardropSelected: 34,
  teardropIdleDot: 8,
  teardropSelectedDot: 12,
  teardropIdleCanvas: 38,
  teardropSelectedCanvas: 54,
  nearbyMapHeight: 190,
  headerCircleButton: 40,
  heroHeight: 280,
  miniMapSize: 80,
  bottomPillHeight: 50,
  cardTrustIcon: 20,
  detailIcon: 16,
  smallIcon: 15,
  filterChipIcon: 14,
  filterChipHeight: 36,
  compactIcon: 13,
  searchBarHeight: 44,
  wheelItemHeight: 44,
  appleButtonSm: 34,
  appleButtonMd: 44,
  appleButtonLg: 50,
  segmentedControlHeight: 38,
  segmentedTrackPadding: 3,
  cardCloseCircle: 28,
  sheetGrabberWidth: 36,
  sheetGrabberHeight: 5,
  floatingTabBarHeight: 60,
  floatingTabItemSize: 44,
  floatingTabIconSize: 22,
  floatingTabBarClearance: 100,
};

export const CORNER_CURVE = 'continuous' as const;

export const USER_LOCATION_RADIUS_METERS = 500;

export const DEFAULT_TAB_BAR_STYLE = {
  backgroundColor: COLORS.surface,
  borderTopColor: COLORS.border,
  height: 62,
  paddingBottom: 8,
  paddingTop: 6,
} as const;

export const RADIUS = {
  xs: 8,        // Segmented control active thumb & compact inline badges
  sm: 10,       // Segmented control track, wheel highlight bar, compact map button
  md: 12,       // Standard 44pt Apple buttons, inputs, and selection tiles
  buttonLg: 14, // Large 50pt Apple prominent bottom-bar buttons
  lg: 16,       // Nested cards, mini-maps, photo previews, and floating banners
  card: 20,     // Primary grouped & floating cards (concentric with 12-14pt inner controls)
  sheet: 28,    // iOS bottom sheets & overlapping hero content sheet
  heroMap: 36,  // Large continuous squircle bottom corners for the top Map container
  full: 999,    // Capsule pills & circular icon buttons
};

export const APPLE_SHADOWS = {
  card: {
    shadowColor: COLORS.iosShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: COLORS.iosShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  segmentThumb: {
    shadowColor: COLORS.iosShadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.14,
    shadowRadius: 3,
    elevation: 2,
  },
} as const;

export const GLASS_CHROME: {
  surface: ViewStyle;
  surfacePressed: ViewStyle;
  surfaceActive: ViewStyle;
  surfaceActivePressed: ViewStyle;
  contentShadow: TextStyle;
} = {
  surface: {
    backgroundColor: COLORS.glassSurface,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    backgroundImage:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.24) 0%, rgba(12, 14, 20, 0.18) 42%, rgba(8, 10, 16, 0.30) 72%, rgba(255, 255, 255, 0.18) 100%)',
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 6,
        blurRadius: 14,
        spreadDistance: 0,
        color: 'rgba(0, 0, 0, 0.28)',
      },
      {
        offsetX: 0,
        offsetY: 1.5,
        blurRadius: 1,
        spreadDistance: 0,
        color: 'rgba(255, 255, 255, 0.62)',
        inset: true,
      },
      {
        offsetX: 0,
        offsetY: -1,
        blurRadius: 1.5,
        spreadDistance: 0,
        color: 'rgba(255, 255, 255, 0.24)',
        inset: true,
      },
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 10,
        spreadDistance: 1,
        color: 'rgba(255, 255, 255, 0.10)',
        inset: true,
      },
    ],
  },
  surfacePressed: {
    backgroundColor: COLORS.glassSurfacePressed,
    borderColor: COLORS.glassBorderPressed,
    backgroundImage:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.32) 0%, rgba(12, 14, 20, 0.24) 45%, rgba(8, 10, 16, 0.38) 74%, rgba(255, 255, 255, 0.24) 100%)',
  },
  surfaceActive: {
    backgroundColor: COLORS.glassActiveSurface,
    borderWidth: 1,
    borderColor: COLORS.glassActiveBorder,
    backgroundImage:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.48) 52%, rgba(255, 255, 255, 0.80) 100%)',
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 6,
        blurRadius: 14,
        spreadDistance: 0,
        color: 'rgba(0, 0, 0, 0.20)',
      },
      {
        offsetX: 0,
        offsetY: 1.5,
        blurRadius: 1,
        spreadDistance: 0,
        color: 'rgba(255, 255, 255, 0.95)',
        inset: true,
      },
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 8,
        spreadDistance: 1,
        color: 'rgba(255, 255, 255, 0.45)',
        inset: true,
      },
    ],
  },
  surfaceActivePressed: {
    backgroundColor: COLORS.glassActiveSurfacePressed,
    borderColor: COLORS.glassActiveBorder,
  },
  contentShadow: {
    textShadowColor: COLORS.glassTextShadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
};

// Default map region centered on central Istanbul (spanning European & Asian sides)
export const ISTANBUL_INITIAL_REGION = {
  latitude: 41.015137,
  longitude: 28.97953,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};
