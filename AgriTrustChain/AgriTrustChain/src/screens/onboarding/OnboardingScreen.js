// src/screens/onboarding/OnboardingScreen.js
import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../../components/common/CustomButton';
import { colors } from '../../theme/colors';
import { radii } from '../../theme/spacing';
import { ROUTES } from '../../utils/constants';

const { width } = Dimensions.get('window');
const SLIDES = [
  { id:'1', emoji:'🌱', title:'Grow With Confidence',  sub:'Register crops, upload certs, and track every harvest on an immutable blockchain.', accent: colors.farmer },
  { id:'2', emoji:'🔍', title:'Full Transparency',     sub:'Consumers scan a QR code to instantly verify product origin and quality reports.',  accent: colors.consumer },
  { id:'3', emoji:'🛡️', title:'AI-Powered Trust',      sub:'Fraud detection, price insights, and anomaly alerts keep the ecosystem honest.',   accent: colors.admin },
];

export default function OnboardingScreen({ navigation }) {
  const [idx, setIdx] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatRef  = useRef(null);

  const goNext = () => {
    if (idx < SLIDES.length - 1) flatRef.current?.scrollToIndex({ index: idx + 1 });
    else navigation.replace(ROUTES.LOGIN);
  };

  const ac = SLIDES[idx].accent;

  return (
    <SafeAreaView style={styles.safe}>
      <Animated.FlatList
        ref={flatRef}
        data={SLIDES}
        horizontal pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={i => i.id}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        onMomentumScrollEnd={e => setIdx(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.emojiCircle, { backgroundColor: item.accent + '20', borderColor: item.accent + '40' }]}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={[styles.slideTitle, { color: item.accent }]}>{item.title}</Text>
            <Text style={styles.slideSub}>{item.sub}</Text>
          </View>
        )}
      />

      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => {
          const dotW = scrollX.interpolate({ inputRange: [(i-1)*width, i*width, (i+1)*width], outputRange: [8, 24, 8], extrapolate: 'clamp' });
          const op   = scrollX.interpolate({ inputRange: [(i-1)*width, i*width, (i+1)*width], outputRange: [0.35, 1, 0.35], extrapolate: 'clamp' });
          return <Animated.View key={i} style={[styles.dot, { width: dotW, opacity: op, backgroundColor: ac }]} />;
        })}
      </View>

      <View style={styles.footer}>
        {idx < SLIDES.length - 1 && (
          <TouchableOpacity onPress={() => navigation.replace(ROUTES.LOGIN)}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        )}
    <CustomButton
  title={idx === SLIDES.length - 1 ? 'Get Started' : 'Next'}
  onPress={goNext}
  style={idx === SLIDES.length - 1 ? {} : { flex: 1 }}
  color={ac}
/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  slide: {
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 36, paddingTop: 60,
  },
  emojiCircle: {
    width: 140, height: 140, borderRadius: 70,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 40, borderWidth: 2,
  },
  emoji:      { fontSize: 64 },
  slideTitle: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 16, letterSpacing: -0.5 },
  slideSub:   { fontSize: 15, color: colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  dotsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 24 },
  dot: { height: 8, borderRadius: 4 },
  footer: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 24, paddingBottom: 40, gap: 16,
  },
  skip: { fontSize: 15, color: colors.textMuted, fontWeight: '500' },
});
