import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import Landing from './src/components/Landing';
import Login from './src/components/auth/Login';
import Register from './src/components/auth/Register';
import Dashboard from './src/components/Dashboard';
import ConsumerPortal from './src/components/ConsumerPortal';
import { ActivityIndicator, View, Text, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from './src/config/theme';

function AppContent() {
  const [currentView, setCurrentView] = useState<'landing' | 'farmer' | 'consumer'>('landing');
  const [showAuth, setShowAuth] = useState<'login' | 'register' | null>(null);
  const { user, logout, isAuthenticated, loading } = useAuth();

  console.log('App state:', { user, isAuthenticated, loading, currentView });

  // Handle automatic navigation after successful authentication
  useEffect(() => {
    if (isAuthenticated && user && !showAuth) {
      console.log('User authenticated, navigating based on role:', user.role);
      if (user.role === 'farmer') {
        console.log('Setting view to farmer');
        setCurrentView('farmer');
      } else if (user.role === 'user') {
        console.log('Setting view to consumer');
        setCurrentView('consumer');
      }
    }
  }, [isAuthenticated, user, showAuth]);

  const handleShowAuth = (authType: 'login' | 'register') => {
    // Prevent showing auth modals if user is already authenticated
    if (isAuthenticated) {
      console.log('User already authenticated');
      return;
    }
    setShowAuth(authType);
  };

  const handleNavigate = (view: 'landing' | 'farmer' | 'consumer') => {
    console.log('Navigate to:', view, 'Auth status:', isAuthenticated, 'User role:', user?.role);
    
    if (view !== 'landing' && !isAuthenticated) {
      console.log('Need to login first');
      handleShowAuth('login');
      return;
    }

    if (view === 'farmer' && user?.role !== 'farmer') {
      console.log('Need farmer account');
      handleShowAuth('register');
      return;
    }

    setCurrentView(view);
  };

  const handleAuthSuccess = () => {
    setShowAuth(null);
    // Navigation will be handled by useEffect when user state changes
  };

  const handleLogout = () => {
    logout();
    setCurrentView('landing');
    setShowAuth(null);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <LinearGradient
          colors={[theme.colors.primaryLight, theme.colors.primary]}
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size="large" color={theme.colors.onPrimary} />
          <Text style={{ color: theme.colors.onPrimary, marginTop: 16, fontSize: 16 }}>
            Loading AgriTrust...
          </Text>
        </LinearGradient>
      </View>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'farmer':
        if (!isAuthenticated || user?.role !== 'farmer') {
          return (
            <Landing 
              onNavigate={handleNavigate} 
              onShowAuth={handleShowAuth}
              user={user}
              isAuthenticated={isAuthenticated}
              onLogout={handleLogout}
            />
          );
        }
        return <Dashboard onNavigate={setCurrentView} user={user} onLogout={handleLogout} />;
      case 'consumer':
        return <ConsumerPortal onNavigate={setCurrentView} user={user} onLogout={handleLogout} />;
      default:
        return (
          <Landing 
            onNavigate={handleNavigate} 
            onShowAuth={handleShowAuth}
            user={user}
            isAuthenticated={isAuthenticated}
            onLogout={handleLogout}
          />
        );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.primary }}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      <View style={{ flex: 1 }}>
        {renderCurrentView()}
        
        {showAuth === 'login' && !isAuthenticated && (
          <Login
            onSwitchToRegister={() => handleShowAuth('register')}
            onClose={() => setShowAuth(null)}
            onSuccess={handleAuthSuccess}
          />
        )}
        
        {showAuth === 'register' && !isAuthenticated && (
          <Register
            onSwitchToLogin={() => handleShowAuth('login')}
            onClose={() => setShowAuth(null)}
            onSuccess={handleAuthSuccess}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
