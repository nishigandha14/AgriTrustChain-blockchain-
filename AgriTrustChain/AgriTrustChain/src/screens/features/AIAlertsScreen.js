// src/screens/features/AIAlertsScreen.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

const ALERTS = [
  { id: '1', title: 'High Nitrogen Level', severity: 'warning', msg: 'Nitrogen levels exceeded safe threshold in batch AGT-102.', date: 'Oct 24' },
  { id: '2', title: 'Soil Moisture Low', severity: 'warning', msg: 'Below optimal moisture detected. Irrigation recommended.', date: 'Oct 23' },
  { id: '3', title: 'Temperature Spike', severity: 'error', msg: 'Unusual temperature fluctuation in Cold Chain #CC-08.', date: 'Oct 22' },
  { id: '4', title: 'Certificate Expiring', severity: 'info', msg: 'Organic certification for Wheat expires in 7 days.', date: 'Oct 21' },
];

const SEV = {
  warning: colors.warning,
  error: colors.error,
  info: colors.info,
};

export default function AIAlertsScreen({ navigation }) {
  return (
    <ScreenWrapper
      title="AI Alerts"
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
          <View style={[styles.card, { borderLeftColor: SEV[item.severity] }]}>
            
            <View style={styles.row}>
              <Text style={[styles.severity, { color: SEV[item.severity] }]}>
                {item.severity.toUpperCase()}
              </Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.msg}>{item.msg}</Text>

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

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  severity: {
    fontSize: 11,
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

  msg: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
});