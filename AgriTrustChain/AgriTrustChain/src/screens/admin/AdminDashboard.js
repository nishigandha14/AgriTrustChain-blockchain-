// src/screens/admin/AdminDashboard.js

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function AdminDashboard({ navigation }) {

  const stats = [
    ['24', 'Active Farmers', colors.farmer],
    ['156', 'Products', colors.admin],
    ['8', 'Alerts', colors.error],
    ['11', 'Distributors', colors.distributor],
  ];

  const actions = [
    { label: 'Manage Stakeholders', emoji: '👥', route: ROUTES.STAKEHOLDER_MANAGEMENT },
    { label: 'Fraud Alerts', emoji: '🚨', route: ROUTES.FRAUD_ALERTS },
    { label: 'Analytics Reports', emoji: '📊', route: ROUTES.ANALYTICS_REPORTS },
    { label: 'Blockchain Ledger', emoji: '🔗', route: ROUTES.LEDGER_VIEWER },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>System Overview</Text>
            <Text style={styles.title}>Admin Dashboard</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: colors.adminSurface }]}>
            <Text style={[styles.badgeText, { color: colors.admin }]}>Admin</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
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

        <Text style={styles.sec}>QUICK ACTIONS</Text>

        {/* Actions */}
        {actions.map((a) => (
          <TouchableOpacity
            key={a.label}
            style={styles.actionCard}
            onPress={() => navigation.navigate(a.route)}
            activeOpacity={0.8}
          >
            <View style={[styles.actionIcon, { backgroundColor: colors.admin + '20' }]}>
              <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
            </View>

            <Text style={styles.actionLabel}>{a.label}</Text>

            <Text style={[styles.arrow, { color: colors.admin }]}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.sec}>SYSTEM STATUS</Text>

        {/* Status */}
        <View style={styles.statusCard}>
          {[
            ['Blockchain Network', 'Online'],
            ['Database', 'Connected'],
            ['API Services', 'Running'],
          ].map(([label, status], i, arr) => (
            <View
              key={label}
              style={[styles.statusRow, i < arr.length - 1 && styles.rowBorder]}
            >
              <View style={styles.dot} />
              <Text style={styles.statusLabel}>{label}</Text>

              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{status}</Text>
              </View>
            </View>
          ))}
        </View>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  greeting: {
    fontSize: 13,
    color: colors.textMuted,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 99,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
  },

  statCard: {
    width: '48%',
    margin: '1%',
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    elevation: 3,
  },

  statVal: {
    fontSize: 22,
    fontWeight: '800',
  },

  statLbl: {
    fontSize: 11,
    color: colors.textMuted,
  },

  sec: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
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
  },

  arrow: {
    fontSize: 24,
  },

  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    elevation: 3,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    marginRight: 12,
  },

  statusLabel: {
    flex: 1,
  },

  statusBadge: {
    backgroundColor: colors.successSurface,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },

  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});