// Environment Configuration for Mobile App
export interface AppConfig {
  API_BASE_URL: string;
  ENVIRONMENT: 'development' | 'production';
  DEV_OTP_BYPASS: string;
  ENABLE_DEV_FEATURES: boolean;
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
}

// Detect environment - in Expo/React Native, you can use __DEV__ or process.env
const isDevelopment = __DEV__ || process.env.NODE_ENV === 'development';

export const config: AppConfig = {
  // API Configuration
  API_BASE_URL: isDevelopment 
    ? 'http://localhost:5000'  // Local backend for development
    : 'https://agri-trust-backend.vercel.app',  // Production backend

  // Environment
  ENVIRONMENT: isDevelopment ? 'development' : 'production',

  // Development OTP bypass code
  // Development settings
  DEV_OTP_BYPASS: '', // No OTP bypass - use real OTPs from email

  // Enable development features (console logs, debugging, etc.)
  ENABLE_DEV_FEATURES: isDevelopment,

  // Logging level
  LOG_LEVEL: isDevelopment ? 'debug' : 'error',
};

// Development helper functions
export const devLog = (...args: any[]) => {
  if (config.ENABLE_DEV_FEATURES) {
    console.log('[DEV]', ...args);
  }
};

export const devWarn = (...args: any[]) => {
  if (config.ENABLE_DEV_FEATURES) {
    console.warn('[DEV WARNING]', ...args);
  }
};

export const devError = (...args: any[]) => {
  if (config.ENABLE_DEV_FEATURES) {
    console.error('[DEV ERROR]', ...args);
  }
};

// Environment info for debugging
export const getEnvironmentInfo = () => ({
  environment: config.ENVIRONMENT,
  apiUrl: config.API_BASE_URL,
  devFeaturesEnabled: config.ENABLE_DEV_FEATURES,
  platform: 'mobile',
  timestamp: new Date().toISOString(),
});

export default config;
