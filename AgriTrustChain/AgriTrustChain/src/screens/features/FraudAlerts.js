// src/screens/features/FraudAlerts.js

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

const ALERTS = [
  { id: '1', title: 'Tampered QR Code', details: 'Product ID: #AGT-1023 — Detected mismatch in certificate hash.', date: 'Oct 24, 2025', level: 'critical' },
  { id: '2', title: 'Unverified Stakeholder', details: 'Stakeholder "GreenCertify" attempted upload without valid credentials.', date: 'Oct 23, 2025', level: 'high' },
  { id: '3', title: 'Duplicate Ledger Entry', details: 'Entry #LED-998 appears twice in blockchain ledger.', date: 'Oct 22, 2025', level: 'medium' },
];

const LEVEL_COLOR = {
  critical: colors.error,
  high: '#F97316',
  medium: colors.warning,
};

export default function FraudAlerts({ navigation }) {
  return (
    <ScreenWrapper
      title="Fraud Alerts"
      showBack
      navigation={navigation}
      accentColor={colors.admin}
      scrollable={false}
    >
      <FlatList
        data={ALERTS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { borderLeftColor: LEVEL_COLOR[item.level] }]}>
            
            <View style={styles.cardHeader}>
              <View style={[styles.levelBadge, { backgroundColor: LEVEL_COLOR[item.level] + '20' }]}>
                <Text style={[styles.levelText, { color: LEVEL_COLOR[item.level] }]}>
                  {item.level.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.details}>{item.details}</Text>

            <TouchableOpacity onPress={() => Alert.alert('Investigate', item.title)}>
              <Text style={styles.action}>Investigate →</Text>
            </TouchableOpacity>

          </View>
        )}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  levelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
    marginRight: 8,
  },

  levelText: {
    fontSize: 10,
    fontWeight: '800',
  },

  date: {
    fontSize: 11,
    color: colors.textMuted,
  },

  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },

  details: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
    marginBottom: 8,
  },

  action: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '700',
  },
});