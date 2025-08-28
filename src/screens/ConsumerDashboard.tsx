import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { theme } from '../config/theme';

const { width } = Dimensions.get('window');

export default function ConsumerDashboard() {
  const { user, logout } = useAuth();

  const quickActions = [
    {
      id: 'scan',
      title: 'Scan Product',
      subtitle: 'Verify authenticity',
      icon: 'scan-outline',
      color: theme.colors.primary,
      gradient: [theme.colors.primary, theme.colors.primaryDark] as const,
    },
    {
      id: 'search',
      title: 'Search Products',
      subtitle: 'Find trusted items',
      icon: 'search-outline',
      color: theme.colors.secondary,
      gradient: [theme.colors.secondary, theme.colors.secondaryDark] as const,
    },
    {
      id: 'favorites',
      title: 'Favorites',
      subtitle: 'Saved products',
      icon: 'heart-outline',
      color: '#FF6B6B',
      gradient: ['#FF6B6B', '#FF5252'] as const,
    },
    {
      id: 'history',
      title: 'History',
      subtitle: 'Previous scans',
      icon: 'time-outline',
      color: '#4ECDC4',
      gradient: ['#4ECDC4', '#26A69A'] as const,
    },
  ];

  const recentScans = [
    {
      id: '1',
      productName: 'Organic Tomatoes',
      farmName: 'Green Valley Farm',
      verifiedDate: '2 hours ago',
      status: 'verified',
    },
    {
      id: '2',
      productName: 'Fresh Spinach',
      farmName: 'Sunny Acres',
      verifiedDate: '1 day ago',
      status: 'verified',
    },
    {
      id: '3',
      productName: 'Wheat Flour',
      farmName: 'Golden Fields',
      verifiedDate: '3 days ago',
      status: 'verified',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark]}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.userName}>{user?.name || 'Consumer'}</Text>
                <Text style={styles.userRole}>Trusted Consumer</Text>
              </View>
            </View>
            <TouchableOpacity onPress={logout} style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={24} color={theme.colors.onPrimary} />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity key={action.id} style={styles.actionCard} activeOpacity={0.8}>
                <LinearGradient
                  colors={action.gradient}
                  style={styles.actionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Ionicons name={action.icon as any} size={28} color={theme.colors.onPrimary} />
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Scan Feature Highlight */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.scanHighlight} activeOpacity={0.9}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryDark]}
              style={styles.scanGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.scanContent}>
                <View style={styles.scanIcon}>
                  <Ionicons name="scan" size={40} color={theme.colors.onPrimary} />
                </View>
                <View style={styles.scanDetails}>
                  <Text style={styles.scanTitle}>Scan QR Code</Text>
                  <Text style={styles.scanSubtitle}>
                    Instantly verify product authenticity and trace farm-to-table journey
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={theme.colors.onPrimary} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Verifications</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.scansList}>
            {recentScans.map((scan) => (
              <TouchableOpacity key={scan.id} style={styles.scanItem} activeOpacity={0.7}>
                <View style={styles.scanInfo}>
                  <View style={styles.scanStatus}>
                    <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
                    <Text style={styles.scanProductName}>{scan.productName}</Text>
                  </View>
                  <Text style={styles.scanFarmName}>{scan.farmName}</Text>
                  <Text style={styles.scanDate}>{scan.verifiedDate}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.onSurfaceVariant} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Trust Score */}
        <View style={styles.section}>
          <View style={styles.trustCard}>
            <View style={styles.trustHeader}>
              <Ionicons name="shield-checkmark" size={32} color={theme.colors.primary} />
              <View style={styles.trustInfo}>
                <Text style={styles.trustTitle}>Your Trust Score</Text>
                <Text style={styles.trustSubtitle}>Based on verified purchases</Text>
              </View>
            </View>
            <View style={styles.trustScore}>
              <Text style={styles.trustNumber}>95%</Text>
              <Text style={styles.trustLabel}>Verified Products</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingBottom: theme.spacing.md,
  },
  headerGradient: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.onPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    ...theme.typography.h4,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  welcomeText: {
    ...theme.typography.body2,
    color: theme.colors.onPrimary,
    opacity: 0.9,
  },
  userName: {
    ...theme.typography.h4,
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
    marginVertical: 2,
  },
  userRole: {
    ...theme.typography.caption,
    color: theme.colors.onPrimary,
    opacity: 0.8,
  },
  logoutButton: {
    padding: theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h4,
    color: theme.colors.onSurface,
    fontWeight: 'bold',
  },
  seeAllText: {
    ...theme.typography.body2,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  actionCard: {
    width: (width - theme.spacing.md * 3) / 2,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  actionGradient: {
    padding: theme.spacing.md,     // Reduced from lg
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,                 // Reduced from 100
  },
  actionTitle: {
    ...theme.typography.h6,
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  actionSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.onPrimary,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: 2,
  },
  scanHighlight: {
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    ...theme.shadows.lg,
  },
  scanGradient: {
    padding: theme.spacing.md,     // Reduced from lg
  },
  scanContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanIcon: {
    marginRight: theme.spacing.md,
  },
  scanDetails: {
    flex: 1,
  },
  scanTitle: {
    ...theme.typography.h5,
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  scanSubtitle: {
    ...theme.typography.body2,
    color: theme.colors.onPrimary,
    opacity: 0.9,
  },
  scansList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.sm,
  },
  scanItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,     // Reduced from md
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  scanInfo: {
    flex: 1,
  },
  scanStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  scanProductName: {
    ...theme.typography.h6,
    color: theme.colors.onSurface,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
  scanFarmName: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    marginBottom: 2,
  },
  scanDate: {
    ...theme.typography.caption,
    color: theme.colors.onSurfaceVariant,
  },
  trustCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,     // Reduced from lg
    ...theme.shadows.md,
  },
  trustHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  trustInfo: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  trustTitle: {
    ...theme.typography.h5,
    color: theme.colors.onSurface,
    fontWeight: 'bold',
  },
  trustSubtitle: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
  },
  trustScore: {
    alignItems: 'center',
  },
  trustNumber: {
    ...theme.typography.h1,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  trustLabel: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    marginTop: theme.spacing.xs,
  },
});
