import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Alert,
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
}

interface ConsumerPortalProps {
  onNavigate?: (view: 'landing' | 'farmer' | 'consumer') => void;
  user?: User | null;
  onLogout?: () => void;
}

export default function ConsumerPortal({ onNavigate, user, onLogout }: ConsumerPortalProps) {
  const { width, height } = useWindowDimensions();
  const styles = createStyles(width);
  
  const [qrCode, setQrCode] = useState('');
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleVerifyProduct = async () => {
    if (!qrCode.trim()) {
      Alert.alert('Error', 'Please enter a QR code or product ID');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock product data
      setProductData({
        id: qrCode,
        name: 'Organic Tomatoes',
        farmer: 'Green Valley Farm',
        location: 'California, USA',
        harvestDate: '2025-01-15',
        verified: true,
        blockchainHash: '0x1234...abcd',
        certifications: ['Organic', 'Non-GMO'],
        quality: 'A+',
        traceability: [
          { stage: 'Planting', date: '2024-10-01', location: 'Field A-1' },
          { stage: 'Growing', date: '2024-12-15', location: 'Field A-1' },
          { stage: 'Harvest', date: '2025-01-15', location: 'Field A-1' },
          { stage: 'Packaging', date: '2025-01-16', location: 'Processing Center' },
        ]
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to verify product');
    } finally {
      setLoading(false);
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
              <Text style={styles.headerSubtitle}>Consumer Portal</Text>
            </View>
          </View>
          {user && (
            <TouchableOpacity 
              onPress={onLogout}
              style={styles.logoutButton}
            >
              <Ionicons name="log-out-outline" size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>
        
        {user && (
          <View style={styles.headerBottom}>
            <View style={styles.userInfo}>
              <Text style={styles.welcomeUser}>
                Welcome, {user.name}
              </Text>
              <Text style={styles.userRole}>Verify products & track authenticity</Text>
            </View>
            <TouchableOpacity 
              onPress={() => onNavigate?.('landing')}
              style={styles.navButton}
            >
              <Ionicons name="home-outline" size={16} color={theme.colors.primary} />
              <Text style={styles.navButtonText}>Home</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={styles.heroSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>🔍 Verify Product Authenticity</Text>
            <Text style={styles.heroSubtitle}>
              Scan or enter product codes to verify authenticity and trace your food's journey
            </Text>
          </View>
        </LinearGradient>

        {/* Verification Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Product Verification</Text>
          
          <View style={styles.verificationCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>QR Code / Product ID</Text>
              <TextInput
                style={styles.textInput}
                value={qrCode}
                onChangeText={setQrCode}
                placeholder="Enter product ID or scan QR code"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.button, styles.primaryButton]}
                onPress={handleVerifyProduct}
                disabled={loading}
              >
                <Ionicons name="search" size={20} color="white" style={styles.buttonIcon} />
                <Text style={styles.buttonText}>
                  {loading ? 'Verifying...' : 'Verify Product'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Product Data Display */}
        {productData && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Verification Results</Text>
            
            <View style={styles.resultCard}>
              <View style={styles.statusRow}>
                <View style={[styles.statusBadge, { backgroundColor: productData.verified ? '#10B981' : '#EF4444' }]}>
                  <Ionicons 
                    name={productData.verified ? "checkmark-circle" : "close-circle"} 
                    size={16} 
                    color="white" 
                  />
                  <Text style={styles.statusText}>
                    {productData.verified ? 'Verified' : 'Not Verified'}
                  </Text>
                </View>
                <Text style={styles.productName}>{productData.name}</Text>
              </View>

              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Farm</Text>
                  <Text style={styles.infoValue}>{productData.farmer}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Location</Text>
                  <Text style={styles.infoValue}>{productData.location}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Harvest Date</Text>
                  <Text style={styles.infoValue}>{productData.harvestDate}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Quality Grade</Text>
                  <Text style={styles.infoValue}>{productData.quality}</Text>
                </View>
              </View>

              <View style={styles.traceabilitySection}>
                <Text style={styles.traceabilityTitle}>Supply Chain Traceability</Text>
                {productData.traceability.map((item: any, index: number) => (
                  <View key={index} style={styles.traceabilityItem}>
                    <View style={styles.traceabilityIcon}>
                      <Text style={styles.traceabilityNumber}>{index + 1}</Text>
                    </View>
                    <View style={styles.traceabilityContent}>
                      <Text style={styles.traceabilityStage}>{item.stage}</Text>
                      <Text style={styles.traceabilityDate}>{item.date} • {item.location}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* How It Works Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          
          <View style={styles.howItWorksGrid}>
            <View style={styles.howItWorksItem}>
              <View style={[styles.howItWorksIcon, { backgroundColor: theme.colors.primary }]}>
                <Text style={styles.howItWorksEmoji}>📱</Text>
              </View>
              <Text style={styles.howItWorksTitle}>Scan or Enter</Text>
              <Text style={styles.howItWorksDescription}>
                Use your camera to scan QR codes or manually enter product IDs
              </Text>
            </View>
            
            <View style={styles.howItWorksItem}>
              <View style={[styles.howItWorksIcon, { backgroundColor: theme.colors.secondary }]}>
                <Text style={styles.howItWorksEmoji}>🔍</Text>
              </View>
              <Text style={styles.howItWorksTitle}>Verify</Text>
              <Text style={styles.howItWorksDescription}>
                Our blockchain technology instantly verifies product authenticity
              </Text>
            </View>
            
            <View style={styles.howItWorksItem}>
              <View style={[styles.howItWorksIcon, { backgroundColor: '#10B981' }]}>
                <Text style={styles.howItWorksEmoji}>📊</Text>
              </View>
              <Text style={styles.howItWorksTitle}>Track</Text>
              <Text style={styles.howItWorksDescription}>
                See the complete journey from farm to your table
              </Text>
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
  header: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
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
  userInfo: {
    flex: 1,
  },
  userRole: {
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
  content: {
    flex: 1,
  },
  heroSection: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: width - 40,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  verificationCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  infoItem: {
    width: '50%',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  traceabilitySection: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 20,
  },
  traceabilityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  traceabilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  traceabilityIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  traceabilityNumber: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  traceabilityContent: {
    flex: 1,
  },
  traceabilityStage: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  traceabilityDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  howItWorksGrid: {
    gap: 24,
  },
  howItWorksItem: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  howItWorksIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  howItWorksEmoji: {
    fontSize: 32,
  },
  howItWorksTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1F2937',
    textAlign: 'center',
  },
  howItWorksDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
