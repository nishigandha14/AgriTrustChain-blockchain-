// src/screens/features/LedgerViewer.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

const ENTRIES = [
  { id: 'LED-1023', crop: 'Organic Wheat', farmer: 'Ramesh Patil', hash: '0x9a3f...c7e1', date: 'Oct 24, 2025' },
  { id: 'LED-1022', crop: 'Basmati Rice', farmer: 'Gayatri Deshmukh', hash: '0x7b2d...a9f3', date: 'Oct 23, 2025' },
  { id: 'LED-1021', crop: 'Cotton', farmer: 'Suresh Kulkarni', hash: '0x5c1e...d8b2', date: 'Oct 22, 2025' },
  { id: 'LED-1020', crop: 'Tomato', farmer: 'Asha Bhosale', hash: '0x3f9a...e4c1', date: 'Oct 21, 2025' },
];

export default function LedgerViewer({ navigation }) {
  return (
    <ScreenWrapper
      title="Blockchain Ledger"
      showBack
      navigation={navigation}
      accentColor={colors.admin}
      scrollable={false}
    >
      <FlatList
        data={ENTRIES}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.cardHeader}>
              <View style={styles.hashBadge}>
                <Text style={styles.hashText}>🔗 {item.id}</Text>
              </View>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.crop}>{item.crop}</Text>
            <Text style={styles.farmer}>👤 {item.farmer}</Text>

            <View style={styles.hashRow}>
              <Text style={styles.hashLabel}>Hash: </Text>
              <Text style={styles.hashVal}>{item.hash}</Text>
            </View>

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
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  hashBadge: {
    backgroundColor: colors.primarySurface,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
    marginRight: 8,
  },

  hashText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },

  date: {
    fontSize: 11,
    color: colors.textMuted,
  },

  crop: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },

  farmer: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 8,
  },

  hashRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  hashLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },

  hashVal: {
    fontSize: 12,
    color: colors.info,
    fontWeight: '600',
  },
});