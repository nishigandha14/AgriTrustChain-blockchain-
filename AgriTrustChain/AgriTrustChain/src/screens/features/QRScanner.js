// src/screens/features/QRScanner.js

import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';

export default function QRScanner({ navigation }) {
  return (
    <ScreenWrapper
      title="QR Scanner"
      showBack
      navigation={navigation}
      accentColor={colors.consumer}
    >

      {/* Description */}
      <View style={styles.heroText}>
        <Text style={styles.heroSub}>
          Scan product QR to verify authenticity and trace origin.
        </Text>
      </View>

      {/* Scanner Frame */}
      <View style={styles.scanFrame}>
        <View style={styles.corner} />
        <View style={[styles.corner, styles.cornerTR]} />
        <View style={[styles.corner, styles.cornerBL]} />
        <View style={[styles.corner, styles.cornerBR]} />

        <Text style={{ fontSize: 80 }}>📷</Text>
        <Text style={styles.scannerText}>Camera preview appears here</Text>
      </View>

      {/* Buttons */}
      <CustomButton
        title="Start Scanning"
        onPress={() => Alert.alert('Scanner', 'Camera integration required.')}
        color={colors.consumer}
        style={{ marginTop: 24 }}
      />

      <CustomButton
        title="Enter Code Manually"
        variant="outline"
        onPress={() => Alert.alert('Manual', 'Manual entry coming soon.')}
        style={{ marginTop: 12 }}
      />

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  heroText: {
    marginBottom: 16,
  },

  heroSub: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
  },

  scanFrame: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 20,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    position: 'relative',
  },

  corner: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.primary,
    borderRadius: 4,
  },

  cornerTR: {
    top: 12,
    right: 12,
    borderLeftWidth: 0,
    borderRightWidth: 3,
  },

  cornerBL: {
    bottom: 12,
    left: 12,
    borderTopWidth: 0,
    borderBottomWidth: 3,
  },

  cornerBR: {
    bottom: 12,
    right: 12,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 3,
    borderBottomWidth: 3,
  },

  scannerText: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 12,
  },
});