import React from 'react';
import { StyleSheet, View } from 'react-native';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  days: number;
  caption: string;
  accent?: string;
}

export function Countdown({ days, caption, accent = palette.dustyBlueDeep }: Props) {
  const label =
    days < 0 ? `${Math.abs(days)}d ago` : days === 0 ? 'Today' : `${days}`;
  return (
    <View style={[styles.box, { borderColor: accent + '55' }]}>
      <Text style={[type.display, { color: accent }]}>{label}</Text>
      <Text style={[type.caption, { marginTop: spacing.xs }]}>
        {days > 0 ? `days · ${caption}` : caption}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
});
