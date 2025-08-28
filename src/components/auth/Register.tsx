import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../config/theme';

interface RegisterProps {
  onSwitchToLogin: () => void;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function Register({ onSwitchToLogin, onClose, onSuccess }: RegisterProps) {
  const { width, height } = useWindowDimensions();
  const styles = createStyles(width);
  
  const [step, setStep] = useState<'type' | 'otp' | 'user' | 'farmer'>('type');
  const [userType, setUserType] = useState<'user' | 'farmer'>('user');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Farmer-specific fields
  const [farmName, setFarmName] = useState('');
  const [farmLocation, setFarmLocation] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [farmSizeUnit, setFarmSizeUnit] = useState('acres');
  const [organicCertified, setOrganicCertified] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const { register, registerFarmer, requestOtp } = useAuth();

  const handleRequestOtp = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await requestOtp(email);
      Alert.alert('Success', 'OTP sent to your email address');
      setStep('otp');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = () => {
    if (!otp) {
      setError('Please enter the OTP');
      return;
    }
    setStep(userType === 'farmer' ? 'farmer' : 'user');
  };

  const handleUserRegister = async () => {
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(email, name, password, otp);
      Alert.alert('Success', 'Registration successful! You are now logged in.');
      // Don't call onSuccess immediately, let the AuthContext handle the navigation
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 100);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleFarmerRegister = async () => {
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await registerFarmer({
        email,
        name,
        password,
        otp,
        farmName,
        farmLocation,
        farmSize: farmSize ? parseFloat(farmSize) : undefined,
        farmSizeUnit,
        cropsGrown: [],
        organicCertified,
        phoneNumber,
        address: '',
      });
      Alert.alert('Success', 'Farmer registration successful! You are now logged in.');
      // Don't call onSuccess immediately, let the AuthContext handle the navigation
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 100);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      <View style={[styles.stepDot, step === 'type' && styles.activeStep]} />
      <View style={[styles.stepDot, step === 'otp' && styles.activeStep]} />
      <View style={[styles.stepDot, (step === 'user' || step === 'farmer') && styles.activeStep]} />
    </View>
  );

