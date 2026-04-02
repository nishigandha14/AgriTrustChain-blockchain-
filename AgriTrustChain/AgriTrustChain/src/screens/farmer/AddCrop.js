// src/screens/farmer/AddCrop.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

export default function AddCrop({ navigation }) {
  const [cropName, setCropName] = useState('');
  const [cropType, setCropType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [harvestDate, setHarvestDate] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!cropName.trim()) {
      Alert.alert('Required', 'Please enter crop name.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success 🌱', 'Crop registered on blockchain!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }, 900);
  };

  return (
    <ScreenWrapper
      title="Add New Crop"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
    >
      <View style={styles.card}>

        <Text style={styles.cardTitle}>Crop Details</Text>

        <InputField
          label="Crop Name"
          value={cropName}
          onChangeText={setCropName}
          placeholder="e.g. Basmati Rice"
        />

        <InputField
          label="Crop Type"
          value={cropType}
          onChangeText={setCropType}
          placeholder="e.g. Grain, Vegetable"
        />

        <InputField
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          placeholder="e.g. 500 kg"
          keyboardType="default"
        />

        <InputField
          label="Harvest Date"
          value={harvestDate}
          onChangeText={setHarvestDate}
          placeholder="YYYY-MM-DD"
        />

        <CustomButton
          title="Register Crop on Blockchain"
          onPress={submit}
          loading={loading}
          color={colors.farmer}
          style={{ marginTop: 8 }}
        />

      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    padding: 20,
    ...shadows.md,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 20,
  },
});