import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  title: string;
  body: string;
}

// Premium-gated surface — routes to the paywall. Used for cloud backup,
// collaboration, premium themes, offline maps, advanced AI planning.
export function FeatureLock({ title, body }: Props) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push('/paywall')}
      style={styles.wrap}
    >
      <View style={styles.badge}>
        <Text style={styles.lock}>✦</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={type.bodyStrong}>{title}</Text>
        <Text style={[type.caption, { marginTop: 2 }]}>{body}</Text>
      </View>
      <Text style={[type.caption, { color: palette.lavenderDeep }]}>
        Premium →
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.lavender + '30',
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.md,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: palette.lavender,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lock: { fontSize: 16, color: palette.white },
});
