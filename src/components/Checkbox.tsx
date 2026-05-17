import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  label: string;
  checked: boolean;
  onToggle: () => void;
  accent?: string;
}

export function Checkbox({ label, checked, onToggle, accent = palette.sageDeep }: Props) {
  return (
    <Pressable onPress={onToggle} style={styles.row}>
      <View
        style={[
          styles.box,
          checked
            ? { backgroundColor: accent, borderColor: accent }
            : { borderColor: palette.line },
        ]}
      >
        {checked ? <Text style={styles.tick}>✓</Text> : null}
      </View>
      <Text
        style={[
          type.bodyStrong,
          checked && {
            color: palette.inkFaint,
            textDecorationLine: 'line-through',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  box: {
    width: 26,
    height: 26,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tick: { color: palette.white, fontSize: 15, fontWeight: '700' },
});
