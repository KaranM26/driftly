import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'soft' | 'ghost';
  color?: string;
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  color = palette.dustyBlueDeep,
  loading,
  disabled,
}: Props) {
  const bg =
    variant === 'primary'
      ? color
      : variant === 'soft'
      ? palette.cloudDeep
      : 'transparent';
  const fg =
    variant === 'primary' ? palette.white : palette.ink;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Text style={[type.bodyStrong, { color: fg }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
});
