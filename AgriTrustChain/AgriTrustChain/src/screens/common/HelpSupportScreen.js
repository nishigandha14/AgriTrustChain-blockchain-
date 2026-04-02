// src/screens/common/HelpSupportScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/layout/Header';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';

const FAQS = [
  { q: 'How do I add a new crop?',       a: 'Go to Farmer Dashboard → Add New Crop and fill in the details.' },
  { q: 'How does QR verification work?', a: 'Scan the product QR with your camera to view blockchain-verified supply chain data.' },
  { q: 'What is the Blockchain Ledger?', a: 'An immutable record of all crop transactions, certificates, and transfers.' },
  { q: 'How do I reset my password?',    a: 'On the Login screen tap "Forgot password?" and follow the email instructions.' },
];

export default function HelpSupportScreen({ navigation }) {
  const [msg,      setMsg]      = useState('');
  const [expanded, setExpanded] = useState(null);

  const send = () => {
    if (!msg.trim()) { Alert.alert('Empty message', 'Please type your message first.'); return; }
    Alert.alert('Sent!', 'Your message has been received. We\'ll reply within 24 hours.');
    setMsg('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Help & Support" showBack onBack={() => navigation.goBack()} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.groupLabel}>FREQUENTLY ASKED</Text>
        {FAQS.map(({ q, a }, i) => (
          <TouchableOpacity key={i} style={styles.faqCard}
            onPress={() => setExpanded(expanded === i ? null : i)} activeOpacity={0.8}>
            <View style={styles.faqHeader}>
              <Text style={styles.faqQ}>{q}</Text>
              <Text style={styles.faqChev}>{expanded === i ? '▲' : '▼'}</Text>
            </View>
            {expanded === i && <Text style={styles.faqA}>{a}</Text>}
          </TouchableOpacity>
        ))}

        <Text style={styles.groupLabel}>CONTACT US</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Send a message</Text>
          <TextInput
            style={styles.textarea}
            placeholder="Describe your issue or question…"
            placeholderTextColor={colors.textMuted}
            value={msg}
            onChangeText={setMsg}
            multiline
            numberOfLines={5}
          />
          <CustomButton title="Send Message" onPress={send} />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, paddingHorizontal: 20 },
  groupLabel: {
    fontSize: 11, fontWeight: '700', color: colors.textMuted,
    letterSpacing: 0.8, marginTop: 24, marginBottom: 10,
  },
  faqCard: {
    backgroundColor: colors.surface, borderRadius: radii.xl,
    padding: 16, marginBottom: 10, ...shadows.sm,
  },
  faqHeader:  { flexDirection: 'row', alignItems: 'center' },
  faqQ:       { flex: 1, fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  faqChev:    { fontSize: 12, color: colors.textMuted, marginLeft: 8 },
  faqA:       { fontSize: 13, color: colors.textSecondary, marginTop: 10, lineHeight: 20 },
  card:       { backgroundColor: colors.surface, borderRadius: radii.xl, padding: 20, ...shadows.sm },
  cardTitle:  { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 14 },
  textarea: {
    backgroundColor: colors.background, borderRadius: radii.lg,
    borderWidth: 1.5, borderColor: colors.border,
    padding: 14, fontSize: 14, color: colors.textPrimary,
    minHeight: 120, textAlignVertical: 'top', marginBottom: 16,
  },
});
