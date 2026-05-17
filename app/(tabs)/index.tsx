import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Button,
  Card,
  Countdown,
  EmptyState,
  MoodPicker,
  Screen,
  SectionHeader,
  Text,
} from '../../src/components';
import { useActiveTrip, useStore } from '../../src/store/useStore';
import { buildReminders } from '../../src/lib/reminders';
import { daysUntil, dayKey, fmtDate, fmtTime } from '../../src/lib/dates';
import { moodThemes } from '../../src/theme/colors';
import { palette, radius, spacing, type } from '../../src/theme';

// Lightweight offline "weather" — calm hint, no network/key needed.
function softWeather(mood: string) {
  const map: Record<string, string> = {
    calm: '18° · gentle clouds',
    exhausted: '14° · grey & still',
    lowEnergy: '13° · soft drizzle',
    adventure: '21° · bright & clear',
    social: '20° · warm evening',
    work: '16° · overcast',
  };
  return map[mood] ?? '18° · mild';
}

export default function Home() {
  const router = useRouter();
  const trip = useActiveTrip();
  const { trips, items, documents, mood, setMood, premium } = useStore();
  const accent = moodThemes[mood].accent;

  const reminders = buildReminders(trips, items, documents, mood);
  const today = dayKey(new Date().toISOString());
  const todays = trip
    ? items
        .filter((i) => i.tripId === trip.id && dayKey(i.start) === today)
        .sort((a, b) => a.start.localeCompare(b.start))
    : [];

  return (
    <Screen
      title="Driftly"
      subtitle="Travel without mental clutter."
      right={
        <Pressable onPress={() => router.push('/settings')}>
          <Text style={styles.gear}>⚙︎</Text>
        </Pressable>
      }
    >
      <View style={{ marginBottom: spacing.lg }}>
        <MoodPicker value={mood} onChange={setMood} />
      </View>

      {!trip ? (
        <EmptyState
          emoji="🧳"
          title="No trips yet"
          body="Import a booking or add a trip to begin a calmer journey."
          action={
            <Button
              label="Smart import"
              color={accent}
              onPress={() => router.push('/import')}
            />
          }
        />
      ) : (
        <>
          <Card tone="tinted" tint={trip.coverColor}>
            <Text style={type.micro}>NEXT TRIP</Text>
            <Text style={[type.title, { marginVertical: spacing.xs }]}>
              {trip.title}
            </Text>
            <Text style={type.body}>
              {trip.destination} · {fmtDate(trip.startDate)} →{' '}
              {fmtDate(trip.endDate)}
            </Text>
            <View style={styles.statRow}>
              <Countdown
                days={daysUntil(trip.startDate)}
                caption="until you go"
                accent={accent}
              />
              <View style={styles.weather}>
                <Text style={type.micro}>WEATHER</Text>
                <Text style={[type.heading, { marginTop: spacing.xs }]}>
                  {softWeather(mood)}
                </Text>
                <Text style={type.caption}>{trip.destination}</Text>
              </View>
            </View>
          </Card>

          <SectionHeader title="Today" />
          {todays.length === 0 ? (
            <Card>
              <Text style={type.body}>
                Nothing scheduled today — a calm day. 🌤️
              </Text>
            </Card>
          ) : (
            todays.map((i) => (
              <Card key={i.id} style={{ marginBottom: spacing.sm }}>
                <View style={styles.itemRow}>
                  <Text style={type.bodyStrong}>{i.title}</Text>
                  <Text style={type.caption}>{fmtTime(i.start)}</Text>
                </View>
                {i.provider ? (
                  <Text style={type.body}>{i.provider}</Text>
                ) : null}
              </Card>
            ))
          )}

          <SectionHeader
            title="Reminders"
            action={
              <Pressable onPress={() => router.push('/(tabs)/vault')}>
                <Text style={[type.caption, { color: accent }]}>All →</Text>
              </Pressable>
            }
          />
          {reminders.length === 0 ? (
            <Card>
              <Text style={type.body}>Nothing urgent. You're on track.</Text>
            </Card>
          ) : (
            reminders.slice(0, 3).map((r) => (
              <Card key={r.id} style={{ marginBottom: spacing.sm }}>
                <View style={styles.itemRow}>
                  <Text style={type.bodyStrong}>{r.title}</Text>
                  <Text
                    style={[
                      type.caption,
                      { color: r.urgent ? palette.danger : palette.inkFaint },
                    ]}
                  >
                    {r.daysUntil < 0
                      ? 'overdue'
                      : r.daysUntil === 0
                      ? 'today'
                      : `${r.daysUntil}d`}
                  </Text>
                </View>
                <Text style={type.body}>{r.detail}</Text>
              </Card>
            ))
          )}

          <SectionHeader title="Offline essentials" />
          <Card>
            <Text style={type.micro}>ALWAYS AVAILABLE — NO SIGNAL NEEDED</Text>
            <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
              <Text style={type.body}>
                🏨 {trip.hotelAddress || 'Add hotel address in Timeline'}
              </Text>
              <Text style={type.body}>
                ☎️ {trip.emergencyContact || 'Add an emergency contact'}
              </Text>
              <Text style={type.body}>
                🎫{' '}
                {items.filter((i) => i.tripId === trip.id && i.bookingNumber)
                  .length}{' '}
                booking refs saved
              </Text>
            </View>
          </Card>

          <View style={styles.actions}>
            <View style={{ flex: 1 }}>
              <Button
                label="Smart import"
                color={accent}
                onPress={() => router.push('/import')}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Button
                label="Journal"
                variant="soft"
                onPress={() => router.push('/journal')}
              />
            </View>
          </View>

          {!premium ? (
            <Pressable
              onPress={() => router.push('/paywall')}
              style={[styles.upsell, { borderColor: palette.lavenderDeep }]}
            >
              <Text style={type.caption}>
                Free plan · {trips.length}/2 trips · Tap to unlock Driftly
                Premium ✦
              </Text>
            </Pressable>
          ) : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  gear: { fontSize: 22, color: palette.inkSoft },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  weather: {
    flex: 1,
    borderRadius: radius.lg,
    backgroundColor: palette.white,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  upsell: {
    marginTop: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
});
