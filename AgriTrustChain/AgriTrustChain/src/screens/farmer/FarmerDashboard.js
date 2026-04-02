// src/screens/farmer/FarmerDashboard.js

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

const STATS = [
  { label: 'Active Crops', value: '6', accent: colors.farmer },
  { label: 'Avg Price', value: '₹42', accent: colors.accent },
  { label: 'Rating', value: '4.8', accent: colors.info },
];

const SECTIONS = [
  {
    title: 'My Crops',
    items: [
      { title: 'Add New Crop', sub: 'Register a batch', route: ROUTES.ADD_CROP, emoji: '🌱' },
      { title: 'View Crops', sub: 'Manage listings', route: ROUTES.CROP_LIST, emoji: '🌾' },
      { title: 'Upload Certificates', sub: 'Attach certifications', route: ROUTES.UPLOAD_CERTIFICATES, emoji: '📄' },
    ],
  },
  {
    title: 'Market & Insights',
    items: [
      { title: 'Price Insights', sub: 'Real-time mandi rates', route: ROUTES.PRICE_INSIGHTS, emoji: '📈' },
      { title: 'Analytics', sub: 'Yield & revenue', route: ROUTES.ANALYTICS_REPORTS, emoji: '📊' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { title: 'My Notifications', sub: 'Alerts & updates', route: ROUTES.FARMER_NOTIFICATIONS, emoji: '🔔' },
      { title: 'Consumer Feedback', sub: 'Buyer ratings', route: ROUTES.VIEW_FEEDBACK, emoji: '💬' },
    ],
  },
];

export default function FarmerDashboard({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.title}>Farmer Dashboard</Text>
          </View>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => navigation.navigate(ROUTES.PROFILE)}
          >
            <Text style={{ fontSize: 26 }}>🧑‍🌾</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          {STATS.map((s) => (
            <View
              key={s.label}
              style={[
                styles.statCard,
                { borderTopWidth: 3, borderTopColor: s.accent },
              ]}
            >
              <Text style={[styles.statVal, { color: s.accent }]}>
                {s.value}
              </Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {SECTIONS.map((sec) => (
          <View key={sec.title} style={styles.section}>
            <Text style={styles.secTitle}>{sec.title}</Text>

            {sec.items.map((item) => (
              <TouchableOpacity
                key={item.title}
                style={styles.actionCard}
                onPress={() => navigation.navigate(item.route)}
              >
                <View
                  style={[
                    styles.actionIcon,
                    { backgroundColor: colors.farmer + '18' },
                  ]}
                >
                  <Text style={{ fontSize: 22 }}>{item.emoji}</Text>
                </View>

                <View style={styles.actionText}>
                  <Text style={styles.actionTitle}>{item.title}</Text>
                  <Text style={styles.actionSub}>{item.sub}</Text>
                </View>

                <Text
                  style={[styles.actionArrow, { color: colors.farmer }]}
                >
                  ›
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <View style={{ height: 32 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    letterSpacing: -0.5,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.farmerSurface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.farmer + '40',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 8,
  },

  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 16,
    alignItems: 'center',
    ...shadows.sm,
  },

  statVal: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },

  statLabel: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
    textAlign: 'center',
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  secTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 12,
  },

  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 16,
    marginBottom: 10,
    ...shadows.sm,
  },

  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  actionText: { flex: 1 },

  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  actionSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  actionArrow: {
    fontSize: 24,
    fontWeight: '300',
  },
});