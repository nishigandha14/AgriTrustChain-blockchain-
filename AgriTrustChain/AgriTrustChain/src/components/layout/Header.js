// src/components/layout/Header.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/spacing';

export default function Header({ title, subtitle, showBack, onBack, right, accentColor = colors.primary }) {
  return (
    <View style={styles.header}>
      
      <View style={styles.left}>
        {showBack && (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={onBack}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={[styles.backIcon, { color: accentColor }]}>‹</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.center}>
        {title && (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        )}
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>

      <View style={styles.right}>{right || null}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    ...shadows.sm,
    zIndex: 10,
  },

  left: { width: 40 },

  center: {
    flex: 1,
    alignItems: 'center',
  },

  right: {
    width: 40,
    alignItems: 'flex-end',
  },

  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '300',
    marginTop: -4,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },

  subtitle: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
});