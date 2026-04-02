// src/components/layout/ScreenWrapper.js
import React from 'react';
import { View, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from './Header';
import { colors } from '../../theme/colors';

export default function ScreenWrapper({
  children, title, subtitle,
  showBack = false, onBack, navigation,
  scrollable = true, headerRight,
  accentColor = colors.primary,
  backgroundColor = colors.background,
  style, contentStyle,
}) {
  const handleBack = onBack || (navigation ? () => navigation.goBack() : undefined);

  const body = (
    <View style={[styles.content, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />

      {(title || showBack) && (
        <Header
          title={title} subtitle={subtitle}
          showBack={showBack} onBack={handleBack}
          right={headerRight} accentColor={accentColor}
        />
      )}

      {scrollable ? (
        <ScrollView
          style={[styles.scroll, style]}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {body}
        </ScrollView>
      ) : (
        <View style={[styles.scroll, style]}>{body}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1 },
  scroll:        { flex: 1 },
  scrollContent: { flexGrow: 1 },
  content:       { padding: 20 },
});
