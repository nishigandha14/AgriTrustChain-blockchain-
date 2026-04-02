// src/screens/farmer/CropList.js

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

const CROPS = [
  { id:'1', name:'Wheat',        type:'Cereal',    quantity:'500 kg', harvestDate:'2025-11-15', emoji:'🌾' },
  { id:'2', name:'Tomato',       type:'Vegetable', quantity:'300 kg', harvestDate:'2025-12-05', emoji:'🍅' },
  { id:'3', name:'Basmati Rice', type:'Grain',     quantity:'200 kg', harvestDate:'2025-10-10', emoji:'🍚' },
  { id:'4', name:'Cotton',       type:'Fibre',     quantity:'800 kg', harvestDate:'2026-01-20', emoji:'🌿' },
];

export default function CropList({ navigation }) {
  return (
    <ScreenWrapper
      title="My Crops"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
      scrollable={false}
    >
      <FlatList
        data={CROPS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(ROUTES.PRODUCT_DETAILS, { crop: item })
            }
          >
            <View style={styles.emojiBox}>
              <Text style={{ fontSize: 28 }}>{item.emoji}</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.type} · {item.quantity}
              </Text>
              <Text style={styles.date}>
                Harvest: {item.harvestDate}
              </Text>
            </View>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>Active</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 16,
    marginBottom: 12,
    ...shadows.sm,
  },

  emojiBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.farmerSurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  info: { flex: 1 },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  meta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  date: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },

  badge: {
    backgroundColor: colors.successSurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.full,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.success,
  },
});