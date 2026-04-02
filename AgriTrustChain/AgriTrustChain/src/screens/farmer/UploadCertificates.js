// src/screens/farmer/UploadCertificates.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';

export default function UploadCertificates({ navigation }) {

  const [loading, setLoading] = useState(false);

  const upload = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Uploaded!', 'Certificate submitted to blockchain.');
    }, 900);
  };

  return (
    <ScreenWrapper
      title="Upload Certificates"
      showBack
      navigation={navigation}
      accentColor={colors.farmer}
    >
      <View style={styles.card}>

        {/* Upload Box */}
        <View style={styles.uploadBox}>
          <Text style={{ fontSize: 56 }}>📤</Text>
          <Text style={styles.uploadTitle}>Upload Document</Text>
          <Text style={styles.uploadSub}>
            Organic certs, lab reports, quality docs
          </Text>
        </View>

        {/* Buttons */}
        <CustomButton
          title="Choose File"
          variant="outline"
          onPress={() =>
            Alert.alert('Picker', 'File picker would open here.')
          }
          style={{ marginBottom: 12 }}
        />

        <CustomButton
          title="Submit Certificate"
          onPress={upload}
          loading={loading}
          color={colors.farmer}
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

  uploadBox: {
    backgroundColor: colors.background,
    borderRadius: 14,
    paddingVertical: 32,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },

  uploadTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 8,
  },

  uploadSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
});