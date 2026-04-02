// src/components/common/InputField.js
import React, { useState, memo, forwardRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet
} from 'react-native';
import { colors } from '../../theme/colors';
import { radii } from '../../theme/spacing';

const InputField = forwardRef(({
  label, value, onChangeText, placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error, hint, editable = true,
  multiline = false, numberOfLines = 1,
  leftIcon = null, rightIcon = null,
  style, containerStyle,
  returnKeyType = "next",
  onSubmitEditing,
  blurOnSubmit = false
}, ref) => {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[
        styles.wrap,
        error && styles.wrapError,
        !editable && styles.wrapDisabled,
      ]}>

        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          ref={ref}
          style={[
            styles.input,
            leftIcon && { paddingLeft: 8 },
            (rightIcon || secureTextEntry) && { paddingRight: 8 },
            multiline && {
              height: numberOfLines * 44,
              textAlignVertical: 'top',
              paddingTop: 12
            },
            style,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          multiline={multiline}

          // 🔥 STABLE INPUT SETTINGS
          blurOnSubmit={blurOnSubmit}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          autoCorrect={false}
          autoFocus={false}
        />

        {secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={() => setShowPassword(prev => !prev)}
          >
            <Text style={styles.toggle}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        )}

        {!secureTextEntry && rightIcon && (
          <View style={styles.rightIcon}>{rightIcon}</View>
        )}

      </View>

      {error && <Text style={styles.error}>{error}</Text>}
      {hint && !error && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
});

export default memo(InputField);

const styles = StyleSheet.create({
  container: { marginBottom: 16 },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },

  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    minHeight: 52,
  },

  wrapError: { borderColor: colors.error },

  wrapDisabled: {
    backgroundColor: colors.background,
    opacity: 0.7
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },

  leftIcon: { paddingLeft: 14 },
  rightIcon: { paddingRight: 14 },

  toggle: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600'
  },

  error: {
    fontSize: 11,
    color: colors.error,
    marginTop: 4,
    marginLeft: 4
  },

  hint: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 4,
    marginLeft: 4
  },
});