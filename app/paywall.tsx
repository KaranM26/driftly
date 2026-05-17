import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Card, Screen, Text } from '../src/components';
import { useStore } from '../src/store/useStore';
import { palette, radius, spacing, type } from '../src/theme';

const PERKS = [
  '♾️  Unlimited trips',
  '🪄  AI smart planning',
  '🗄️  Encrypted document vault',
  '👥  Collaborative trip planning',
  '🎨  Premium calm themes',
  '🗺️  Offline maps',
  '🌿  Smart comfort suggestions',
];

export default function Paywall() {
  const router = useRouter();
  const setPremium = useStore((s) => s.setPremium);
  const [plan, setPlan] = useState<'year' | 'month'>('year');

  const unlock = () => {
    // Demo only — no real payment processing in the MVP.
    setPremium(true);
    router.back();
  };

  return (
    <Screen
      title="Driftly Premium"
      subtitle="Travel without mental clutter — fully unlocked."
      right={
        <Pressable onPress={() => router.back()}>
          <Text style={[type.caption, { color: palette.inkFaint }]}>
            Close
          </Text>
        </Pressable>
      }
    >
      <Card tone="tinted" tint={palette.lavender}>
        {PERKS.map((p) => (
          <Text
            key={p}
            style={[type.bodyStrong, { marginVertical: spacing.xs }]}
          >
            {p}
          </Text>
        ))}
      </Card>

      <View style={styles.plans}>
        <Pressable
          onPress={() => setPlan('year')}
          style={[
            styles.plan,
            plan === 'year' && { borderColor: palette.lavenderDeep },
          ]}
        >
          <Text style={type.micro}>BEST VALUE</Text>
          <Text style={type.title}>€39<Text style={type.body}> /year</Text></Text>
          <Text style={type.caption}>≈ €3.25 / month</Text>
        </Pressable>
        <Pressable
          onPress={() => setPlan('month')}
          style={[
            styles.plan,
            plan === 'month' && { borderColor: palette.lavenderDeep },
          ]}
        >
          <Text style={type.micro}>FLEXIBLE</Text>
          <Text style={type.title}>
            €4.99<Text style={type.body}> /mo</Text>
          </Text>
          <Text style={type.caption}>Cancel anytime</Text>
        </Pressable>
      </View>

      <Button
        label={`Unlock ${plan === 'year' ? 'yearly' : 'monthly'} (demo)`}
        color={palette.lavenderDeep}
        onPress={unlock}
      />
      <Text
        style={[
          type.caption,
          { textAlign: 'center', marginTop: spacing.lg },
        ]}
      >
        Demo build · no real charge. Restore via Settings.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  plans: {
    flexDirection: 'row',
    gap: spacing.md,
    marginVertical: spacing.xl,
  },
  plan: {
    flex: 1,
    backgroundColor: palette.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: palette.line,
    gap: spacing.xs,
  },
});
