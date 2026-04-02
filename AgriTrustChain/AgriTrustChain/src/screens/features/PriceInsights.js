// src/screens/features/PriceInsights.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';

const PRICES = [
  { crop: 'Wheat', price: '₹2,150', unit: '/ quintal', trend: '+3%', up: true },
  { crop: 'Sugarcane', price: '₹3,100', unit: '/ ton', trend: '-1%', up: false },
  { crop: 'Cotton', price: '₹6,800', unit: '/ quintal', trend: '+12%', up: true },
  { crop: 'Tomato', price: '₹1,200', unit: '/ quintal', trend: '+5%', up: true },
  { crop: 'Basmati', price: '₹4,500', unit: '/ quintal', trend: '-2%', up: false },
];

export default function PriceInsights({ navigation }) {
  return (
    <ScreenWrapper
      title="Price Insights"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
      scrollable={false}
    >
      <Text style={styles.sectionLabel}>TODAY'S MARKET PRICES</Text>

      <FlatList
        data={PRICES}
        keyExtractor={(i) => i.crop}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.priceCard}>
            
            <Text style={styles.cropName}>{item.crop}</Text>

            <View style={styles.priceRight}>
              <Text style={styles.price}>
                {item.price} <Text style={styles.unit}>{item.unit}</Text>
              </Text>

              <View
                style={[
                  styles.trendBadge,
                  {
                    backgroundColor: item.up
                      ? colors.successSurface
                      : colors.errorSurface,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.trendText,
                    { color: item.up ? colors.success : colors.error },
                  ]}
                >
                  {item.up ? '▲' : '▼'} {item.trend}
                </Text>
              </View>
            </View>

          </View>
        )}
        ListFooterComponent={
          <View style={styles.chartBox}>
            <Text style={styles.chartLabel}>
              📈 Price trend chart renders here
            </Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 12,
  },

  priceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    elevation: 1,
  },

  cropName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  priceRight: {
    alignItems: 'flex-end',
  },

  price: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  unit: {
    fontSize: 11,
    color: colors.textMuted,
  },

  trendBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99,
    marginTop: 4,
  },

  trendText: {
    fontSize: 12,
    fontWeight: '700',
  },

  chartBox: {
    backgroundColor: colors.background,
    borderRadius: 14,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  chartLabel: {
    fontSize: 13,
    color: colors.textMuted,
  },
});