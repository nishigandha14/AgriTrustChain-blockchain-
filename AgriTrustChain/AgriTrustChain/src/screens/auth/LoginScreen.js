// src/screens/auth/LoginScreen.js

import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { ROUTES, ROLES } from '../../utils/constants';
import { getRoleColor } from '../../utils/helpers';
import { loginUser } from '../../services/authService';

const ROLE_LIST = [
  { role: ROLES.FARMER, emoji: '🧑‍🌾' },
  { role: ROLES.CONSUMER, emoji: '🛒' },
  { role: ROLES.ADMIN, emoji: '🛡️' },
  { role: ROLES.LAB, emoji: '🔬' },
  { role: ROLES.RETAILER, emoji: '🚚' },
];

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(ROLES.FARMER);
  const [loading, setLoading] = useState(false);

  const passwordRef = useRef(null);

  const handleLogin = useCallback(async () => {
    try {
      if (!email || !password) {
        alert("Please enter email and password");
        return;
      }

      setLoading(true);
      await loginUser(email, password);
      setLoading(false);

      navigation.replace(ROUTES.ROLE_ROUTER, { role });

    } catch (error) {
      setLoading(false);
      alert(error.response?.data?.message || "Login failed");
    }
  }, [email, password, role]);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >

        {/* 🔥 NO SCROLL (everything fits now) */}
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.logo}>🌾</Text>
            <Text style={styles.brand}>AgriTrustChain</Text>
            <Text style={styles.tagline}>
              Secure Food Supply with Trust
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.form}>

            <Text style={styles.title}>Welcome Back</Text>

            <InputField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />

            <InputField
              ref={passwordRef}
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleLogin}
            />

            {/* ROLE */}
            <Text style={styles.roleLabel}>Select Role</Text>

            <View style={styles.roleGrid}>
              {ROLE_LIST.map(({ role: r, emoji }) => {
                const color = getRoleColor(r);
                const active = role === r;

                return (
                  <TouchableOpacity
                    key={r}
                    style={[
                      styles.roleBox,
                      active && {
                        borderColor: color,
                        backgroundColor: color + '15',
                      },
                    ]}
                    onPress={() => setRole(r)}
                  >
                    <Text style={styles.roleEmoji}>{emoji}</Text>
                    <Text
                      style={[
                        styles.roleText,
                        active && { color, fontWeight: '700' },
                      ]}
                    >
                      {r}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* FORGOT */}
            <TouchableOpacity
              style={styles.forgot}
              onPress={() => navigation.navigate(ROUTES.FORGOT_PASSWORD)}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* BUTTON */}
            <CustomButton
              title="Sign In"
              onPress={handleLogin}
              loading={loading}
              size="lg"
              style={{ marginTop: 10 }}
            />

          </View>

          {/* FOOTER (NOW ALWAYS VISIBLE ✅) */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don’t have an account?
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(ROUTES.REGISTER)}
            >
              <Text style={styles.signup}> Create one</Text>
            </TouchableOpacity>
          </View>

        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'space-between', // 🔥 KEY FIX
  },

  header: {
    alignItems: 'center',
    marginTop: 10,
  },

  logo: {
    fontSize: 40,
  },

  brand: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },

  tagline: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  form: {
    gap: 8,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
  },

  roleLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },

  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  roleBox: {
    width: '48%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12, // reduced height
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  roleEmoji: {
    fontSize: 18,
    marginBottom: 4,
  },

  roleText: {
    fontSize: 12,
    color: colors.textPrimary,
  },

  forgot: {
    alignItems: 'flex-end',
  },

  forgotText: {
    fontSize: 12,
    color: colors.primary,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  footerText: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  signup: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '700',
  },
});