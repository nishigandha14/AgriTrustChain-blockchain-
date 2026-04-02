// src/screens/consumer/ViewFeedback.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

const FEEDBACK = [
  { id: '1', name: 'Ravi Sharma', rating: 5, comment: 'Organic wheat was fresh and well-packaged. Loved the traceability feature!', date: 'Oct 24, 2025' },
  { id: '2', name: 'Anita Joshi', rating: 4, comment: 'QR code scan worked perfectly. Would love more product details.', date: 'Oct 23, 2025' },
  { id: '3', name: 'Mohit Verma', rating: 5, comment: 'Great initiative! Rice quality was excellent and delivery was smooth.', date: 'Oct 22, 2025' },
  { id: '4', name: 'Sunita Reddy', rating: 3, comment: 'Good product but certification details could be more detailed.', date: 'Oct 20, 2025' },
];

export default function ViewFeedback({ navigation }) {
  return (
    <ScreenWrapper
      title="Consumer Feedback"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
      scrollable={false}
    >
      <FlatList
        data={FEEDBACK}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            
            <View style={styles.cardHeader}>
              
              <View style={styles.avatar}>
                <Text style={{ fontSize: 18 }}>👤</Text>
              </View>

              <View style={styles.headerText}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.stars}>
                  {'★'.repeat(item.rating)}
                  {'☆'.repeat(5 - item.rating)}
                </Text>
              </View>

              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.comment}>{item.comment}</Text>
          </View>
        )}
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
    ...shadows.sm,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  headerText: {
    flex: 1,
  },

  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },

  stars: {
    fontSize: 13,
    color: colors.accent,
    marginTop: 2,
  },

  date: {
    fontSize: 11,
    color: colors.textMuted,
  },

  comment: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});