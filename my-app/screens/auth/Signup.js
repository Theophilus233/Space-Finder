import React, { useCallback, useRef, useState } from 'react';
import {
  Animated,
  TextInput,
  View,
  Text,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from '../../components/ui/LucideIcon';
import { FloatingInput } from '../../components/components/FloatingTextInput';
import { COLORS } from '../../constant/colors';



const validate = (form) => {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'First name is required';
  if (!form.lastName.trim()) errors.lastName = 'Last name is required';
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email';
  }
  if (!form.password) {
    errors.password = 'Password is required';
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  return errors;
};

export default function SignupScreen({ navigation }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', password: '', email: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const updateField = (key) => (val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async () => {
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://your-api.example.com/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.message || 'Something went wrong. Please try again.');
      }

      // Success — e.g. store token, navigate to the app
      // await AsyncStorage.setItem('token', data.token);
      navigation?.replace?.('Home');
    } catch (err) {
      setSubmitError(err.message || 'Unable to sign up right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>
        </View>

        <View style={styles.card}>
          <FloatingInput
            placeholder="First name"
            icon="user"
            value={form.firstName}
            onChangeText={updateField('firstName')}
            error={errors.firstName}
          />
          <FloatingInput
            placeholder="Last name"
            icon="user"
            value={form.lastName}
            onChangeText={updateField('lastName')}
            error={errors.lastName}
          />
          <FloatingInput
            placeholder="Email"
            type="email"
            icon="mail"
            value={form.email}
            onChangeText={updateField('email')}
            error={errors.email}
          />
          <FloatingInput
            placeholder="Password"
            type="password"

            value={form.password}
            onChangeText={updateField('password')}
            error={errors.password}
          />

          {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}

          <Pressable
            onPress={handleSubmit}
            disabled={submitting}
            style={({ pressed }) => [
              styles.signupButton,
              pressed && styles.signupButtonPressed,
              submitting && styles.signupButtonDisabled,
            ]}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.signupButtonText}>Sign Up</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => navigation?.navigate?.('SignIn')} hitSlop={8}>
            <Text style={styles.signinLink}> Sign In</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.subtext,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
  },
  inputWrapper: {
    marginBottom: 18,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 56,
    backgroundColor: '#1D2028',
  },
  leadingIcon: {
    marginRight: 10,
  },
  fieldArea: {
    flex: 1,
    justifyContent: 'center',
    height: '100%',
  },
  placeholderLabel: {
    position: 'absolute',
    left: 0,
    fontSize: 15,
  },
  textInput: {
    fontSize: 15,
    color: COLORS.text,
    paddingTop: 14,
    height: '100%',
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  submitError: {
    color: COLORS.danger,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },
  signupButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  signupButtonPressed: {
    backgroundColor: COLORS.primaryPressed,
  },
  signupButtonDisabled: {
    opacity: 0.7,
  },
  signupButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: COLORS.subtext,
    fontSize: 14,
  },
  signinLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});