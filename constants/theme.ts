// Shared color palette, spacing, typography, and default map coordinates for Tuvalet Bul.

export const COLORS = {
  primary: '#0284C7',       // Bosphorus blue (main buttons, active tab, links)
  primaryDark: '#0369A1',   // Darker shade for pressed states
  primaryLight: '#E0F2FE',  // Soft blue background for badges and highlights
  verified: '#16A34A',      // Green for Verified toilets (>= 3 confirmations & >= 2 ratings)
  verifiedBg: '#DCFCE7',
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
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 26,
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
