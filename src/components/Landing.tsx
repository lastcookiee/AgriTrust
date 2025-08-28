import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../config/theme';

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

interface LandingProps {
  onNavigate: (view: 'landing' | 'farmer' | 'consumer') => void;
  onShowAuth?: (authType: 'login' | 'register') => void;
  user?: User | null;
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export default function Landing({ onNavigate, onShowAuth, user, isAuthenticated, onLogout }: LandingProps) {
  const { width, height } = useWindowDimensions();
  
  const styles = createStyles(width);
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.logo}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoText}>A</Text>
              </View>
              <Text style={styles.logoTitle}>AgriTrust</Text>
            </View>
            <View style={styles.nav}>
              <TouchableOpacity 
                onPress={() => onNavigate('farmer')}
                style={styles.navButton}
              >
                <Text style={styles.navButtonText}>Farmer Portal</Text>
              </TouchableOpacity>
              {isAuthenticated ? (
                <View style={styles.authSection}>
                  <Text style={styles.welcomeText}>Welcome, {user?.name}</Text>
                  <TouchableOpacity 
                    onPress={() => onNavigate(user?.role === 'farmer' ? 'farmer' : 'consumer')}
                    style={[styles.button, styles.primaryButton]}
                  >
                    <Text style={styles.primaryButtonText}>Dashboard</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={onLogout}
                    style={[styles.button, styles.secondaryButton]}
                  >
                    <Text style={styles.secondaryButtonText}>Logout</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.authSection}>
                  <TouchableOpacity 
                    onPress={() => onShowAuth?.('login')}
                    style={[styles.button, styles.primaryButton]}
                  >
                    <Text style={styles.primaryButtonText}>Login</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => onShowAuth?.('register')}
                    style={[styles.button, styles.secondaryButton]}
                  >
                    <Text style={styles.secondaryButtonText}>Register</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Hero Section */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={styles.heroSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Smart Agriculture Meets Blockchain Transparency
            </Text>
            <Text style={styles.heroSubtitle}>
              AgriTrust is a decentralized platform that revolutionizes farming through IoT sensors, 
              AI-powered insights, and blockchain-verified supply chain transparency from farm to table.
            </Text>
            <View style={styles.heroButtons}>
              {isAuthenticated ? (
                <>
                  <TouchableOpacity 
                    onPress={() => onNavigate(user?.role === 'farmer' ? 'farmer' : 'consumer')}
                    style={[styles.heroButton, styles.heroPrimaryButton]}
                  >
                    <Text style={styles.heroPrimaryButtonText}>Go to Dashboard</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => onNavigate('consumer')}
                    style={[styles.heroButton, styles.heroSecondaryButton]}
                  >
                    <Text style={styles.heroSecondaryButtonText}>Verify Products</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity 
                    onPress={() => onShowAuth?.('register')}
                    style={[styles.heroButton, styles.heroPrimaryButton]}
                  >
                    <Text style={styles.heroPrimaryButtonText}>Get Started - Register</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => onNavigate('consumer')}
                    style={[styles.heroButton, styles.heroSecondaryButton]}
                  >
                    <Text style={styles.heroSecondaryButtonText}>Verify Products</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </LinearGradient>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Platform Features</Text>
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: theme.colors.primaryLight }]}>
                <Text style={styles.featureEmoji}>🌱</Text>
              </View>
              <Text style={styles.featureTitle}>Smart IoT Monitoring</Text>
              <Text style={styles.featureDescription}>
                Real-time monitoring of soil moisture, temperature, humidity, and crop health 
                through advanced IoT sensors and AI-powered disease detection.
              </Text>
            </View>
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: theme.colors.secondaryLight }]}>
                <Text style={styles.featureEmoji}>🔗</Text>
              </View>
              <Text style={styles.featureTitle}>Blockchain Traceability</Text>
              <Text style={styles.featureDescription}>
                Immutable blockchain records track every step from planting to harvesting, 
                ensuring transparent and tamper-proof supply chain documentation.
              </Text>
            </View>
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: '#E1BEE7' }]}>
                <Text style={styles.featureEmoji}>📱</Text>
              </View>
              <Text style={styles.featureTitle}>Consumer Verification</Text>
              <Text style={styles.featureDescription}>
                QR code scanning allows consumers to verify product authenticity, 
                view farming practices, and ensure food safety standards.
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: theme.colors.primary }]}>50%</Text>
              <Text style={styles.statLabel}>Reduced Farming Costs</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: theme.colors.secondary }]}>30%</Text>
              <Text style={styles.statLabel}>Increased Crop Yield</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#9C27B0' }]}>100%</Text>
              <Text style={styles.statLabel}>Supply Chain Transparency</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#FF9800' }]}>24/7</Text>
              <Text style={styles.statLabel}>Real-time Monitoring</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (width: number) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  navButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  navButtonText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  authSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  welcomeText: {
    color: '#374151',
    fontWeight: '600',
    marginRight: 8,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  secondaryButtonText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  heroSection: {
    paddingVertical: 80,
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 40,
  },
  heroSubtitle: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.9,
    lineHeight: 26,
    maxWidth: width - 40,
  },
  heroButtons: {
    flexDirection: 'column',
    gap: 16,
    width: '100%',
    maxWidth: 320,
  },
  heroButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
  },
  heroPrimaryButton: {
    backgroundColor: 'white',
  },
  heroPrimaryButtonText: {
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 18,
  },
  heroSecondaryButton: {
    borderWidth: 2,
    borderColor: 'white',
  },
  heroSecondaryButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
  },
  featuresSection: {
    paddingVertical: 80,
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 48,
  },
  featuresGrid: {
    gap: 32,
  },
  featureCard: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureEmoji: {
    fontSize: 32,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1F2937',
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  statsSection: {
    paddingVertical: 64,
    paddingHorizontal: 20,
    backgroundColor: '#F9FAFB',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 32,
  },
  statCard: {
    alignItems: 'center',
    width: (width - 40) / 2 - 16,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});
