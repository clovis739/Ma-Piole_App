import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Base dimensions (iPhone 12/13)
const baseWidth = 390;
const baseHeight = 844;

// Scale factors
const widthScale = screenWidth / baseWidth;
const heightScale = screenHeight / baseHeight;

// Responsive scaling functions
export const scaleSize = (size: number): number => {
  const newSize = size * widthScale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const scaleHeight = (size: number): number => {
  const newSize = size * heightScale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const scaleFont = (size: number): number => {
  const newSize = size * widthScale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Device type detection
export const isTablet = (): boolean => {
  const aspectRatio = screenHeight / screenWidth;
  return aspectRatio < 1.6 || screenWidth >= 768;
};

export const isSmallScreen = (): boolean => {
  return screenWidth <= 320;
};

// Breakpoints
export const breakpoints = {
  small: 320,
  medium: 375,
  large: 414,
  tablet: 768,
  desktop: 1024,
};

// Responsive values
export const responsive = {
  // Spacing
  padding: {
    xs: scaleSize(4),
    sm: scaleSize(8),
    md: scaleSize(16),
    lg: scaleSize(24),
    xl: scaleSize(32),
  },
  
  // Font sizes
  fontSize: {
    xs: scaleFont(12),
    sm: scaleFont(14),
    base: scaleFont(16),
    lg: scaleFont(18),
    xl: scaleFont(20),
    '2xl': scaleFont(24),
    '3xl': scaleFont(30),
    '4xl': scaleFont(36),
  },
  
  // Component dimensions
  card: {
    width: isTablet() ? screenWidth * 0.45 : screenWidth * 0.85,
    height: scaleHeight(280),
    imageHeight: scaleHeight(180),
  },
  
  button: {
    height: scaleHeight(48),
    padding: scaleSize(16),
  },
  
  input: {
    height: scaleHeight(44),
    padding: scaleSize(12),
  },
};

// Dynamic styles helper
export const createResponsiveStyle = (
  styles: {
    small?: any;
    medium?: any;
    large?: any;
    tablet?: any;
    default?: any;
  }
) => {
  if (isTablet() && styles.tablet) return styles.tablet;
  if (screenWidth <= breakpoints.small && styles.small) return styles.small;
  if (screenWidth <= breakpoints.medium && styles.medium) return styles.medium;
  if (screenWidth <= breakpoints.large && styles.large) return styles.large;
  return styles.default || {};
};

// Orientation helper
export const getOrientation = (): 'portrait' | 'landscape' => {
  return screenWidth > screenHeight ? 'landscape' : 'portrait';
};

export const isLandscape = (): boolean => {
  return getOrientation() === 'landscape';
};
