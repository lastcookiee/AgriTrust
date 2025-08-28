// AgriTrust Color Theme - Clean White with Blue Accents
export const colors = {
  // Primary Colors - Blue theme for trust and reliability
  primary: '#1976D2',      // Material Blue
  primaryLight: '#42A5F5', // Light Blue
  primaryDark: '#0D47A1',  // Dark Blue
  
  // Secondary Colors - Complementary blues
  secondary: '#2196F3',    // Bright Blue
  secondaryLight: '#BBDEFB', // Very Light Blue
  secondaryDark: '#1565C0', // Medium Blue
  
  // Accent Colors
  accent: '#FF5722',       // Deep Orange for highlights
  accentLight: '#FF8A65',  // Light Orange
  
  // Status Colors
  success: '#4CAF50',     // Keep green for success
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',        // Blue for info
  
  // Neutral Colors - White Theme
  background: '#FFFFFF',     // Pure white background
  surface: '#FFFFFF',        // Pure white surface
  surfaceVariant: '#FAFAFA', // Very light gray
  
  // Text Colors
  onPrimary: '#FFFFFF',
  onSecondary: '#000000',
  onBackground: '#212121',   // Dark text on white
  onSurface: '#212121',      // Dark text on white
  onSurfaceVariant: '#757575',
  
  // Border & Divider
  border: '#E0E0E0',
  divider: '#F0F0F0',
  
  // Transparent overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  backdropLight: 'rgba(255, 255, 255, 0.95)', // More opaque white
  backdropDark: 'rgba(0, 0, 0, 0.1)',         // Very light overlay
};

// Typography
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body1: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
  },
};

// Spacing - Updated for thinner, cooler design
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,     // Reduced from 16
  lg: 16,     // Reduced from 24
  xl: 24,     // Reduced from 32
  xxl: 32,    // Reduced from 48
};

// Border Radius
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 999,
};

// Shadows
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
};

// Default theme object
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
};
