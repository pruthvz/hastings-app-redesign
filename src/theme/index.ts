import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  // Primary palette - Blue for car insurance
  primary: {
    100: '#E3F2FD',
    200: '#BBDEFB',
    300: '#90CAF9',
    400: '#64B5F6',
    500: '#2196F3', // Main primary color
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },
  // Secondary palette - Green for home insurance
  secondary: {
    100: '#E8F5E9',
    200: '#C8E6C9',
    300: '#A5D6A7',
    400: '#81C784',
    500: '#4CAF50', // Main secondary color
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },
  // Accent palette - Purple for travel insurance
  accent: {
    100: '#F3E5F5',
    200: '#E1BEE7',
    300: '#CE93D8',
    400: '#BA68C8',
    500: '#9C27B0', // Main accent color
    600: '#8E24AA',
    700: '#7B1FA2',
    800: '#6A1B9A',
    900: '#4A148C',
  },
  // Success palette
  success: {
    100: '#E8F5E9',
    200: '#C8E6C9',
    300: '#A5D6A7',
    500: '#4CAF50',
    700: '#388E3C',
  },
  // Warning palette
  warning: {
    100: '#FFF8E1',
    200: '#FFECB3',
    300: '#FFE082',
    500: '#FFC107',
    700: '#FFA000',
  },
  // Error palette
  error: {
    100: '#FFEBEE',
    200: '#FFCDD2',
    300: '#EF9A9A',
    500: '#F44336',
    700: '#D32F2F',
  },
  // Neutral palette
  neutral: {
    0: '#FFFFFF', // Pure white
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    1000: '#000000', // Pure black
  },
  // Overlay colors
  overlay: {
    light: 'rgba(255, 255, 255, 0.7)',
    medium: 'rgba(255, 255, 255, 0.5)',
    dark: 'rgba(0, 0, 0, 0.5)',
  },
  // Glass effect colors
  glass: {
    light: 'rgba(255, 255, 255, 0.8)',
    dark: 'rgba(40, 40, 40, 0.8)',
  },
};

export const FONTS = {
  heading: {
    regular: { fontFamily: 'Montserrat-Regular' },
    medium: { fontFamily: 'Montserrat-Medium' },
    bold: { fontFamily: 'Montserrat-Bold' },
  },
  body: {
    regular: { fontFamily: 'Inter-Regular' },
    medium: { fontFamily: 'Inter-Medium' },
    semibold: { fontFamily: 'Inter-SemiBold' },
  },
};

export const SIZES = {
  // Base sizing
  base: 8,
  
  // Font sizes
  h1: 28,
  h2: 24,
  h3: 20,
  h4: 18,
  h5: 16,
  body1: 16,
  body2: 14,
  body3: 12,
  small: 10,
  
  // Spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  
  // Radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 24,
  
  // Device dimensions
  width,
  height,
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.neutral[1000],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  medium: {
    shadowColor: COLORS.neutral[1000],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 5,
  },
  dark: {
    shadowColor: COLORS.neutral[1000],
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.24,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const CARD_ELEVATIONS = {
  flat: 0,
  raised: 2,
  elevated: 8,
  high: 16,
};

export const TIMING = {
  fast: 200,
  medium: 350,
  slow: 500,
};

export interface Theme {
  colors: typeof COLORS & {
    background: string;
    surface: string;
    text: string;
    subtext: string;
    cardBackground: string;
    separator: string;
    glassEffect: string;
  };
  fonts: typeof FONTS;
  sizes: typeof SIZES;
  shadows: typeof SHADOWS;
  cardElevations: typeof CARD_ELEVATIONS;
  timing: typeof TIMING;
}

export const lightTheme: Theme = {
  colors: {
    ...COLORS,
    background: COLORS.neutral[50],
    surface: COLORS.neutral[0],
    text: COLORS.neutral[900],
    subtext: COLORS.neutral[600],
    cardBackground: COLORS.neutral[0],
    separator: COLORS.neutral[200],
    glassEffect: COLORS.glass.light,
  },
  fonts: FONTS,
  sizes: SIZES,
  shadows: SHADOWS,
  cardElevations: CARD_ELEVATIONS,
  timing: TIMING,
};

export const darkTheme: Theme = {
  colors: {
    ...COLORS,
    background: COLORS.neutral[900],
    surface: COLORS.neutral[800],
    text: COLORS.neutral[50],
    subtext: COLORS.neutral[400],
    cardBackground: COLORS.neutral[800],
    separator: COLORS.neutral[700],
    glassEffect: COLORS.glass.dark,
  },
  fonts: FONTS,
  sizes: SIZES,
  shadows: SHADOWS,
  cardElevations: CARD_ELEVATIONS,
  timing: TIMING,
};