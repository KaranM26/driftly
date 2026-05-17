import React from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { palette, radius, softShadow, spacing } from '../theme';

interface Props {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  tone?: 'plain' | 'tinted';
  tint?: string;
}

export function Card({ children, onPress, style, tone = 'plain', tint }: Props) {
  const bg =
    tone === 'tinted' && tint ? tint + '33' : palette.white;
  const content = (
    <View style={[styles.card, { backgroundColor: bg }, style]}>{children}</View>
  );
  if (!onPress) return content;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...softShadow,
  },
});
