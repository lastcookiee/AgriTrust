import React, { useState } from 'react';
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
import { theme } from '../config/theme';
import { API_ENDPOINTS } from '../config/api';

interface ForgotPasswordScreenProps {
  onNavigateToLogin: () => void;
}

export default function ForgotPasswordScreen({ onNavigateToLogin }: ForgotPasswordScreenProps) {
  const [step, setStep] = useState<'email' | 'otp' | 'password'>('email');
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  const handleEmailSubmit = async () => {
    if (!formData.email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.auth.otp, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: formData.email }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send OTP');
      }

      setStep('otp');
      Alert.alert('Success', 'OTP sent to your email');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = () => {
    if (!formData.otp || formData.otp.length !== 6) {
      Alert.alert('Error', 'Please enter valid 6-digit OTP');
      return;
    }
    setStep('password');
  };

  const handlePasswordReset = async () => {
    const passwordValidation = validatePassword(formData.newPassword);
    
    if (!passwordValidation.isValid) {
      let errorMessage = 'Password must contain:\n';
      if (passwordValidation.errors.length) errorMessage += '• At least 6 characters\n';
      
      Alert.alert('Invalid Password', errorMessage.trim());
      return;
    }
    
    if (formData.newPassword !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement password reset API endpoint in backend
      // For now, just simulate the process
      console.log('Password reset request for:', formData.email);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Success', 'Password reset functionality will be available once the backend endpoint is implemented. Please contact support.', [
        { text: 'OK', onPress: onNavigateToLogin }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderEmailStep = () => (
    <View style={styles.stepContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={onNavigateToLogin}
      >
        <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
      </TouchableOpacity>

      <Text style={styles.stepTitle}>Forgot Password?</Text>
      <Text style={styles.stepSubtitle}>Enter your email to reset your password</Text>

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
            {loading ? 'Sending OTP...' : 'Send Reset Code'}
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

      <Text style={styles.stepTitle}>Enter Reset Code</Text>
      <Text style={styles.stepSubtitle}>Check your email for the 6-digit code</Text>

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

  const renderPasswordStep = () => {
    const passwordValidation = validatePassword(formData.newPassword);
    
    return (
      <View style={styles.stepContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setStep('otp')}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
        </TouchableOpacity>

        <Text style={styles.stepTitle}>Create New Password</Text>
        <Text style={styles.stepSubtitle}>Choose a strong password for your account</Text>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="New password"
              value={formData.newPassword}
              onChangeText={(text) => setFormData({...formData, newPassword: text})}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.colors.onSurfaceVariant}
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons 
                name={showPassword ? "eye-off-outline" : "eye-outline"} 
                size={20} 
                color={theme.colors.onSurfaceVariant} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Password Requirements */}
        <View style={styles.requirementsContainer}>
          <Text style={styles.requirementsTitle}>Password Requirements:</Text>
          <View style={styles.requirementItem}>
            <Ionicons 
              name={passwordValidation.errors.length ? "close-circle" : "checkmark-circle"} 
              size={16} 
              color={passwordValidation.errors.length ? theme.colors.error : theme.colors.success} 
            />
            <Text style={[styles.requirementText, {
              color: passwordValidation.errors.length ? theme.colors.error : theme.colors.success
            }]}>
              At least 8 characters
            </Text>
          </View>
          <View style={styles.requirementItem}>
            <Ionicons 
              name={passwordValidation.errors.upperCase ? "close-circle" : "checkmark-circle"} 
              size={16} 
              color={passwordValidation.errors.upperCase ? theme.colors.error : theme.colors.success} 
            />
            <Text style={[styles.requirementText, {
              color: passwordValidation.errors.upperCase ? theme.colors.error : theme.colors.success
            }]}>
              At least 1 uppercase letter
            </Text>
          </View>
          <View style={styles.requirementItem}>
            <Ionicons 
              name={passwordValidation.errors.specialChar ? "close-circle" : "checkmark-circle"} 
              size={16} 
              color={passwordValidation.errors.specialChar ? theme.colors.error : theme.colors.success} 
            />
            <Text style={[styles.requirementText, {
              color: passwordValidation.errors.specialChar ? theme.colors.error : theme.colors.success
            }]}>
              At least 1 special character
            </Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color={theme.colors.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Confirm new password"
              value={formData.confirmPassword}
              onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
              secureTextEntry={!showConfirmPassword}
              placeholderTextColor={theme.colors.onSurfaceVariant}
            />
            <TouchableOpacity 
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons 
                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                size={20} 
                color={theme.colors.onSurfaceVariant} 
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handlePasswordReset}
          disabled={loading}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryDark]}
            style={styles.primaryGradient}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  };

  const renderProgressIndicator = () => {
    const currentStepNumber = step === 'email' ? 1 : step === 'otp' ? 2 : 3;
    
    return (
      <View style={styles.progressContainer}>
        {Array.from({ length: 3 }, (_, i) => (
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
                <Ionicons name="key" size={32} color={theme.colors.onPrimary} />
              </LinearGradient>
              <Text style={styles.logoText}>Password Reset</Text>
              <Text style={styles.logoSubtext}>Secure your AgriTrust account</Text>
            </View>
          </View>

          {/* Progress Indicator */}
          {renderProgressIndicator()}

          {/* Form Container */}
          <View style={styles.formContainer}>
            {step === 'email' && renderEmailStep()}
            {step === 'otp' && renderOtpStep()}
            {step === 'password' && renderPasswordStep()}
          </View>

          {/* Login Link */}
          <TouchableOpacity 
            onPress={onNavigateToLogin}
            style={styles.loginLink}
            activeOpacity={0.7}
          >
            <Text style={styles.loginText}>
              Remember your password? 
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
    padding: theme.spacing.md,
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
  eyeIcon: {
    padding: theme.spacing.xs,
  },
  requirementsContainer: {
    marginBottom: theme.spacing.md,
    width: '100%',
  },
  requirementsTitle: {
    ...theme.typography.body2,
    color: theme.colors.onSurface,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  requirementText: {
    ...theme.typography.caption,
    marginLeft: theme.spacing.xs,
  },
  primaryButton: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginTop: theme.spacing.md,
    width: '100%',
    ...theme.shadows.md,
  },
  primaryGradient: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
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
