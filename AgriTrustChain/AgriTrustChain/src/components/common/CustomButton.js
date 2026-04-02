// src/components/common/CustomButton.js
import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { radii, shadows } from '../../theme/spacing';

export default function CustomButton({
  title, onPress,
  color,
  variant = 'primary',   // 'primary' | 'outline' | 'ghost' | 'danger'
  size  = 'md',          // 'sm' | 'md' | 'lg'
  loading = false,
  disabled = false,
  icon = null,
  style, textStyle,
}) {
  const bg = color || (variant === 'primary' ? colors.primary
    : variant === 'danger'  ? colors.error
    : 'transparent');

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[`size_${size}`],
        { backgroundColor: bg },
        variant === 'outline' && styles.outline,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.78}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? colors.primary : '#fff'} size="small" />
      ) : (
        <View style={styles.row}>
          {icon && <View style={styles.iconWrap}>{icon}</View>}
          <Text style={[
            styles.label,
            variant === 'outline' && { color: colors.primary },
            variant === 'ghost'   && { color: colors.primary },
            textStyle,
          ]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xl, alignItems: 'center', justifyContent: 'center',
    width: '100%', ...shadows.md,
  },
  size_sm: { paddingVertical: 10, paddingHorizontal: 16, minHeight: 38 },
  size_md: { paddingVertical: 14, paddingHorizontal: 20, minHeight: 50 },
  size_lg: { paddingVertical: 17, paddingHorizontal: 24, minHeight: 56 },
  outline: {
    backgroundColor: 'transparent', borderWidth: 1.5,
    borderColor: colors.primary, shadowOpacity: 0,
  },
  disabled: { opacity: 0.45 },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: { marginRight: 8 },
  label: { fontSize: 15, fontWeight: '600', color: '#fff', letterSpacing: 0.2 },
});
