import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Button,
  EmptyState,
  Screen,
  Text,
  TimelineItem,
} from '../../src/components';
import { useActiveTrip, useStore } from '../../src/store/useStore';
import { dayKey, fmtDateLong } from '../../src/lib/dates';
import { moodThemes } from '../../src/theme/colors';
import { palette, radius, spacing, type } from '../../src/theme';

export default function Timeline() {
  const router = useRouter();
  const trip = useActiveTrip();
  const { trips, items, mood, setActiveTrip } = useStore();
  const density = moodThemes[mood].density;
  const accent = moodThemes[mood].accent;

  const tripItems = trip
    ? items
        .filter((i) => i.tripId === trip.id)
        .sort((a, b) => a.start.localeCompare(b.start))
    : [];

  const days = tripItems.reduce<Record<string, typeof tripItems>>((acc, it) => {
    const k = dayKey(it.start);
    (acc[k] ??= []).push(it);
    return acc;
  }, {});
  const dayKeys = Object.keys(days).sort();

  return (
    <Screen title="Timeline" subtitle={trip?.title ?? 'Your journey, in order'}>
      {trips.length > 1 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.switcher}
        >
          {trips.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setActiveTrip(t.id)}
              style={[
                styles.tripChip,
                {
                  backgroundColor:
                    t.id === trip?.id ? accent : palette.white,
                },
              ]}
            >
              <Text
                style={[
                  type.caption,
                  {
                    color:
                      t.id === trip?.id ? palette.white : palette.inkSoft,
                  },
                ]}
              >
                {t.destination || t.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      {!trip || tripItems.length === 0 ? (
        <EmptyState
          emoji="🗓️"
          title="An empty, calm calendar"
          body="Import a booking and Driftly arranges it into a gentle, chronological timeline."
          action={
            <Button
              label="Smart import"
              color={accent}
              onPress={() => router.push('/import')}
            />
          }
        />
      ) : (
        dayKeys.map((k) => (
          <View key={k} style={{ marginBottom: spacing.xl }}>
            <View style={styles.dayHead}>
              <Text style={type.micro}>{fmtDateLong(k).toUpperCase()}</Text>
              <View style={styles.dayLine} />
            </View>
            {days[k].map((it, idx) => (
              <TimelineItem
                key={it.id}
                item={it}
                last={idx === days[k].length - 1}
                density={density}
              />
            ))}
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  switcher: { gap: spacing.sm, paddingBottom: spacing.lg },
  tripChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  dayHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  dayLine: { flex: 1, height: 1, backgroundColor: palette.line },
});
