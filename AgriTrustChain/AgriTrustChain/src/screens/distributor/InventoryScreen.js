// src/screens/distributor/InventoryScreen.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

export default function InventoryScreen({ navigation }) {

  const DATA = [
    { id:'1', item:'Urea Fertilizer', stock: 120, unit:'kg' },
    { id:'2', item:'DAP Fertilizer', stock: 85, unit:'kg' },
    { id:'3', item:'Pesticide A1', stock: 40, unit:'litres' },
    { id:'4', item:'Organic Seeds Pack', stock: 200, unit:'pcs' },
  ];

  const pct = (s) => Math.min(100, (s / 200) * 100);

  return (
    <ScreenWrapper
      title="Inventory"
      showBack
      navigation={navigation}
      accentColor={colors.distributor}
      scrollable={false}
    >
      <FlatList
        data={DATA}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.cardRow}>
              <Text style={styles.item}>{item.item}</Text>
              <Text style={styles.stock}>
                {item.stock} {item.unit}
              </Text>
            </View>

            <View style={styles.bar}>
              <View
                style={[
                  styles.fill,
                  {
                    width: pct(item.stock) + '%',
                    backgroundColor:
                      item.stock < 50 ? colors.error : colors.success,
                  },
                ]}
              />
            </View>

            <Text style={styles.pctText}>
              {pct(item.stock).toFixed(0)}% capacity
            </Text>

          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 20,
    marginBottom: 16,
    ...shadows.sm,
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  item: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  stock: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.distributor,
  },

  bar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginTop: 8,
    marginBottom: 4,
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 3,
  },

  pctText: {
    fontSize: 11,
    color: colors.textMuted,
  },
});