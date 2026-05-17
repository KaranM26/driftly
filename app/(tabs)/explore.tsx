import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  Card,
  EmptyState,
  Screen,
  SectionHeader,
  Text,
} from '../../src/components';
import { useActiveTrip, useStore } from '../../src/store/useStore';
import { comfortFor } from '../../src/lib/comfort';
import { COMFORT_META, type ComfortCategory } from '../../src/data/comfortSeed';
import { moodThemes } from '../../src/theme/colors';
import { palette, radius, spacing, type } from '../../src/theme';

export default function Explore() {
  const trip = useActiveTrip();
  const mood = useStore((s) => s.mood);
  const accent = moodThemes[mood].accent;
  const [filter, setFilter] = useState<ComfortCategory | 'all'>('all');

  if (!trip) {
    return (
      <Screen title="Explore">
        <EmptyState
          emoji="🧭"
          title="Nearby comfort"
          body="Add a trip and Driftly surfaces only what tired travellers actually need."
        />
      </Screen>
    );
  }

  const spots = comfortFor(trip.destination, mood).filter(
    (s) => filter === 'all' || s.category === filter
  );
  const cats = Object.keys(COMFORT_META) as ComfortCategory[];

  return (
    <Screen
      title="Explore"
      subtitle={`Calm essentials near ${trip.destination}`}
    >
      <Card tone="tinted" tint={accent}>
        <Text style={type.bodyStrong}>
          {moodThemes[mood].emoji} {moodThemes[mood].label} mode
        </Text>
        <Text style={type.caption}>
          Showing a gentler, shorter list — no overwhelming tourism feed.
        </Text>
      </Card>

      <View style={styles.filters}>
        <Pressable
          onPress={() => setFilter('all')}
          style={[
            styles.fchip,
            {
              backgroundColor: filter === 'all' ? accent : palette.white,
            },
          ]}
        >
          <Text
            style={[
              type.caption,
              { color: filter === 'all' ? palette.white : palette.inkSoft },
            ]}
          >
            All
          </Text>
        </Pressable>
        {cats.map((c) => (
          <Pressable
            key={c}
            onPress={() => setFilter(c)}
            style={[
              styles.fchip,
              { backgroundColor: filter === c ? accent : palette.white },
            ]}
          >
            <Text
              style={[
                type.caption,
                { color: filter === c ? palette.white : palette.inkSoft },
              ]}
            >
              {COMFORT_META[c].emoji} {COMFORT_META[c].label}
            </Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Nearby" />
      {spots.length === 0 ? (
        <Card>
          <Text style={type.body}>Nothing in this category right now.</Text>
        </Card>
      ) : (
        spots.map((s) => (
          <Card key={s.id} style={{ marginBottom: spacing.sm }}>
            <View style={styles.row}>
              <Text style={type.bodyStrong}>
                {COMFORT_META[s.category].emoji} {s.name}
              </Text>
              <Text style={type.caption}>{s.minutesAway} min</Text>
            </View>
            <Text style={type.body}>{s.note}</Text>
            <Text style={[type.caption, { marginTop: spacing.xs }]}>
              Open {s.open}
            </Text>
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  fchip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
});
