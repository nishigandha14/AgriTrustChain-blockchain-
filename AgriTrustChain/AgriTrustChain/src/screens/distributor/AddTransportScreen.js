// src/screens/distributor/AddTransportScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, FlatList, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenWrapper  from '../../components/layout/ScreenWrapper';
import InputField     from '../../components/common/InputField';
import CustomButton   from '../../components/common/CustomButton';
import { colors }   from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

export default function AddTransportScreen({ navigation, route }) {

  const [vehicle, setVehicle] = useState('');
  const [driver,  setDriver]  = useState('');
  const [phone,   setPhone]   = useState('');
  const [loading, setLoading] = useState(false);
  const save = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); Alert.alert('Saved!', 'Transport details recorded.'); }, 900);
  };
  return (
    <ScreenWrapper title="Add Transport" showBack navigation={navigation} accentColor={colors.distributor}>
      <View style={styles.card}>
        <InputField label="Vehicle Number" value={vehicle} onChangeText={setVehicle} placeholder="e.g. MH12 AB 1234" autoCapitalize="characters" />
        <InputField label="Driver Name"    value={driver}  onChangeText={setDriver}  placeholder="Full name" autoCapitalize="words" />
        <InputField label="Contact Number" value={phone}   onChangeText={setPhone}   placeholder="10-digit number" keyboardType="phone-pad" />
        <CustomButton title="Save Transport Details" onPress={save} loading={loading} color={colors.distributor} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16 },
  greeting: { fontSize: 13, color: colors.textMuted, fontWeight: '500' },
  title:    { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  badge:    { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99 },
  badgeText:{ fontSize: 12, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 8 },
  statCard: { flex: 1, backgroundColor: colors.surface, borderRadius: 18, padding: 16, alignItems: 'center', shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  statVal:  { fontSize: 22, fontWeight: '800', marginBottom: 2 },
  statLbl:  { fontSize: 11, color: colors.textMuted, fontWeight: '600', textAlign: 'center' },
  statsGrid:{ flexDirection:'row', flexWrap:'wrap', gap:12, paddingHorizontal:20, marginBottom:8 },
  sec: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 0.8, paddingHorizontal: 20, marginTop: 20, marginBottom: 12 },
  actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 18, padding: 16, marginHorizontal: 20, marginBottom: 10, shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  actionIcon: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  actionLabel:{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  arrow:      { fontSize: 24, fontWeight: '300', color: colors.textMuted },
  statusCard: { backgroundColor: colors.surface, borderRadius: 18, marginHorizontal: 20, paddingHorizontal: 16, shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3, marginBottom: 16 },
  statusRow:  { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  rowBorder:  { borderBottomWidth: 1, borderBottomColor: colors.border },
  dot:        { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.success, marginRight: 12 },
  statusLabel:{ flex: 1, fontSize: 14, fontWeight: '500', color: colors.textPrimary },
  statusBadge:{ backgroundColor: colors.successSurface, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99 },
  statusBadgeText:{ fontSize: 11, fontWeight: '700', color: colors.success },
  card:        { backgroundColor: colors.surface, borderRadius: 18, padding: 20, marginBottom: 16, shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  cardHeader:  { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardIcon:    { width: 44, height: 44, borderRadius: 10, backgroundColor: colors.primarySurface, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardTitle:   { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  cardSub:     { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  chartPlaceholder: { backgroundColor: colors.background, borderRadius: 10, height: 80, alignItems: 'center', justifyContent: 'center' },
  chartText:   { fontSize: 13, color: colors.textMuted },
  downloadBtn: { backgroundColor: colors.primarySurface, borderRadius: 18, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  downloadText:{ fontSize: 15, fontWeight: '700', color: colors.primary },
  actRow:      { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  actDot:      { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.admin, marginRight: 12 },
  actText:     { flex: 1, fontSize: 13, color: colors.textPrimary },
  actDate:     { fontSize: 11, color: colors.textMuted },
  banner:      { flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, marginBottom: 16, padding: 16, borderRadius: 14 },
  bannerTitle: { fontSize: 15, fontWeight: '700' },
  bannerSub:   { fontSize: 12, color: colors.textSecondary },
  heroCard:    { backgroundColor: colors.primaryDark, alignItems: 'center', padding: 32, marginBottom: 16, borderRadius: 18 },
  heroName:    { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 8 },
  verifiedBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 4, borderRadius: 99 },
  verifiedText:  { fontSize: 13, fontWeight: '700', color: '#fff' },
  infoCard:    { backgroundColor: colors.surface, borderRadius: 18, overflow: 'hidden', shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  infoRow:     { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  infoKey:     { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  infoVal:     { fontSize: 13, fontWeight: '700', color: colors.textPrimary, maxWidth: '55%', textAlign: 'right' },
  ratingLabel: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 10 },
  starsRow:    { flexDirection: 'row', gap: 4, marginBottom: 20 },
  uploadBox:   { backgroundColor: colors.background, borderRadius: 14, paddingVertical: 32, alignItems: 'center', marginBottom: 16, borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed' },
  uploadTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginTop: 8 },
  uploadSub:   { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  item:  { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  stock: { fontSize: 14, fontWeight: '700', color: colors.distributor },
  bar:   { height: 6, backgroundColor: colors.border, borderRadius: 3, marginTop: 8, marginBottom: 4, overflow: 'hidden' },
  fill:  { height: '100%', borderRadius: 3 },
  pctText: { fontSize: 11, color: colors.textMuted },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
