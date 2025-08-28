import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { theme } from '../config/theme';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
}

export default function RegisterScreen({ onNavigateToLogin }: RegisterScreenProps) {
  const [step, setStep] = useState<'type' | 'email' | 'otp' | 'details' | 'farmer'>('type');
  const [userType, setUserType] = useState<'consumer' | 'farmer'>('consumer');
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    name: '',
    password: '',
    confirmPassword: '',
    // Farmer specific fields
    farmName: '',
    farmLocation: '',
    farmSize: '',
    farmSizeUnit: 'acres',
    cropTypes: '',
    organicCertified: false,
  });
  const [loading, setLoading] = useState(false);

  // Debug: Track step changes
  useEffect(() => {
    console.log('Step changed to:', step);
  }, [step]);

  // Password validation function
  const validatePassword = (password: string) => {
    const isValidLength = password.length >= 6; // Only require minimum length
    
    return {
      isValid: isValidLength,
      errors: {
        length: !isValidLength,
        upperCase: false, // No longer required
        specialChar: false, // No longer required
      }
    };
  };
  const { register, requestOtp } = useAuth();

  const handleUserTypeSelect = (type: 'consumer' | 'farmer') => {
    setUserType(type);
    setStep('email');
  };

  const handleEmailSubmit = async () => {
    if (!formData.email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    
    console.log('Starting OTP request for:', formData.email);
    setLoading(true);
    try {
      // Request OTP from API
      await requestOtp(formData.email);
      console.log('OTP request successful, setting step to otp');
      setStep('otp');
      console.log('Step set to otp, current step should be:', 'otp');
      Alert.alert('Success', 'OTP sent to your email. Please check your email for the verification code.');
    } catch (error) {
      console.error('OTP request failed:', error);
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = () => {
    if (!formData.otp || formData.otp.length !== 6) {
      Alert.alert('Error', 'Please enter valid 6-digit OTP');
      return;
    }
    setStep('details');
  };

  const handleDetailsSubmit = () => {
    if (!formData.name || !formData.password || !formData.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      let errorMessage = 'Password must contain:\n';
      if (passwordValidation.errors.length) errorMessage += '• At least 6 characters\n';
      
      Alert.alert('Invalid Password', errorMessage.trim());
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (userType === 'farmer') {
      setStep('farmer');
    } else {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = async () => {
    console.log('Starting final registration with data:', {
      email: formData.email,
      name: formData.name,
      otp: formData.otp,
      userType: userType,
      farmData: userType === 'farmer' ? {
        farmName: formData.farmName,
        farmLocation: formData.farmLocation,
        farmSize: formData.farmSize,
        farmSizeUnit: formData.farmSizeUnit,
        organicCertified: formData.organicCertified,
      } : undefined
    });
    
    setLoading(true);
    try {
      const farmData = userType === 'farmer' ? {
        farmName: formData.farmName,
        farmLocation: formData.farmLocation,
        farmSize: formData.farmSize,
        farmSizeUnit: formData.farmSizeUnit,
        organicCertified: formData.organicCertified,
      } : undefined;

      await register(
        formData.email, 
        formData.name, 
        formData.password, 
        formData.otp, 
        userType,
        farmData
      );
      console.log('Registration successful!');
      Alert.alert('Success', 'Account created successfully!');
    } catch (error) {
      console.error('Registration failed:', error);
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderUserTypeSelection = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Who are you?</Text>
      <Text style={styles.stepSubtitle}>Choose your role to get started</Text>

      <View style={styles.userTypeContainer}>
        <TouchableOpacity
          style={[styles.userTypeCard, userType === 'consumer' && styles.userTypeCardSelected]}
          onPress={() => handleUserTypeSelect('consumer')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={userType === 'consumer' ? [theme.colors.primary, theme.colors.primaryDark] : [theme.colors.surface, theme.colors.surfaceVariant]}
            style={styles.userTypeGradient}
          >
            <Ionicons 
              name="person-outline" 
              size={48} 
              color={userType === 'consumer' ? theme.colors.onPrimary : theme.colors.primary} 
            />
            <Text style={[
              styles.userTypeTitle,
              { color: userType === 'consumer' ? theme.colors.onPrimary : theme.colors.onSurface }
            ]}>
              Consumer
            </Text>
            <Text style={[
              styles.userTypeSubtitle,
              { color: userType === 'consumer' ? theme.colors.onPrimary : theme.colors.onSurfaceVariant }
            ]}>
              Verify products & trace origins
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.userTypeCard, userType === 'farmer' && styles.userTypeCardSelected]}
          onPress={() => handleUserTypeSelect('farmer')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={userType === 'farmer' ? [theme.colors.secondary, theme.colors.secondaryDark] : [theme.colors.surface, theme.colors.surfaceVariant]}
            style={styles.userTypeGradient}
          >
            <Ionicons 
              name="leaf-outline" 
              size={48} 
              color={userType === 'farmer' ? theme.colors.onPrimary : theme.colors.secondary} 
            />
            <Text style={[
              styles.userTypeTitle,
              { color: userType === 'farmer' ? theme.colors.onPrimary : theme.colors.onSurface }
            ]}>
              Farmer
            </Text>
            <Text style={[
              styles.userTypeSubtitle,
              { color: userType === 'farmer' ? theme.colors.onPrimary : theme.colors.onSurfaceVariant }
            ]}>
              Smart farming & supply chain
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmailStep = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => setStep('type')}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Enter your email</Text>
      <Text style={styles.stepSubtitle}>We'll send you a verification code</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Email address"
            value={formData.email}
            onChangeText={(text) => setFormData({...formData, email: text})}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleEmailSubmit}
        disabled={loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark]}
          style={styles.primaryGradient}
        >
          <Text style={styles.primaryButtonText}>
            {loading ? 'Sending OTP...' : 'Send Verification Code'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderOtpStep = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => setStep('email')}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Enter verification code</Text>
      <Text style={styles.stepSubtitle}>Please check your email for the OTP verification code</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="shield-checkmark-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="6-digit code"
            value={formData.otp}
            onChangeText={(text) => setFormData({...formData, otp: text})}
            keyboardType="numeric"
            maxLength={6}
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleOtpSubmit}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark]}
          style={styles.primaryGradient}
        >
          <Text style={styles.primaryButtonText}>Verify Code</Text>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={handleEmailSubmit}
      >
        <Text style={styles.secondaryButtonText}>Resend code</Text>
      </TouchableOpacity>
    </View>
  );

  const renderDetailsStep = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => setStep('otp')}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Create your account</Text>
      <Text style={styles.stepSubtitle}>Enter your personal details</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="person-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Full name"
            value={formData.name}
            onChangeText={(text) => setFormData({...formData, name: text})}
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={formData.password}
            onChangeText={(text) => setFormData({...formData, password: text})}
            secureTextEntry
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
            secureTextEntry
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleDetailsSubmit}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primaryDark]}
          style={styles.primaryGradient}
        >
          <Text style={styles.primaryButtonText}>
            {userType === 'farmer' ? 'Continue to Farm Details' : 'Create Account'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderFarmerStep = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => setStep('details')}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Farm Information</Text>
      <Text style={styles.stepSubtitle}>Tell us about your farm</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="business-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Farm name"
            value={formData.farmName}
            onChangeText={(text) => setFormData({...formData, farmName: text})}
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="location-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Farm location"
            value={formData.farmLocation}
            onChangeText={(text) => setFormData({...formData, farmLocation: text})}
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="resize-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Farm size (e.g., 5)"
            value={formData.farmSize}
            onChangeText={(text) => setFormData({...formData, farmSize: text})}
            keyboardType="numeric"
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="leaf-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Crop types (e.g., Tomatoes, Wheat)"
            value={formData.cropTypes}
            onChangeText={(text) => setFormData({...formData, cropTypes: text})}
            placeholderTextColor={theme.colors.onSurfaceVariant}
          />
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleFinalSubmit}
        disabled={loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[theme.colors.secondary, theme.colors.secondaryDark]}
          style={styles.primaryGradient}
        >
          <Text style={styles.primaryButtonText}>
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderProgressIndicator = () => {
    const steps = userType === 'farmer' ? 5 : 4;
    const currentStepNumber = step === 'type' ? 1 : step === 'email' ? 2 : step === 'otp' ? 3 : step === 'details' ? 4 : 5;
    
    return (
      <View style={styles.progressContainer}>
        {Array.from({ length: steps }, (_, i) => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i < currentStepNumber ? styles.progressDotActive : styles.progressDotInactive
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primaryLight, theme.colors.primary, 'transparent']}
        style={styles.topGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={[theme.colors.primary, theme.colors.primaryDark]}
                style={styles.logoIcon}
              >
                <Ionicons name="leaf" size={32} color={theme.colors.onPrimary} />
              </LinearGradient>
              <Text style={styles.logoText}>AgriTrust</Text>
              <Text style={styles.logoSubtext}>Join the smart agriculture revolution</Text>
            </View>
          </View>

          {/* Progress Indicator */}
          {step !== 'type' && renderProgressIndicator()}

          {/* Form Container */}
          <View style={styles.formContainer}>
            {step === 'type' && renderUserTypeSelection()}
            {step === 'email' && renderEmailStep()}
            {step === 'otp' && renderOtpStep()}
            {step === 'details' && renderDetailsStep()}
            {step === 'farmer' && renderFarmerStep()}
          </View>

          {/* Login Link */}
          <TouchableOpacity 
            onPress={onNavigateToLogin}
            style={styles.loginLink}
            activeOpacity={0.7}
          >
            <Text style={styles.loginText}>
              Already have an account? 
            </Text>
            <Text style={styles.loginLinkText}> Sign In</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  topGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 300,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.md,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.md,
  },
  logoIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  logoText: {
    ...theme.typography.h2,
    color: theme.colors.onSurface,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  logoSubtext: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  progressDotActive: {
    backgroundColor: theme.colors.primary,
  },
  progressDotInactive: {
    backgroundColor: theme.colors.border,
  },
  formContainer: {
    borderRadius: theme.borderRadius.xl,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepTitle: {
    ...theme.typography.h3,
    color: theme.colors.onSurface,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  stepSubtitle: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  userTypeContainer: {
    width: '100%',
    gap: theme.spacing.md,
  },
  userTypeCard: {
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  userTypeCardSelected: {
    transform: [{ scale: 1.02 }],
  },
  userTypeGradient: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  userTypeTitle: {
    ...theme.typography.h5,
    fontWeight: 'bold',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  userTypeSubtitle: {
    ...theme.typography.body2,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    height: 50,
    ...theme.shadows.sm,
  },
  inputIcon: {
    marginRight: theme.spacing.sm,
  },
  input: {
    flex: 1,
    ...theme.typography.body1,
    color: theme.colors.onSurface,
    paddingVertical: 0,
  },
  primaryButton: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginTop: theme.spacing.md,
    width: '100%',
    ...theme.shadows.md,
  },
  primaryGradient: {
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...theme.typography.button,
    color: theme.colors.onPrimary,
    textTransform: 'none',
  },
  secondaryButton: {
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  secondaryButtonText: {
    ...theme.typography.body2,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  loginText: {
    ...theme.typography.body2,
    color: theme.colors.onSurfaceVariant,
  },
  loginLinkText: {
    ...theme.typography.body2,
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
