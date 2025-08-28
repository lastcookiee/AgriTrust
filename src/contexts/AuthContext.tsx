import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../config/api';

interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'farmer';
  farmerProfile?: {
    id: number;
    farm_name: string;
    farm_location: string;
    farm_size?: number;
    farm_size_unit?: string;
    crops_grown?: string[];
    organic_certified?: boolean;
    phone_number?: string;
    address?: string;
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, name: string, password: string, otp: string, userType?: 'consumer' | 'farmer', farmData?: any) => Promise<void>;
  registerFarmer: (farmData: any) => Promise<void>;
  requestOtp: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for stored user data on app startup
  useEffect(() => {
    const checkStoredAuth = async () => {
      try {
        // Check if we're in a React Native environment (not web)
        if (typeof window === 'undefined' || (window as any).ReactNativeWebView) {
          const storedUser = await AsyncStorage.getItem('userData');
          const storedToken = await AsyncStorage.getItem('accessToken');
          
          if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
          }
        }
      } catch (error) {
        console.error('Error checking stored auth:', error);
      } finally {
        setLoading(false);
      }
    };

    checkStoredAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      console.log('Attempting login for:', email);
      
      const response = await fetch(API_ENDPOINTS.auth.login, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Login error:', error);
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();
      console.log('Login successful:', data);
      
      setUser(data.user);
      
      // Save to AsyncStorage (skip on web)
      if (typeof window === 'undefined') {
        await AsyncStorage.setItem('userData', JSON.stringify(data.user));
        await AsyncStorage.setItem('accessToken', data.accessToken);
        if (data.refreshToken) {
          await AsyncStorage.setItem('refreshToken', data.refreshToken);
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, name: string, password: string, otp: string, userType?: 'consumer' | 'farmer', farmData?: any) => {
    setLoading(true);
    try {
      console.log('Register attempt:', { email, name, userType, otp, farmData });
      
      let userData: any;

      if (userType === 'farmer' && farmData) {
        console.log('Registering as farmer...');
        // Register as farmer
        const farmerRegistrationData = {
          email,
          name,
          password,
          otp,
          farmName: farmData.farmName,
          farmLocation: farmData.farmLocation,
          farmSize: farmData.farmSize ? parseFloat(farmData.farmSize) : undefined,
          farmSizeUnit: farmData.farmSizeUnit || 'acres',
          cropsGrown: farmData.cropTypes ? farmData.cropTypes.split(',').map((crop: string) => crop.trim()) : [],
          organicCertified: farmData.organicCertified || false,
          phoneNumber: '',
          address: '',
        };

        console.log('Farmer registration data:', farmerRegistrationData);

        const response = await fetch(API_ENDPOINTS.auth.registerFarmer, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(farmerRegistrationData),
        });

        console.log('Farmer registration response status:', response.status);

        if (!response.ok) {
          const error = await response.json();
          console.error('Farmer registration error:', error);
          throw new Error(error.error || 'Farmer registration failed');
        }

        userData = await response.json();
        console.log('Farmer registration successful:', userData);
      } else {
        console.log('Registering as consumer...');
        // Register as regular user
        const consumerRegistrationData = { email, name, password, otp };
        console.log('Consumer registration data:', consumerRegistrationData);

        const response = await fetch(API_ENDPOINTS.auth.register, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(consumerRegistrationData),
        });

        console.log('Consumer registration response status:', response.status);

        if (!response.ok) {
          const error = await response.json();
          console.error('Registration error:', error);
          throw new Error(error.error || 'Registration failed');
        }

        userData = await response.json();
        console.log('Registration successful:', userData);
      }
      
      console.log('About to set user with data:', userData);
      // Set user data - handle both userData.user and userData directly
      const finalUserData = userData.user || userData;
      console.log('Final user data to set:', finalUserData);
      setUser(finalUserData);
      console.log('User set successfully. Current user should be:', finalUserData);
      
      // Save to AsyncStorage (skip on web)
      if (typeof window === 'undefined') {
        await AsyncStorage.setItem('userData', JSON.stringify(finalUserData));
        await AsyncStorage.setItem('accessToken', 'registration-token');
      }
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const requestOtp = async (email: string) => {
    try {
      console.log('Requesting OTP for:', email);
      
      const response = await fetch(API_ENDPOINTS.auth.otp, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('OTP request error:', error);
        throw new Error(error.error || 'Failed to send OTP');
      }

      const data = await response.json();
      console.log('OTP sent successfully:', data.message);
    } catch (error) {
      console.error('OTP request error:', error);
      throw error;
    }
  };

  const registerFarmer = async (farmData: any) => {
    setLoading(true);
    try {
      console.log('Registering farmer with data:', farmData);
      
      const farmerRegistrationData = {
        email: farmData.email,
        name: farmData.name,
        password: farmData.password,
        otp: farmData.otp,
        farmName: farmData.farmName,
        farmLocation: farmData.farmLocation,
        farmSize: farmData.farmSize,
        farmSizeUnit: farmData.farmSizeUnit || 'acres',
        cropsGrown: farmData.cropsGrown || [],
        organicCertified: farmData.organicCertified || false,
        phoneNumber: farmData.phoneNumber || '',
        address: farmData.address || '',
      };

      const response = await fetch(API_ENDPOINTS.auth.registerFarmer, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(farmerRegistrationData),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Farmer registration error:', error);
        throw new Error(error.error || 'Farmer registration failed');
      }

      const userData = await response.json();
      console.log('Farmer registration successful:', userData);
      
      const finalUserData = userData.user || userData;
      setUser(finalUserData);
      
      // Save to AsyncStorage (skip on web)
      if (typeof window === 'undefined') {
        await AsyncStorage.setItem('userData', JSON.stringify(finalUserData));
        await AsyncStorage.setItem('accessToken', userData.accessToken || 'registration-token');
      }
    } catch (error) {
      console.error('Farmer registration error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setUser(null);
    
    // Clear AsyncStorage (skip on web)
    if (typeof window === 'undefined') {
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('accessToken');
    }
  };

  const value = {
    user,
    login,
    register,
    registerFarmer,
    requestOtp,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
