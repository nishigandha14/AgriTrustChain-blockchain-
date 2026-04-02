// src/screens/admin/StakeholderManagement.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

export default function StakeholderManagement({ navigation }) {

  const actions = [
    { label: 'Add New Stakeholder', emoji: '➕' },
    { label: 'View All Stakeholders', emoji: '👁️' },
    { label: 'Assign Roles', emoji: '🔑' },
    { label: 'Verify Credentials', emoji: '✅' },
  ];

  const activity = [
    ['Buyer "AgroMart" added', 'Oct 24'],
    ['Role updated: GreenCertify', 'Oct 23'],
    ['New lab registered', 'Oct 22'],
  ];

  return (
    <ScreenWrapper
      title="Stakeholders"
      showBack
      navigation={navigation}
      accentColor={colors.admin}
    >

      {/* Actions */}
      {actions.map((a) => (
        <TouchableOpacity
          key={a.label}
          style={styles.actionCard}
          onPress={() => Alert.alert(a.label)}
          activeOpacity={0.8}
        >
          <View style={styles.actionIcon}>
            <Text style={{ fontSize: 22 }}>{a.emoji}</Text>
          </View>

          <Text style={styles.actionLabel}>{a.label}</Text>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      {/* Activity */}
      <Text style={styles.sec}>RECENT ACTIVITY</Text>

      {activity.map(([text, date]) => (
        <View key={text} style={styles.actRow}>
          <View style={styles.actDot} />
          <Text style={styles.actText}>{text}</Text>
          <Text style={styles.actDate}>{date}</Text>
        </View>
      ))}

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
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
    color: colors.textPrimary,
  },

  arrow: {
    fontSize: 24,
    color: colors.textMuted,
  },

  actRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  actDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.admin,
    marginRight: 12,
  },

  actText: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
  },

  actDate: {
    fontSize: 11,
    color: colors.textMuted,
  },
});