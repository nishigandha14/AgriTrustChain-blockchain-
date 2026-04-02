// src/screens/consumer/ProductDetails.js

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function ProductDetails({ navigation, route }) {

  const crop = route?.params?.crop || {
    name: 'Organic Basmati Rice',
    type: 'Grain',
    quantity: '2 kg',
    harvestDate: '2025-10-10',
    farmer: 'Gayatri Deshmukh',
    blockchainId: '#LED-1022'
  };

  const rows = [
    ['Product', crop.name],
    ['Type', crop.type],
    ['Quantity', crop.quantity],
    ['Harvest Date', crop.harvestDate],
    ['Farmer', crop.farmer],
    ['Blockchain ID', crop.blockchainId],
  ];

  return (
    <ScreenWrapper title="Product Details" showBack navigation={navigation} accentColor={colors.consumer}>

      {/* Hero */}
      <View style={styles.heroCard}>
        <Text style={{ fontSize: 64, marginBottom: 12 }}>🌾</Text>
        <Text style={styles.heroName}>{crop.name}</Text>

        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>✅ Blockchain Verified</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoCard}>
        {rows.map(([key, value], i) => (
          <View
            key={key}
            style={[
              styles.infoRow,
              i < rows.length - 1 && styles.rowBorder
            ]}
          >
            <Text style={styles.infoKey}>{key}</Text>
            <Text style={styles.infoVal}>{value}</Text>
          </View>
        ))}
      </View>

      {/* Button */}
      <CustomButton
        title="Give Feedback"
        onPress={() => navigation.navigate(ROUTES.CONSUMER_FEEDBACK, { crop })}
        color={colors.consumer}
        style={{ marginTop: 16 }}
      />

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    padding: 32,
    marginBottom: 16,
    borderRadius: 18,
  },

  heroName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },

  verifiedBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 99,
  },

  verifiedText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
  },

  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 3,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  infoKey: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },

  infoVal: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    maxWidth: '55%',
    textAlign: 'right',
  },
});