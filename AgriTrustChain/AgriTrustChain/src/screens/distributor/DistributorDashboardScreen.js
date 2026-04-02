// src/screens/distributor/DistributorDashboardScreen.js

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function DistributorDashboardScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.greeting}>Logistics Hub</Text>
          <Text style={styles.title}>Distributor Dashboard</Text>
        </View>

        <View style={styles.statsRow}>
          {[
            ['18', 'Shipments', colors.distributor],
            ['5', 'In Transit', colors.info],
            ['13', 'Delivered', colors.success],
          ].map(([v, l, ac]) => (
            <View
              key={l}
              style={[styles.statCard, { borderTopColor: ac, borderTopWidth: 3 }]}
            >
              <Text style={[styles.statVal, { color: ac }]}>{v}</Text>
              <Text style={styles.statLbl}>{l}</Text>
            </View>
          ))}
        </View>

        {[
          { label: 'Add Transport', emoji: '🚚', route: ROUTES.ADD_TRANSPORT },
          { label: 'Update Pricing', emoji: '💰', route: ROUTES.PRICING_UPDATE },
          { label: 'Inventory', emoji: '📦', route: ROUTES.INVENTORY },
          { label: 'Help & Support', emoji: '🆘', route: ROUTES.HELP_SUPPORT },
        ].map((a) => (
          <TouchableOpacity
            key={a.label}
            style={styles.actionCard}
            onPress={() => navigation.navigate(a.route)}
          >
            <View style={[styles.actionIcon, { backgroundColor: colors.distributor + '18' }]}>
              <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
            </View>

            <Text style={styles.actionLabel}>{a.label}</Text>
            <Text style={[styles.arrow, { color: colors.distributor }]}>›</Text>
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
    elevation: 3,
    marginHorizontal: 4,
  },

  statVal: {
    fontSize: 22,
    fontWeight: '800',
  },

  statLbl: {
    fontSize: 11,
    color: colors.textMuted,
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
  },
});