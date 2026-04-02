// src/screens/common/HomeScreen.js

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES, ROLES } from '../../utils/constants';
import { getRoleColor } from '../../utils/helpers';

const ROLE_META = [
  { role: ROLES.FARMER, emoji: '🧑‍🌾', label: 'Farmer' },
  { role: ROLES.CONSUMER, emoji: '🛒', label: 'Consumer' },
  { role: ROLES.ADMIN, emoji: '🛡️', label: 'Admin' },
  { role: ROLES.LAB, emoji: '🔬', label: 'Lab' },
  { role: ROLES.RETAILER, emoji: '🚚', label: 'Distributor' },
];

export default function HomeScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState(null);

  const handleLaunch = () => {
    if (!selectedRole) {
      Alert.alert('Select a Role', 'Please pick your role to continue.');
      return;
    }
    navigation.navigate(ROUTES.ROLE_ROUTER, { role: selectedRole });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>🌾</Text>
          <Text style={styles.heroTitle}>AgriTrustChain</Text>
          <Text style={styles.heroSub}>Blockchain-powered supply chain trust</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SELECT YOUR ROLE</Text>

          <View style={styles.rolesGrid}>
            {ROLE_META.map(({ role, emoji, label }) => {
              const active = selectedRole === role;
              const ac = getRoleColor(role);

              return (
                <TouchableOpacity
                  key={role}
                  style={[
                    styles.roleCard,
                    active && {
                      borderColor: ac,
                      borderWidth: 2,
                      backgroundColor: ac + '12',
                    },
                  ]}
                  onPress={() => setSelectedRole(role)}
                >
                  <Text style={styles.roleEmoji}>{emoji}</Text>
                  <Text style={[styles.roleLabel, active && { color: ac, fontWeight: '700' }]}>
                    {label}
                  </Text>
                  {active && <View style={[styles.activeDot, { backgroundColor: ac }]} />}
                </TouchableOpacity>
              );
            })}
          </View>

          <CustomButton
            title="Go to Dashboard →"
            onPress={handleLaunch}
            style={{ marginTop: 20 }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>

          {[
            { label: 'View AI Alerts', emoji: '🤖', route: ROUTES.AI_ALERTS, color: colors.admin },
            { label: 'Fraud Alerts', emoji: '🚨', route: ROUTES.FRAUD_ALERTS, color: colors.error },
            { label: 'Blockchain Ledger', emoji: '🔗', route: ROUTES.LEDGER_VIEWER, color: colors.info },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionRow}
              onPress={() => navigation.navigate(a.route)}
            >
              <View style={[styles.actionIcon, { backgroundColor: a.color + '18' }]}>
                <Text style={{ fontSize: 20 }}>{a.emoji}</Text>
              </View>

              <Text style={styles.actionLabel}>{a.label}</Text>
              <Text style={[styles.actionArrow, { color: a.color }]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 32 }} />

      </ScrollView>
    </SafeAreaView>
  );
}