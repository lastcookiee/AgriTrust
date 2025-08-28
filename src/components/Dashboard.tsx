import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../config/theme';

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  farmerProfile?: {
    farm_name: string;
    farm_location: string;
    organic_certified?: boolean;
  };
}

interface DashboardProps {
  onNavigate?: (view: 'landing' | 'farmer' | 'consumer') => void;
  user?: User | null;
  onLogout?: () => void;
}

interface SensorData {
  id: string;
  soilMoisture: number;
  temperature: number;
  humidity: number;
  lastUpdated: string;
}

interface CropHealth {
  id: string;
  cropType: string;
  healthStatus: 'healthy' | 'warning' | 'critical';
  diseaseDetected?: string;
  confidence: number;
  imageUrl: string;
}

interface Alert {
  id: string;
  type: 'irrigation' | 'disease' | 'weather' | 'harvest';
  message: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}

export default function Dashboard({ onNavigate, user, onLogout }: DashboardProps) {
  const { width, height } = useWindowDimensions();
  
  const styles = createStyles(width);
  
  const [sensorData] = useState<SensorData[]>([
    {
      id: 'sensor-1',
      soilMoisture: 45,
      temperature: 24,
      humidity: 65,
      lastUpdated: '2 minutes ago'
    },
    {
      id: 'sensor-2', 
      soilMoisture: 32,
      temperature: 26,
      humidity: 58,
      lastUpdated: '1 minute ago'
    }
  ]);

  const [cropHealth] = useState<CropHealth[]>([
    {
      id: 'crop-1',
      cropType: 'Tomato',
      healthStatus: 'healthy',
      confidence: 94,
      imageUrl: '/api/placeholder/200/150'
    },
    {
      id: 'crop-2',
      cropType: 'Wheat',
      healthStatus: 'warning',
      diseaseDetected: 'Leaf Rust',
      confidence: 87,
      imageUrl: '/api/placeholder/200/150'
    }
  ]);

  const [alerts] = useState<Alert[]>([
    {
      id: 'alert-1',
      type: 'irrigation',
      message: 'Sensor-2 shows low soil moisture. Irrigation recommended.',
      severity: 'medium',
      timestamp: '5 minutes ago'
    },
    {
      id: 'alert-2',
      type: 'disease',
      message: 'Potential leaf rust detected in wheat field. Immediate attention required.',
      severity: 'high',
      timestamp: '15 minutes ago'
    }
  ]);

  // Get current time greeting
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Calculate farm stats
  const farmStats = {
    totalAlerts: alerts.length,
    activeSensors: sensorData.length,
    healthyCrops: cropHealth.filter(crop => crop.healthStatus === 'healthy').length,
    totalCrops: cropHealth.length,
    avgSoilMoisture: Math.round(sensorData.reduce((sum, sensor) => sum + sensor.soilMoisture, 0) / sensorData.length),
    avgTemperature: Math.round(sensorData.reduce((sum, sensor) => sum + sensor.temperature, 0) / sensorData.length)
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return { color: theme.colors.success, backgroundColor: '#E8F5E8' };
      case 'warning': return { color: '#F59E0B', backgroundColor: '#FEF3C7' };
      case 'critical': return { color: theme.colors.error, backgroundColor: '#FEE2E2' };
      default: return { color: '#6B7280', backgroundColor: '#F3F4F6' };
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return { borderLeftColor: theme.colors.success, backgroundColor: '#F0FDF4' };
      case 'medium': return { borderLeftColor: '#F59E0B', backgroundColor: '#FFFBEB' };
      case 'high': return { borderLeftColor: theme.colors.error, backgroundColor: '#FEF2F2' };
      default: return { borderLeftColor: '#6B7280', backgroundColor: '#F9FAFB' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoText}>A</Text>
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.headerTitle}>AgriTrust</Text>
              <Text style={styles.headerSubtitle}>Farmer Dashboard</Text>
            </View>
          </View>
          <TouchableOpacity 
            onPress={onLogout}
            style={styles.logoutButton}
          >
            <Ionicons name="log-out-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.headerBottom}>
          <View style={styles.userInfo}>
            <Text style={styles.welcomeUser}>
              Welcome, {user?.name || 'Farmer'}
            </Text>
            <Text style={styles.farmName}>
              {user?.farmerProfile?.farm_name || 'Farm Dashboard'}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              onPress={() => onNavigate?.('landing')}
              style={styles.navButton}
            >
              <Ionicons name="home-outline" size={16} color={theme.colors.primary} />
              <Text style={styles.navButtonText}>Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={styles.welcomeSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.welcomeContent}>
            <View style={styles.welcomeLeft}>
              <Text style={styles.welcomeTitle}>
                {getTimeGreeting()}, {user?.name}! 🌱
              </Text>
              <Text style={styles.welcomeSubtitle}>
                Welcome to {user?.farmerProfile?.farm_name || 'your farm'} dashboard
              </Text>
              <View style={styles.farmDetails}>
                <Text style={styles.farmLocation}>
                  📍 {user?.farmerProfile?.farm_location || 'Farm Location'}
                </Text>
                {user?.farmerProfile?.organic_certified && (
                  <View style={styles.organicBadge}>
                    <Text style={styles.organicText}>🌿 Organic Certified</Text>
                  </View>
                )}
              </View>
            </View>
            <View style={styles.welcomeRight}>
              <Text style={styles.farmEmoji}>🚜</Text>
              <Text style={styles.dateText}>
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Stats Overview */}
        <View style={styles.statsContainer}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: theme.colors.secondary }]}>
                {farmStats.activeSensors}
              </Text>
              <Text style={styles.statLabel}>Active Sensors</Text>
              <Text style={styles.statStatus}>🟢 All Online</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: theme.colors.success }]}>
                {farmStats.healthyCrops}/{farmStats.totalCrops}
              </Text>
              <Text style={styles.statLabel}>Healthy Crops</Text>
              <Text style={styles.statStatus}>Crop Health Status</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#FF9800' }]}>
                {farmStats.avgTemperature}°C
              </Text>
              <Text style={styles.statLabel}>Avg Temperature</Text>
              <Text style={styles.statStatus}>Optimal Range</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#9C27B0' }]}>
                {farmStats.avgSoilMoisture}%
              </Text>
              <Text style={styles.statLabel}>Soil Moisture</Text>
              <Text style={styles.statStatus}>Farm Average</Text>
            </View>
          </View>
        </View>

        {/* Alerts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Alerts</Text>
          <View style={styles.alertsList}>
            {alerts.map((alert) => (
              <View key={alert.id} style={[styles.alertCard, getSeverityColor(alert.severity)]}>
                <View style={styles.alertContent}>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <Text style={styles.alertTimestamp}>{alert.timestamp}</Text>
                </View>
                <View style={styles.alertBadge}>
                  <Text style={styles.alertType}>{alert.type}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Sensor Data */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sensor Readings</Text>
          <View style={styles.sensorsGrid}>
            {sensorData.map((sensor) => (
              <View key={sensor.id} style={styles.sensorCard}>
                <View style={styles.sensorHeader}>
                  <Text style={styles.sensorId}>{sensor.id}</Text>
                  <Text style={styles.sensorTime}>{sensor.lastUpdated}</Text>
                </View>
                <View style={styles.sensorData}>
                  <View style={styles.sensorMetric}>
                    <Text style={[styles.metricValue, { color: theme.colors.secondary }]}>
                      {sensor.soilMoisture}%
                    </Text>
                    <Text style={styles.metricLabel}>Soil Moisture</Text>
                  </View>
                  <View style={styles.sensorMetric}>
                    <Text style={[styles.metricValue, { color: '#FF9800' }]}>
                      {sensor.temperature}°C
                    </Text>
                    <Text style={styles.metricLabel}>Temperature</Text>
                  </View>
                  <View style={styles.sensorMetric}>
                    <Text style={[styles.metricValue, { color: theme.colors.success }]}>
                      {sensor.humidity}%
                    </Text>
                    <Text style={styles.metricLabel}>Humidity</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* AI Crop Health Analysis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Crop Health Analysis</Text>
          <View style={styles.cropsGrid}>
            {cropHealth.map((crop) => (
              <View key={crop.id} style={styles.cropCard}>
                <View style={styles.cropHeader}>
                  <View style={styles.cropIcon}>
                    <Text style={styles.cropEmoji}>🌾</Text>
                  </View>
                  <View style={styles.cropInfo}>
                    <View style={styles.cropTitleRow}>
                      <Text style={styles.cropType}>{crop.cropType}</Text>
                      <View style={[styles.statusBadge, getStatusColor(crop.healthStatus)]}>
                        <Text style={[styles.statusText, { color: getStatusColor(crop.healthStatus).color }]}>
                          {crop.healthStatus}
                        </Text>
                      </View>
                    </View>
                    {crop.diseaseDetected && (
                      <Text style={styles.diseaseText}>Disease: {crop.diseaseDetected}</Text>
                    )}
                    <View style={styles.confidenceRow}>
                      <Text style={styles.confidenceLabel}>Confidence:</Text>
                      <View style={styles.confidenceBar}>
                        <View 
                          style={[styles.confidenceFill, { width: `${crop.confidence}%` }]}
                        />
                      </View>
                      <Text style={styles.confidenceText}>{crop.confidence}%</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.secondary }]}>
              <Text style={styles.actionEmoji}>💧</Text>
              <Text style={styles.actionText}>Start Irrigation</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.success }]}>
              <Text style={styles.actionEmoji}>📊</Text>
              <Text style={styles.actionText}>View Analytics</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#9C27B0' }]}>
              <Text style={styles.actionEmoji}>🔗</Text>
              <Text style={styles.actionText}>Blockchain Log</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#FF9800' }]}>
              <Text style={styles.actionEmoji}>🏷️</Text>
              <Text style={styles.actionText}>Generate QR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Blockchain Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Blockchain Transactions</Text>
          <View style={styles.transactionsCard}>
            <View style={styles.transactionHeader}>
              <Text style={styles.transactionHeaderText}>Timestamp</Text>
              <Text style={styles.transactionHeaderText}>Event</Text>
              <Text style={styles.transactionHeaderText}>Details</Text>
            </View>
            {[
              { time: '2025-01-18 14:30', event: 'Planting', details: 'Tomato seeds planted', hash: '0x1a2b3c4d...' },
              { time: '2025-01-18 12:15', event: 'Irrigation', details: 'Automated irrigation', hash: '0x5e6f7g8h...' },
              { time: '2025-01-18 09:45', event: 'Disease Alert', details: 'Leaf rust detected', hash: '0x9i0j1k2l...' },
            ].map((tx, index) => (
              <View key={index} style={styles.transactionRow}>
                <Text style={styles.transactionTime}>{tx.time}</Text>
                <Text style={styles.transactionEvent}>{tx.event}</Text>
                <Text style={styles.transactionDetails}>{tx.details}</Text>
              </View>
            ))}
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
  header: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  titleContainer: {
    marginLeft: 8,
    flex: 1,
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: 'white',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: theme.colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  farmName: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  welcomeUser: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  navButtonText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
  },
  logoutButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },
  content: {
    flex: 1,
  },
  welcomeSection: {
    padding: 24,
    margin: 20,
    borderRadius: 12,
  },
  welcomeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeLeft: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 18,
    color: 'white',
    opacity: 0.9,
    marginBottom: 8,
  },
  farmDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  farmLocation: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    marginRight: 16,
  },
  organicBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  organicText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  welcomeRight: {
    alignItems: 'center',
  },
  farmEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: (width - 60) / 2,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  statStatus: {
    fontSize: 12,
    color: theme.colors.success,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  alertsList: {
    gap: 12,
  },
  alertCard: {
    borderLeftWidth: 4,
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  alertContent: {
    flex: 1,
  },
  alertMessage: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  alertTimestamp: {
    fontSize: 14,
    color: '#6B7280',
  },
  alertBadge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textTransform: 'capitalize',
  },
  sensorsGrid: {
    gap: 16,
  },
  sensorCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sensorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sensorId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  sensorTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  sensorData: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sensorMetric: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  cropsGrid: {
    gap: 16,
  },
  cropCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cropHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  cropIcon: {
    width: 60,
    height: 48,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cropEmoji: {
    fontSize: 24,
  },
  cropInfo: {
    flex: 1,
  },
  cropTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cropType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  diseaseText: {
    fontSize: 14,
    color: theme.colors.error,
    marginBottom: 8,
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  confidenceLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  confidenceBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: theme.colors.success,
  },
  confidenceText: {
    fontSize: 14,
    color: '#6B7280',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: (width - 60) / 2,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  actionEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  transactionsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  transactionHeader: {
    flexDirection: 'row',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 12,
  },
  transactionHeaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  transactionRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  transactionTime: {
    fontSize: 12,
    color: '#6B7280',
    flex: 1,
  },
  transactionEvent: {
    fontSize: 12,
    color: '#1F2937',
    flex: 1,
  },
  transactionDetails: {
    fontSize: 12,
    color: '#6B7280',
    flex: 1,
  },
});
