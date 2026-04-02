// src/screens/farmer/FarmerNotifications.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

const NOTIFS = [
  { id: '1', title: 'New Buyer Request', msg: 'AgroMart has requested access to your crop details.', date: 'Oct 24, 2025', read: false },
  { id: '2', title: 'Certificate Approved', msg: 'Your organic certification for Basmati Rice has been verified.', date: 'Oct 23, 2025', read: false },
  { id: '3', title: 'Price Alert', msg: 'Cotton prices have increased by 12% this week.', date: 'Oct 22, 2025', read: true },
  { id: '4', title: 'New Feedback', msg: 'A consumer left 5-star feedback on your Wheat listing.', date: 'Oct 21, 2025', read: true },
];

export default function FarmerNotifications({ navigation }) {
  return (
    <ScreenWrapper
      title="Notifications"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
      scrollable={false}
    >
      <FlatList
        data={NOTIFS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.card, item.read && styles.cardRead]}>
            {!item.read && <View style={styles.unreadDot} />}

            <Text style={[styles.title, item.read && styles.titleRead]}>
              {item.title}
            </Text>

            <Text style={styles.msg}>{item.msg}</Text>
            <Text style={styles.date}>{item.date}</Text>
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
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.farmer,
    ...shadows.sm,
    position: 'relative',
  },

  cardRead: {
    borderLeftColor: colors.border,
    opacity: 0.75,
  },

  unreadDot: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.farmer,
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },

  titleRead: {
    fontWeight: '500',
    color: colors.textSecondary,
  },

  msg: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
    marginBottom: 8,
  },

  date: {
    fontSize: 11,
    color: colors.textMuted,
  },
});