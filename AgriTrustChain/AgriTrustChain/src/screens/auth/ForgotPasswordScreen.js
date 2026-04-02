// src/screens/auth/ForgotPasswordScreen.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>‹ Back to Login</Text>
        </TouchableOpacity>

        <View style={styles.iconWrap}>
          <Text style={{ fontSize: 40 }}>🔑</Text>
        </View>

        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.sub}>
          Enter your registered email and we'll send a reset link.
        </Text>

        {sent ? (
          <View style={styles.sentCard}>

            <Text style={{ fontSize: 48, marginBottom: 12 }}>✉️</Text>

            <Text style={styles.sentTitle}>Check your inbox</Text>
            <Text style={styles.sentSub}>
              Reset link sent to {email || 'your email'}.
            </Text>

            <CustomButton
              title="Back to Login"
              variant="outline"
              onPress={() => navigation.navigate(ROUTES.LOGIN)}
              style={{ marginTop: 20 }}
            />

          </View>
        ) : (
          <View style={styles.card}>

            <InputField
              label="Email address"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
            />

            <CustomButton
              title="Send Reset Link"
              onPress={handleReset}
              loading={loading}
              size="lg"
            />

          </View>
        )}

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  back: {
    marginBottom: 32,
  },

  backText: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '600',
  },

  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 8,
  },

  sub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 28,
    lineHeight: 21,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    padding: 24,
    ...shadows.lg,
  },

  sentCard: {
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    padding: 28,
    alignItems: 'center',
    ...shadows.lg,
  },

  sentTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },

  sentSub: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
  },
});