  return (
    <Modal
      visible={true}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="white" />
        <KeyboardAvoidingView 
          style={styles.content} 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Join AgriTrust</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
            {/* Step 1: Choose User Type */}
            {step === 'type' && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>I am a...</Text>
                
                <TouchableOpacity
                  style={[
                    styles.userTypeCard,
                    userType === 'user' && styles.selectedUserType
                  ]}
                  onPress={() => setUserType('user')}
                >
                  <View style={styles.radioContainer}>
                    <View style={[
                      styles.radioButton,
                      userType === 'user' && styles.radioButtonSelected
                    ]}>
                      {userType === 'user' && <View style={styles.radioButtonInner} />}
                    </View>
                    <View style={styles.userTypeInfo}>
                      <Text style={styles.userTypeTitle}>Consumer</Text>
                      <Text style={styles.userTypeDescription}>
                        I want to verify product authenticity
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.userTypeCard,
                    userType === 'farmer' && styles.selectedUserType
                  ]}
                  onPress={() => setUserType('farmer')}
                >
                  <View style={styles.radioContainer}>
                    <View style={[
                      styles.radioButton,
                      userType === 'farmer' && styles.radioButtonSelected
                    ]}>
                      {userType === 'farmer' && <View style={styles.radioButtonInner} />}
                    </View>
                    <View style={styles.userTypeInfo}>
                      <Text style={styles.userTypeTitle}>Farmer</Text>
                      <Text style={styles.userTypeDescription}>
                        I want to manage my farm and track products
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Email Address</Text>
                  <TextInput
                    style={styles.textInput}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <TouchableOpacity
                  style={[styles.submitButton, loading && styles.disabledButton]}
                  onPress={handleRequestOtp}
                  disabled={loading}
                >
                  <Text style={styles.submitButtonText}>
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Step 2: OTP Verification */}
            {step === 'otp' && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>Verify Your Email</Text>
                <Text style={styles.stepDescription}>
                  We've sent a verification code to {email}
                </Text>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Enter OTP</Text>
                  <TextInput
                    style={styles.textInput}
                    value={otp}
                    onChangeText={setOtp}
                    placeholder="Enter 6-digit OTP"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                </View>

                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleVerifyOtp}
                >
                  <Text style={styles.submitButtonText}>Verify OTP</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => setStep('type')}
                >
                  <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Step 3: User Registration */}
            {step === 'user' && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>Create Your Account</Text>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Full Name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={name}
                    onChangeText={setName}
                    placeholder="Enter your full name"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <TextInput
                    style={styles.textInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Create a password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Confirm Password</Text>
                  <TextInput
                    style={styles.textInput}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Confirm your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                  />
                </View>

                <TouchableOpacity
                  style={[styles.submitButton, loading && styles.disabledButton]}
                  onPress={handleUserRegister}
                  disabled={loading}
                >
                  <Text style={styles.submitButtonText}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Step 4: Farmer Registration */}
            {step === 'farmer' && (
              <View style={styles.stepContainer}>
                <Text style={styles.stepTitle}>Farmer Information</Text>

                <View style={styles.inputRow}>
                  <View style={[styles.inputContainer, styles.halfWidth]}>
                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                      style={styles.textInput}
                      value={name}
                      onChangeText={setName}
                      placeholder="Your name"
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>

                  <View style={[styles.inputContainer, styles.halfWidth]}>
                    <Text style={styles.label}>Phone Number</Text>
                    <TextInput
                      style={styles.textInput}
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                      placeholder="Your phone"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Farm Name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={farmName}
                    onChangeText={setFarmName}
                    placeholder="Enter your farm name"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Farm Location</Text>
                  <TextInput
                    style={styles.textInput}
                    value={farmLocation}
                    onChangeText={setFarmLocation}
                    placeholder="City, State/Province"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>

                <View style={styles.inputRow}>
                  <View style={[styles.inputContainer, styles.halfWidth]}>
                    <Text style={styles.label}>Farm Size</Text>
                    <TextInput
                      style={styles.textInput}
                      value={farmSize}
                      onChangeText={setFarmSize}
                      placeholder="Size"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                    />
                  </View>

                  <View style={[styles.inputContainer, styles.halfWidth]}>
                    <Text style={styles.label}>Unit</Text>
                    <View style={styles.pickerContainer}>
                      <TouchableOpacity
                        style={[styles.pickerOption, farmSizeUnit === 'acres' && styles.selectedPicker]}
                        onPress={() => setFarmSizeUnit('acres')}
                      >
                        <Text style={styles.pickerText}>Acres</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.pickerOption, farmSizeUnit === 'hectares' && styles.selectedPicker]}
                        onPress={() => setFarmSizeUnit('hectares')}
                      >
                        <Text style={styles.pickerText}>Hectares</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setOrganicCertified(!organicCertified)}
                >
                  <View style={[styles.checkbox, organicCertified && styles.checkedCheckbox]}>
                    {organicCertified && (
                      <Ionicons name="checkmark" size={16} color="white" />
                    )}
                  </View>
                  <Text style={styles.checkboxLabel}>Organic Certified</Text>
                </TouchableOpacity>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <TextInput
                    style={styles.textInput}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Create a password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Confirm Password</Text>
                  <TextInput
                    style={styles.textInput}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Confirm your password"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                  />
                </View>

                <TouchableOpacity
                  style={[styles.submitButton, loading && styles.disabledButton]}
                  onPress={handleFarmerRegister}
                  disabled={loading}
                >
                  <Text style={styles.submitButtonText}>
                    {loading ? 'Creating Account...' : 'Create Farmer Account'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>

          {/* Switch to Login */}
          <View style={styles.switchContainer}>
            <Text style={styles.switchText}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={onSwitchToLogin}>
              <Text style={styles.switchLink}>Login here</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const createStyles = (width: number) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: Math.max(20, width * 0.08),
    paddingVertical: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  closeButton: {
    padding: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    gap: 8,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  activeStep: {
    backgroundColor: theme.colors.primary,
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
  },
  form: {
    flex: 1,
  },
  stepContainer: {
    paddingBottom: 24,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  userTypeCard: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  selectedUserType: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryLight,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: theme.colors.primary,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
  userTypeInfo: {
    flex: 1,
  },
  userTypeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  userTypeDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
    color: '#1F2937',
  },
  pickerContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    overflow: 'hidden',
  },
  pickerOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
  },
  selectedPicker: {
    backgroundColor: theme.colors.primary,
  },
  pickerText: {
    fontSize: 14,
    color: '#374151',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  checkedCheckbox: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151',
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  backButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 24,
  },
  switchText: {
    color: '#6B7280',
    fontSize: 16,
  },
  switchLink: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
