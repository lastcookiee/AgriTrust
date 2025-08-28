// API Configuration
export const API_BASE_URL = 'http://localhost:8000';

// API Endpoints
export const API_ENDPOINTS = {
  auth: {
    otp: `${API_BASE_URL}/api/auth/otp`,
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
    registerFarmer: `${API_BASE_URL}/api/auth/register-farmer`,
  },
  user: {
    me: `${API_BASE_URL}/api/me`,
  },
  health: `${API_BASE_URL}/health`,
} as const;
