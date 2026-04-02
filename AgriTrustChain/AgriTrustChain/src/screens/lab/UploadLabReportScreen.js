// src/screens/lab/UploadLabReportScreen.js

import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import InputField from '../../components/common/InputField';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';

export default function UploadLabReportScreen({ navigation }) {

  const [reportName, setReportName] = useState('');
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Uploaded!', 'Lab report submitted to blockchain.');
    }, 900);
  };

  return (
    <ScreenWrapper
      title="Upload Lab Report"
      showBack
      navigation={navigation}
      accentColor={colors.lab}
    >
      <View style={styles.card}>

        <InputField
          label="Report Name"
          value={reportName}
          onChangeText={setReportName}
          placeholder="e.g. Soil Analysis Q4"
        />

        <InputField
          label="Description"
          value={desc}
          onChangeText={setDesc}
          placeholder="Describe findings…"
          multiline
          numberOfLines={4}
        />

        <CustomButton
          title="Choose File"
          variant="outline"
          onPress={() =>
            Alert.alert('Picker', 'File picker opens here.')
          }
          style={{ marginBottom: 12 }}
        />

        <CustomButton
          title="Submit Report"
          onPress={submit}
          loading={loading}
          color={colors.lab}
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
});