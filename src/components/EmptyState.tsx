import React from 'react';
import { StyleSheet, View } from 'react-native';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  emoji: string;
  title: string;
  body: string;
  action?: React.ReactNode;
}

export function EmptyState({ emoji, title, body, action }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[type.heading, styles.center]}>{title}</Text>
      <Text style={[type.body, styles.center]}>{body}</Text>
      {action ? <View style={{ marginTop: spacing.lg }}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.xl,
    backgroundColor: palette.white,
    borderRadius: radius.lg,
  },
  emoji: { fontSize: 40, marginBottom: spacing.md },
  center: { textAlign: 'center', marginTop: spacing.xs },
});
