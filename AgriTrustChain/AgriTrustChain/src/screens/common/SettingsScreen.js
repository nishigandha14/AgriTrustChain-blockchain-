// src/screens/common/SettingsScreen.js

import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/layout/Header';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

export default function SettingsScreen({ navigation }) {
  const [notifs, setNotifs] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [autoSync, setAutoSync] = useState(true);

  const TOGGLES = [
    { label: 'Push Notifications', sub: 'Alerts and updates', value: notifs, onChange: setNotifs },
    { label: 'Dark Mode', sub: 'Switch theme', value: darkMode, onChange: setDarkMode },
    { label: 'Biometric Login', sub: 'Face ID / Touch ID', value: biometric, onChange: setBiometric },
    { label: 'Auto Sync', sub: 'Sync in background', value: autoSync, onChange: setAutoSync },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Settings" showBack onBack={() => navigation.goBack()} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.groupLabel}>PREFERENCES</Text>

        <View style={styles.card}>
          {TOGGLES.map(({ label, sub, value, onChange }, i) => (
            <View
              key={label}
              style={[
                styles.row,
                i < TOGGLES.length - 1 && styles.rowBorder
              ]}
            >
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>{label}</Text>
                <Text style={styles.rowSub}>{sub}</Text>
              </View>

              <Switch
                value={value}
                onValueChange={onChange}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#fff"
              />
            </View>
          ))}
        </View>

        <Text style={styles.groupLabel}>ACCOUNT</Text>

        <View style={styles.card}>
          {['Change Password', 'Linked Accounts', 'Data & Privacy'].map((label, i, arr) => (
            <TouchableOpacity
              key={label}
              style={[
                styles.row,
                i < arr.length - 1 && styles.rowBorder
              ]}
              onPress={() => Alert.alert(label)}
            >
              <Text style={styles.rowLabel}>{label}</Text>
              <Text style={styles.rowArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => Alert.alert('Logout', 'Logged out successfully.')}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },

  groupLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginTop: 24,
    marginBottom: 10,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    overflow: 'hidden',
    ...shadows.sm,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    minHeight: 60,
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  rowText: {
    flex: 1,
  },

  rowLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textPrimary,
  },

  rowSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },

  rowArrow: {
    fontSize: 22,
    color: colors.textMuted,
  },

  logoutBtn: {
    marginTop: 24,
    backgroundColor: colors.errorSurface,
    borderRadius: radii.xl,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.error + '40',
  },

  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.error,
  },
});