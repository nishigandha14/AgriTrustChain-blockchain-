// src/screens/consumer/ConsumerFeedback.js

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';

export default function ConsumerFeedback({ navigation }) {

  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const submit = () => {
    if (!name.trim() || !comment.trim()) {
      Alert.alert('Required', 'Please fill in all fields.');
      return;
    }

    Alert.alert('Thanks!', 'Your feedback has been submitted.', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <ScreenWrapper title="Give Feedback" showBack navigation={navigation} accentColor={colors.consumer}>

      <View style={styles.card}>

        {/* Rating */}
        <Text style={styles.ratingLabel}>Your Rating</Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((s) => (
            <TouchableOpacity key={s} onPress={() => setRating(s)}>
              <Text
                style={{
                  fontSize: 32,
                  color: s <= rating ? colors.accent : colors.border,
                }}
              >
                ★
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Inputs */}
        <InputField
          label="Your Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
        />

        <InputField
          label="Your Feedback"
          value={comment}
          onChangeText={setComment}
          placeholder="Write your review…"
          multiline
          numberOfLines={4}
        />

        {/* Submit */}
        <CustomButton
          title="Submit Feedback"
          onPress={submit}
          color={colors.consumer}
        />

      </View>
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

  ratingLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },

  starsRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
});