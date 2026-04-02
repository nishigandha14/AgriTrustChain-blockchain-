// src/screens/lab/LabDashboardScreen.js

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function LabDashboardScreen({ navigation }) {

  const stats = [
    ['34', 'Reports Filed', colors.lab],
    ['3', 'Pending', colors.warning],
    ['2', 'AI Alerts', colors.error],
  ];

  const actions = [
    { label: 'Upload New Report', emoji: '🧪', route: ROUTES.UPLOAD_LAB_REPORT },
    { label: 'View AI Alerts', emoji: '🤖', route: ROUTES.AI_ALERTS },
    { label: 'Inventory', emoji: '📦', route: ROUTES.INVENTORY },
    { label: 'Help & Support', emoji: '🆘', route: ROUTES.HELP_SUPPORT },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Lab Portal</Text>
          <Text style={styles.title}>Lab Dashboard</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {stats.map(([value, label, color]) => (
            <View
              key={label}
              style={[styles.statCard, { borderTopColor: color, borderTopWidth: 3 }]}
            >
              <Text style={[styles.statVal, { color }]}>{value}</Text>
              <Text style={styles.statLbl}>{label}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        {actions.map((a) => (
          <TouchableOpacity
            key={a.label}
            style={styles.actionCard}
            onPress={() => navigation.navigate(a.route)}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: colors.lab + '20' }]}>
              <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
            </View>

            <Text style={styles.actionLabel}>{a.label}</Text>

            <Text style={[styles.arrow, { color: colors.lab }]}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={{ height: 32 }} />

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

  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 8,
  },

  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    marginRight: 10,
    elevation: 3,
  },

  statVal: {
    fontSize: 22,
    fontWeight: '800',
  },

  statLbl: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
    textAlign: 'center',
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