// src/navigation/RoleRouter.js

import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { ROLE_ROUTES } from '../utils/constants';

export default function RoleRouter({ route, navigation }) {
  const { role } = route.params || {};

  useEffect(() => {
    const target = ROLE_ROUTES[role];
    const timer = setTimeout(() => {
      navigation.replace(target || 'Home');
    }, 700);

    return () => clearTimeout(timer);
  }, [role]);

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌾</Text>
      <Text style={styles.text}>Setting up your dashboard…</Text>

      <ActivityIndicator
        color={colors.primary}
        size="large"
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 52,
    marginBottom: 16,
  },

  text: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});