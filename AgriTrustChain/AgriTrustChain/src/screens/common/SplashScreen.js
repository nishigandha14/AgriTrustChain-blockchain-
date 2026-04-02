// src/screens/common/SplashScreen.js
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../../theme/colors';
import { ROUTES } from '../../utils/constants';

export default function SplashScreen({ navigation }) {
  const scale   = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const tagOp   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale,   { toValue: 1, tension: 70, friction: 6, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(tagOp, { toValue: 1, duration: 400, delay: 100, useNativeDriver: true }),
    ]).start();
    const t = setTimeout(() => navigation.replace(ROUTES.ONBOARDING), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
        <View style={styles.circle}>
          <Text style={styles.emoji}>🌾</Text>
        </View>
        <Text style={styles.brand}>AgriTrustChain</Text>
      </Animated.View>
      <Animated.Text style={[styles.tag, { opacity: tagOp }]}>
        Farm to Fork, Verified on Chain
      </Animated.Text>
      <View style={styles.dotsRow}>
        {[0,1,2].map(i => <PulseDot key={i} delay={i * 220} />)}
      </View>
    </View>
  );
}

function PulseDot({ delay }) {
  const a = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1,   duration: 500, delay, useNativeDriver: true }),
      Animated.timing(a, { toValue: 0.3, duration: 500,        useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[styles.dot, { opacity: a }]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: colors.primaryDark,
    alignItems: 'center', justifyContent: 'center',
  },
  logoWrap:  { alignItems: 'center', marginBottom: 24 },
  circle: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.25)',
    marginBottom: 20,
  },
  emoji:  { fontSize: 52 },
  brand:  { fontSize: 30, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  tag: {
    fontSize: 14, color: 'rgba(255,255,255,0.65)',
    marginBottom: 56, letterSpacing: 0.4,
  },
  dotsRow: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primaryLight },
});
