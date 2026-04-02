// src/screens/features/PricingUpdateScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../../components/layout/ScreenWrapper';
import InputField    from '../../components/common/InputField';
import CustomButton  from '../../components/common/CustomButton';
import { colors }  from '../../theme/colors';
import { shadows, radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

export default function PricingUpdateScreen({ navigation }) {
  const [product, setProduct] = useState('');
  const [price,   setPrice]   = useState('');
  const [loading, setLoading] = useState(false);
  const save = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); Alert.alert('Updated!', 'Price updated successfully.'); }, 900);
  };
  return (
    <ScreenWrapper title="Update Pricing" showBack navigation={navigation} accentColor={colors.distributor}>
      <View style={sty.card}>
        <InputField label="Product Name" value={product} onChangeText={setProduct} placeholder="e.g. Organic Wheat" />
        <InputField label="New Price (₹)"  value={price}   onChangeText={setPrice}   placeholder="e.g. 2150" keyboardType="numeric" />
        <CustomButton title="Update Price" onPress={save} loading={loading} color={colors.distributor} />
      </View>
    </ScreenWrapper>
  );
}

const sty = StyleSheet.create({
  sectionLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 0.8, marginBottom: 12 },
  card:  { backgroundColor: colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, borderLeftWidth: 4, shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  row:   { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  severity: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  date:  { fontSize: 11, color: colors.textMuted },
  title: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  msg:   { fontSize: 13, color: colors.textSecondary, lineHeight: 19 },
  levelBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99, marginRight: 8 },
  levelText:  { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  details: { fontSize: 13, color: colors.textSecondary, lineHeight: 19, marginBottom: 8 },
  action:  { fontSize: 13, color: colors.primary, fontWeight: '700' },
  hashBadge:  { backgroundColor: colors.primarySurface, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 99, marginRight: 8 },
  hashText:   { fontSize: 12, fontWeight: '700', color: colors.primary },
  crop:       { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  farmer:     { fontSize: 13, color: colors.textSecondary, marginBottom: 8 },
  hashRow:    { flexDirection: 'row', alignItems: 'center' },
  hashLabel:  { fontSize: 12, color: colors.textMuted },
  hashVal:    { fontSize: 12, color: colors.info, fontWeight: '600', fontFamily: 'monospace' },
  scanFrame: {
    borderWidth: 2, borderColor: colors.border, borderRadius: 20,
    height: 260, alignItems: 'center', justifyContent: 'center',
    marginVertical: 8, position: 'relative',
  },
  corner: { position:'absolute', top:12, left:12, width:24, height:24, borderTopWidth:3, borderLeftWidth:3, borderColor: colors.primary, borderRadius:4 },
  cornerTR: { top:12, left:undefined, right:12, borderLeftWidth:0, borderRightWidth:3 },
  cornerBL: { top:undefined, bottom:12, left:12, borderTopWidth:0, borderBottomWidth:3 },
  cornerBR: { top:undefined, bottom:12, left:undefined, right:12, borderTopWidth:0, borderLeftWidth:0, borderRightWidth:3, borderBottomWidth:3 },
  scannerText: { fontSize: 13, color: colors.textMuted, marginTop: 12 },
  heroText: { marginBottom: 16 },
  heroSub:  { fontSize: 14, color: colors.textSecondary, textAlign: 'center', lineHeight: 21 },
  priceCard:   { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 14, padding: 16, marginBottom: 10, shadowColor:'#000', shadowOffset:{width:0,height:1}, shadowOpacity:0.05, shadowRadius:3, elevation:1 },
  cropName:    { flex: 1, fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  priceRight:  { alignItems: 'flex-end', gap: 4 },
  price:       { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  unit:        { fontSize: 11, fontWeight: '400', color: colors.textMuted },
  trendBadge:  { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  trendText:   { fontSize: 12, fontWeight: '700' },
  chartBox:    { backgroundColor: colors.background, borderRadius: 14, height: 100, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  chartLabel:  { fontSize: 13, color: colors.textMuted },
  card2: { backgroundColor: colors.surface, borderRadius: 18, padding: 20, shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
});
