// User and Authentication Types
export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'farmer';
  farmerProfile?: FarmerProfile;
}

export interface FarmerProfile {
  id: number;
  farm_name: string;
  farm_location: string;
  farm_size?: number;
  farm_size_unit?: string;
  crops_grown?: string[];
  organic_certified?: boolean;
  phone_number?: string;
  address?: string;
}

export interface FarmerRegistrationData {
  email: string;
  name: string;
  password: string;
  otp: string;
  farmName: string;
  farmLocation: string;
  farmSize?: number;
  farmSizeUnit?: string;
  cropsGrown?: string[];
  organicCertified?: boolean;
  phoneNumber?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  Profile: undefined;
  Scanner: undefined;
  ProductDetails: { productId: string };
  FarmDashboard: undefined;
};
