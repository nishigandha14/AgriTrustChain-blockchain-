// src/screens/consumer/ConsumerDashboard.js

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function ConsumerDashboard({ navigation }) {

  const actions = [
    { label: 'Scan Product QR', emoji: '📲', route: ROUTES.QR_SCANNER, accent: colors.consumer },
    { label: 'Browse Products', emoji: '🛒', route: ROUTES.PRODUCT_DETAILS, accent: colors.consumer },
    { label: 'Give Feedback', emoji: '⭐', route: ROUTES.CONSUMER_FEEDBACK, accent: colors.accent },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.title}>Consumer Dashboard</Text>
        </View>

        {/* Banner */}
        <View style={[styles.banner, { backgroundColor: colors.consumerSurface }]}>
          <Text style={{ fontSize: 28 }}>🔒</Text>

          <View style={{ flex: 1 }}>
            <Text style={[styles.bannerTitle, { color: colors.consumer }]}>
              Blockchain Verified
            </Text>
            <Text style={styles.bannerSub}>
              Every product you scan is verified on-chain.
            </Text>
          </View>
        </View>

        {/* Actions */}
        {actions.map((a) => (
          <TouchableOpacity
            key={a.label}
            style={styles.actionCard}
            onPress={() => navigation.navigate(a.route)}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: a.accent + '20' }]}>
              <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
            </View>

            <Text style={styles.actionLabel}>{a.label}</Text>

            <Text style={[styles.arrow, { color: a.accent }]}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={{ height: 30 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },

  greeting: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '500',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 14,
  },

  bannerTitle: {
    fontSize: 15,
    fontWeight: '700',
  },

  bannerSub: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 10,
    elevation: 3,
  },

  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  actionLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  arrow: {
    fontSize: 24,
    color: colors.textMuted,
  },
});