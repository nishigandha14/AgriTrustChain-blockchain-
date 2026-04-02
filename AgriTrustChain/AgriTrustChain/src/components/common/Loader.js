// src/components/common/Loader.js
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export default function Loader({ message = 'Loading...', size = 'large', overlay = false }) {
  if (overlay) {
    return (
      <View style={styles.overlay}>
        <View style={styles.card}>
          <ActivityIndicator color={colors.primary} size={size} />
          <Text style={styles.msg}>{message}</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.primary} size={size} />
      {message ? <Text style={styles.msg}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center:  { flex:1, alignItems:'center', justifyContent:'center', padding: 24 },
  overlay: {
    ...StyleSheet.absoluteFillObject, backgroundColor:'rgba(0,0,0,0.38)',
    alignItems:'center', justifyContent:'center', zIndex: 999,
  },
  card: {
    backgroundColor:'#fff', borderRadius:16, padding:28,
    alignItems:'center', minWidth:140,
    shadowColor:'#000', shadowOffset:{width:0,height:4},
    shadowOpacity:0.15, shadowRadius:12, elevation:8,
  },
  msg: { marginTop:12, fontSize:14, color: colors.textSecondary, fontWeight:'500' },
});
