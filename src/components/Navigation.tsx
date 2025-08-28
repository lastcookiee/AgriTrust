import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import DashboardScreen from '../screens/DashboardScreen';
import { theme } from '../config/theme';

function AppContent() {
  const { user, loading } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Only show loading on initial app startup, not during operations
  if (loading && !showRegister && !showForgotPassword) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <Text style={{ color: theme.colors.primary, fontSize: 24, fontWeight: 'bold' }}>
          AgriTrust Loading...
        </Text>
      </View>
    );
  }

  if (user) {
    return <DashboardScreen />;
  }

  if (showRegister) {
    return <RegisterScreen onNavigateToLogin={() => setShowRegister(false)} />;
  }

  if (showForgotPassword) {
    return <ForgotPasswordScreen onNavigateToLogin={() => setShowForgotPassword(false)} />;
  }

  return (
    <LoginScreen 
      onNavigateToRegister={() => setShowRegister(true)} 
      onNavigateToForgotPassword={() => setShowForgotPassword(true)}
    />
  );
}

export default function Navigation() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
