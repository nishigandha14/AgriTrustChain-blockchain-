// src/screens/common/ProfileScreen.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

const MENU = [
  { label: 'Edit Profile', emoji: '✏️' },
  { label: 'Notifications', emoji: '🔔' },
  { label: 'Security', emoji: '🔒' },
  { label: 'Language', emoji: '🌐' },
  { label: 'Privacy Policy', emoji: '📄' },
  { label: 'Terms of Service', emoji: '📋' },
];

export default function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.heroCard}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>👤</Text>
            </View>
          </View>

          <Text style={styles.name}>Nick John</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>Lab Technician</Text>
          </View>

          <Text style={styles.email}>nick.john@agrichain.io</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[['12', 'Reports'], ['4', 'Alerts'], ['98%', 'Accuracy']].map(([v, l]) => (
            <View key={l} style={styles.statCell}>
              <Text style={styles.statValue}>{v}</Text>
              <Text style={styles.statLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <View style={styles.section}>
          {MENU.map(({ label, emoji }) => (
            <TouchableOpacity
              key={label}
              style={styles.menuRow}
              onPress={() => Alert.alert(label)}
            >
              <View style={styles.menuIcon}>
                <Text style={{ fontSize: 20 }}>{emoji}</Text>
              </View>

              <Text style={styles.menuLabel}>{label}</Text>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => Alert.alert('Logged out')}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  heroCard: {
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },

  avatarRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarEmoji: { fontSize: 42 },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },

  roleBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: radii.full,
    marginBottom: 6,
  },

  roleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
  },

  email: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    borderRadius: radii.xl,
    marginTop: -16,
    ...shadows.lg,
    overflow: 'hidden',
  },

  statCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },

  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
  },

  statLabel: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
    marginTop: 2,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 16,
    marginBottom: 10,
    ...shadows.sm,
  },

  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: colors.textPrimary,
  },

  menuArrow: {
    fontSize: 22,
    color: colors.textMuted,
  },

  logoutBtn: {
    marginHorizontal: 20,
    marginTop: 8,
    backgroundColor: colors.errorSurface,
    borderRadius: radii.xl,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.error + '40',
  },

  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.error,
  },
});