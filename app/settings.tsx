import React from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Button,
  Card,
  MoodPicker,
  Screen,
  SectionHeader,
  Text,
} from '../src/components';
import { useStore } from '../src/store/useStore';
import { moodThemes } from '../src/theme/colors';
import { palette, spacing, type } from '../src/theme';

export default function Settings() {
  const router = useRouter();
  const { premium, setPremium, mood, setMood, trips, removeTrip } = useStore();

  return (
    <Screen
      title="Settings"
      subtitle="Tune the vibe"
      right={
        <Pressable onPress={() => router.back()}>
          <Text style={[type.caption, { color: palette.inkFaint }]}>
            Close
          </Text>
        </Pressable>
      }
    >
      <SectionHeader title="Travel mode" />
      <Card>
        <Text style={[type.body, { marginBottom: spacing.md }]}>
          {moodThemes[mood].emoji} {moodThemes[mood].label} — adjusts schedule
          density, reminder frequency, suggestion intensity and UI accent.
        </Text>
        <MoodPicker value={mood} onChange={setMood} />
      </Card>

      <SectionHeader title="Plan" />
      <Card>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={type.bodyStrong}>
              Driftly Premium {premium ? '· active' : '· demo toggle'}
            </Text>
            <Text style={type.caption}>
              Unlimited trips, vault, smart planning.
            </Text>
          </View>
          <Switch
            value={premium}
            onValueChange={setPremium}
            trackColor={{ true: palette.lavenderDeep }}
          />
        </View>
        {!premium ? (
          <Button
            label="See Premium"
            variant="soft"
            onPress={() => router.push('/paywall')}
          />
        ) : null}
      </Card>

      <SectionHeader title="Trips" />
      {trips.length === 0 ? (
        <Card>
          <Text style={type.body}>No trips yet.</Text>
        </Card>
      ) : (
        trips.map((t) => (
          <Card key={t.id} style={{ marginBottom: spacing.sm }}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={type.bodyStrong}>{t.title}</Text>
                <Text style={type.caption}>{t.destination}</Text>
              </View>
              <Pressable onPress={() => removeTrip(t.id)}>
                <Text style={[type.caption, { color: palette.danger }]}>
                  Delete
                </Text>
              </Pressable>
            </View>
          </Card>
        ))
      )}

      <View style={{ marginTop: spacing.xl }}>
        <Button
          label="New trip manually"
          variant="soft"
          onPress={() => router.push('/trip-form')}
        />
      </View>

      <Text
        style={[
          type.caption,
          { textAlign: 'center', marginTop: spacing.xxl },
        ]}
      >
        Driftly · a calm travel operating system. All data stored on this
        device.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
