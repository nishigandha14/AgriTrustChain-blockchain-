// src/screens/admin/AnalyticsReports.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

export default function AnalyticsReports({ navigation }) {

  const reports = [
    { title: 'Crop Performance', sub: 'Yield vs Time', emoji: '🌾' },
    { title: 'Sales Overview', sub: 'Revenue by crop', emoji: '💰' },
    { title: 'Regional Insights', sub: 'State-wise stats', emoji: '🗺️' },
  ];

  return (
    <ScreenWrapper
      title="Analytics"
      showBack
      navigation={navigation}
      accentColor={colors.admin}
    >

      {reports.map(({ title, sub, emoji }) => (
        <View key={title} style={styles.card}>

          <View style={styles.cardHeader}>
            <View style={styles.cardIcon}>
              <Text style={{ fontSize: 22 }}>{emoji}</Text>
            </View>

            <View>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.cardSub}>{sub}</Text>
            </View>
          </View>

          <View style={styles.chartPlaceholder}>
            <Text style={styles.chartText}>📈 Chart renders here</Text>
          </View>

        </View>
      ))}

      <TouchableOpacity
        style={styles.downloadBtn}
        onPress={() => Alert.alert('Download', 'Report downloaded.')}
      >
        <Text style={styles.downloadText}>⬇️ Download Full Report</Text>
      </TouchableOpacity>

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  cardSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  chartPlaceholder: {
    backgroundColor: colors.background,
    borderRadius: 10,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chartText: {
    fontSize: 13,
    color: colors.textMuted,
  },

  downloadBtn: {
    backgroundColor: colors.primarySurface,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },

  downloadText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
});