import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const OnboardingScreen: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);
  const [passwordsMatch, setPasswordsMatch] = useState(false);

  const { signIn, signUp, user } = useAuth();
  const { colors } = useTheme();

  // Validation functions
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    setEmailValid(isValid);
    return isValid;
  };

  const validatePassword = (password: string) => {
    const isValid = password.length >= 8 && 
                   /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])/.test(password);
    setPasswordValid(isValid);
    return isValid;
  };

  const checkPasswordsMatch = (pass: string, confirmPass: string) => {
    const match = pass === confirmPass && pass.length > 0;
    setPasswordsMatch(match);
    return match;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    validateEmail(text);
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (!isLogin) {
      validatePassword(text);
      checkPasswordsMatch(text, confirmPassword);
    }
  };

  const handleConfirmPasswordChange = (text: string) => {
    setConfirmPassword(text);
    checkPasswordsMatch(password, text);
  };

  const isFormValid = () => {
    if (isLogin) {
      return emailValid && password.length >= 6;
    } else {
      return emailValid && passwordValid && passwordsMatch && name.trim().length >= 2;
    }
  };

  const handleAuth = async () => {
    if (!isFormValid()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, name);
        Alert.alert('Success', 'Account created successfully!');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.welcomeText, { color: colors.text }]}>
          Welcome to Mini Shark Tank!
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Ready to pitch your ideas and learn entrepreneurship?
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Mini Shark Tank
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Learn entrepreneurship through interactive pitching
          </Text>
        </View>

        <View style={styles.form}>
          {!isLogin && (
            <TextInput
              style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              placeholder="Full Name"
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={(text) => setName(text)}
              autoCapitalize="words"
            />
          )}
          
          <TextInput
            style={[
              styles.input, 
              { 
                backgroundColor: colors.surface, 
                color: colors.text, 
                borderColor: email.length > 0 ? (emailValid ? colors.success : colors.error) : colors.border 
              }
            ]}
            placeholder="Email"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={[
              styles.input, 
              { 
                backgroundColor: colors.surface, 
                color: colors.text, 
                borderColor: !isLogin && password.length > 0 ? (passwordValid ? colors.success : colors.error) : colors.border 
              }
            ]}
            placeholder="Password"
            placeholderTextColor={colors.textSecondary}
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry={!showPassword}
          />

          {!isLogin && (
            <TextInput
              style={[
                styles.input, 
                { 
                  backgroundColor: colors.surface, 
                  color: colors.text, 
                  borderColor: confirmPassword.length > 0 ? (passwordsMatch ? colors.success : colors.error) : colors.border 
                }
              ]}
              placeholder="Confirm Password"
              placeholderTextColor={colors.textSecondary}
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              secureTextEntry={!showConfirmPassword}
            />
          )}

          {!isLogin && password.length > 0 && (
            <View style={styles.passwordRequirements}>
              <Text style={[styles.requirementTitle, { color: colors.text }]}>Password Requirements:</Text>
              <Text style={[styles.requirement, { color: password.length >= 8 ? colors.success : colors.error }]}>
                ✓ At least 8 characters
              </Text>
              <Text style={[styles.requirement, { color: /[A-Z]/.test(password) ? colors.success : colors.error }]}>
                ✓ One uppercase letter
              </Text>
              <Text style={[styles.requirement, { color: /[a-z]/.test(password) ? colors.success : colors.error }]}>
                ✓ One lowercase letter
              </Text>
              <Text style={[styles.requirement, { color: /\d/.test(password) ? colors.success : colors.error }]}>
                ✓ One number
              </Text>
              <Text style={[styles.requirement, { color: /[!@#$%^&*(),.?":{}|<>]/.test(password) ? colors.success : colors.error }]}>
                ✓ One special character
              </Text>
            </View>
          )}

          {!isLogin && confirmPassword.length > 0 && (
            <Text style={[styles.passwordMatch, { color: passwordsMatch ? colors.success : colors.error }]}>
              {passwordsMatch ? '✓ Passwords match' : '✗ Passwords don\'t match'}
            </Text>
          )}

          <TouchableOpacity
            style={[
              styles.button, 
              { 
                backgroundColor: isFormValid() ? colors.primary : colors.border,
                opacity: isFormValid() ? 1 : 0.6
              }
            ]}
            onPress={handleAuth}
            disabled={loading || !isFormValid()}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Loading...' : isLogin ? 'Sign In' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchButton}
            onPress={() => setIsLogin(!isLogin)}
          >
            <Text style={[styles.switchText, { color: colors.primary }]}>
              {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  form: {
    width: '100%',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  switchButton: {
    alignItems: 'center',
  },
  switchText: {
    fontSize: 14,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  passwordRequirements: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  requirementTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  requirement: {
    fontSize: 12,
    marginBottom: 4,
  },
  passwordMatch: {
    fontSize: 12,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default OnboardingScreen;