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

export default function FarmerDashboard() {
  const { user, logout } = useAuth();

  const farmActions = [
    {
      id: 'iot',
      title: 'IoT Sensors',
      subtitle: 'Monitor conditions',
      icon: 'hardware-chip-outline',
      color: theme.colors.primary,
      gradient: [theme.colors.primary, theme.colors.primaryDark] as const,
    },
    {
      id: 'ai',
      title: 'AI Analysis',
      subtitle: 'Disease detection',
      icon: 'eye-outline',
      color: theme.colors.secondary,
      gradient: [theme.colors.secondary, theme.colors.secondaryDark] as const,
    },
    {
      id: 'blockchain',
      title: 'Supply Chain',
      subtitle: 'Track products',
      icon: 'link-outline',
      color: '#FF6B6B',
      gradient: ['#FF6B6B', '#FF5252'] as const,
    },
    {
      id: 'marketplace',
      title: 'Marketplace',
      subtitle: 'Sell products',
      icon: 'storefront-outline',
      color: '#4ECDC4',
      gradient: ['#4ECDC4', '#26A69A'] as const,
    },
  ];

  const farmStats = [
    {
      id: 'yield',
      title: 'Yield Prediction',
      value: '15.2 tons',
      change: '+12%',
      icon: 'trending-up',
      color: theme.colors.success,
    },
    {
      id: 'health',
      title: 'Crop Health',
      value: '94%',
      change: 'Excellent',
      icon: 'leaf',
      color: theme.colors.primary,
    },
    {
      id: 'irrigation',
      title: 'Water Usage',
      value: '850L',
      change: '-8%',
      icon: 'water',
      color: theme.colors.info,
    },
    {
      id: 'revenue',
      title: 'Revenue',
      value: '$12,450',
      change: '+23%',
      icon: 'cash',
      color: theme.colors.accent,
    },
  ];

  const recentAlerts = [
    {
      id: '1',
      type: 'warning',
      title: 'Low Soil Moisture',
      description: 'Field A requires irrigation',
      time: '2 hours ago',
      priority: 'high',
    },
    {
      id: '2',
      type: 'info',
      title: 'Weather Update',
      description: 'Rain expected tomorrow',
      time: '4 hours ago',
      priority: 'medium',
    },
    {
      id: '3',
      type: 'success',
      title: 'Harvest Ready',
      description: 'Tomatoes in Field B ready for harvest',
      time: '1 day ago',
      priority: 'high',
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return 'warning';
      case 'info':
        return 'information-circle';
      case 'success':
        return 'checkmark-circle';
      default:
        return 'alert-circle';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning':
        return theme.colors.warning;
      case 'info':
        return theme.colors.info;
      case 'success':
        return theme.colors.success;
      default:
        return theme.colors.error;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={[theme.colors.secondary, theme.colors.secondaryDark]}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Ionicons name="leaf" size={24} color={theme.colors.secondary} />
              </View>
              <View style={styles.userDetails}>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.userName}>{user?.name || 'Farmer'}</Text>
                <Text style={styles.userRole}>Smart Farmer</Text>
              </View>
            </View>
            <TouchableOpacity onPress={logout} style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={24} color={theme.colors.onPrimary} />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Farm Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farm Overview</Text>
          <View style={styles.statsGrid}>
            {farmStats.map((stat) => (
              <View key={stat.id} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <Ionicons name={stat.icon as any} size={24} color={stat.color} />
                  <Text style={styles.statValue}>{stat.value}</Text>
                </View>
                <Text style={styles.statTitle}>{stat.title}</Text>
                <Text style={[styles.statChange, { color: stat.color }]}>
                  {stat.change}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Smart Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Smart Farming</Text>
          <View style={styles.actionsGrid}>
            {farmActions.map((action) => (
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

        {/* AI Insights Highlight */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.aiHighlight} activeOpacity={0.9}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryDark]}
              style={styles.aiGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.aiContent}>
                <View style={styles.aiIcon}>
                  <Ionicons name="bulb" size={40} color={theme.colors.onPrimary} />
                </View>
                <View style={styles.aiDetails}>
                  <Text style={styles.aiTitle}>AI Recommendations</Text>
                  <Text style={styles.aiSubtitle}>
                    Get personalized insights for optimal crop management
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={theme.colors.onPrimary} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.alertsList}>
            {recentAlerts.map((alert) => (
              <TouchableOpacity key={alert.id} style={styles.alertItem} activeOpacity={0.7}>
                <View style={styles.alertIcon}>
                  <Ionicons 
                    name={getAlertIcon(alert.type) as any} 
                    size={20} 
                    color={getAlertColor(alert.type)} 
                  />
                </View>
                <View style={styles.alertInfo}>
                  <View style={styles.alertHeader}>
                    <Text style={styles.alertTitle}>{alert.title}</Text>
                    <Text style={styles.alertTime}>{alert.time}</Text>
                  </View>
                  <Text style={styles.alertDescription}>{alert.description}</Text>
                  <View style={[styles.priorityBadge, { 
                    backgroundColor: alert.priority === 'high' ? theme.colors.error : theme.colors.warning 
                  }]}>
                    <Text style={styles.priorityText}>{alert.priority.toUpperCase()}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Weather & Forecast */}
        <View style={styles.section}>
          <View style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Ionicons name="partly-sunny" size={32} color={theme.colors.accent} />
              <View style={styles.weatherInfo}>
                <Text style={styles.weatherTitle}>Today's Weather</Text>
                <Text style={styles.weatherTemp}>24°C</Text>
              </View>
              <View style={styles.weatherDetails}>
                <Text style={styles.weatherCondition}>Partly Cloudy</Text>
                <Text style={styles.weatherHumidity}>Humidity: 65%</Text>
              </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  statCard: {
    width: (width - theme.spacing.md * 3) / 2,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.sm,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    ...theme.typography.h5,
    color: theme.colors.onSurface,
    fontWeight: 'bold',
  },
  statTitle: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    marginBottom: theme.spacing.xs,
  },
  statChange: {
    ...theme.typography.caption,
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
  aiHighlight: {
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    ...theme.shadows.lg,
  },
  aiGradient: {
    padding: theme.spacing.md,     // Reduced from lg
  },
  aiContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiIcon: {
    marginRight: theme.spacing.md,
  },
  aiDetails: {
    flex: 1,
  },
  aiTitle: {
    ...theme.typography.h5,
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  aiSubtitle: {
    ...theme.typography.body2,
    color: theme.colors.onPrimary,
    opacity: 0.9,
  },
  alertsList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.sm,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: theme.spacing.sm,     // Reduced from md
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  alertIcon: {
    marginRight: theme.spacing.md,
    marginTop: 2,
  },
  alertInfo: {
    flex: 1,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  alertTitle: {
    ...theme.typography.h6,
    color: theme.colors.onSurface,
    fontWeight: '600',
    flex: 1,
  },
  alertTime: {
    ...theme.typography.caption,
    color: theme.colors.onSurfaceVariant,
  },
  alertDescription: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    marginBottom: theme.spacing.sm,
  },
  priorityBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  priorityText: {
    ...theme.typography.caption,
    color: theme.colors.onPrimary,
    fontWeight: 'bold',
    fontSize: 10,
  },
  weatherCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,     // Reduced from lg
    ...theme.shadows.md,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherInfo: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  weatherTitle: {
    ...theme.typography.h5,
    color: theme.colors.onSurface,
    fontWeight: 'bold',
  },
  weatherTemp: {
    ...theme.typography.h2,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  weatherDetails: {
    alignItems: 'flex-end',
  },
  weatherCondition: {
    ...theme.typography.body1,
    color: theme.colors.onSurface,
    fontWeight: '600',
  },
  weatherHumidity: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
  },
});
