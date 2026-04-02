// src/screens/auth/RegisterScreen.js
import { registerUser } from '../../services/authService';
import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const handleRegister = useCallback(async () => {
    try {
      setLoading(true);

      if (!name || !email || !password || !confirm) {
        alert("Please fill all fields");
        setLoading(false);
        return;
      }

      if (password !== confirm) {
        alert("Passwords do not match");
        setLoading(false);
        return;
      }

      await registerUser(name, email, password);

      setLoading(false);
      alert("Registered successfully!");
      navigation.navigate(ROUTES.LOGIN);

    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.message || "Error registering user");
    }
  }, [name, email, password, confirm]);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={20}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="always"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >

          {/* Back */}
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>

          {/* HEADER CENTERED */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.sub}>
              Join the AgriTrustChain ecosystem 🌱
            </Text>
          </View>

          {/* CARD */}
          <View style={styles.card}>

            <InputField
              label="Full name"
              value={name}
              onChangeText={setName}
              placeholder="Priya Sharma"
              autoCapitalize="words"
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => emailRef.current?.focus()}
            />

            <InputField
              ref={emailRef}
              label="Email address"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => passwordRef.current?.focus()}
            />

            <InputField
              ref={passwordRef}
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Min. 8 characters"
              secureTextEntry
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => confirmRef.current?.focus()}
            />

            <InputField
              ref={confirmRef}
              label="Confirm password"
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Re-enter password"
              secureTextEntry
              returnKeyType="done"
              blurOnSubmit={false}
              onSubmitEditing={handleRegister}
            />

            <CustomButton
              title="Create Account"
              onPress={handleRegister}
              loading={loading}
              size="lg"
              style={{ marginTop: 16 }}
            />

          </View>

          {/* LOGIN LINK */}
          <View style={styles.loginRow}>
            <Text style={styles.loginPrompt}>
              Already have an account?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate(ROUTES.LOGIN)}
            >
              <Text style={styles.loginLink}> Sign in</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  back: {
    marginBottom: 10,
  },

  backText: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '600',
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
  },

  sub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    padding: 24,
    ...shadows.lg,
  },

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },

  loginPrompt: {
    fontSize: 15,
    color: colors.textSecondary,
  },

  loginLink: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '700',
  },
});