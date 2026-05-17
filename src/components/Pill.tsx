import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  label: string;
  active?: boolean;
  onPress?: () => void;
  color?: string;
}

export function Pill({ label, active, onPress, color = palette.dustyBlue }: Props) {
  const Wrapper: any = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={[
        styles.pill,
        { backgroundColor: active ? color : palette.cloudDeep },
      ]}
    >
      <Text
        style={[
          type.caption,
          { color: active ? palette.white : palette.inkSoft },
        ]}
      >
        {label}
      </Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
});
