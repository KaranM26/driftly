import React, { useMemo, useState } from 'react';
import { Image, Pressable, Share, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {
  Button,
  Card,
  EmptyState,
  Screen,
  SectionHeader,
  Text,
} from '../src/components';
import { useActiveTrip, useStore } from '../src/store/useStore';
import { fmtDate } from '../src/lib/dates';
import { moodThemes } from '../src/theme/colors';
import { palette, radius, spacing, type } from '../src/theme';

export default function Journal() {
  const router = useRouter();
  const trip = useActiveTrip();
  const { journal, addJournal, mood } = useStore();
  const accent = moodThemes[mood].accent;

  const [note, setNote] = useState('');
  const [amount, setAmount] = useState('');
  const [photo, setPhoto] = useState<string>();

  const entries = useMemo(
    () => (trip ? journal.filter((j) => j.tripId === trip.id) : []),
    [journal, trip]
  );
  const spent = entries.reduce((s, e) => s + (e.expenseAmount ?? 0), 0);

  if (!trip) {
    return (
      <Screen title="Journal">
        <EmptyState
          emoji="📖"
          title="Travel journal"
          body="Add a trip to capture photos, notes and expenses."
        />
      </Screen>
    );
  }

  const pick = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!res.canceled && res.assets[0]) setPhoto(res.assets[0].uri);
  };

  const save = () => {
    if (!note.trim() && !photo) return;
    addJournal({
      tripId: trip.id,
      date: new Date().toISOString(),
      note: note.trim(),
      photoUris: photo ? [photo] : [],
      expenseAmount: amount ? Number(amount) : undefined,
      expenseCurrency: '€',
      expenseLabel: note.trim().slice(0, 24),
    });
    setNote('');
    setAmount('');
    setPhoto(undefined);
  };

  const shareCard = async () => {
    await Share.share({
      message:
        `🌿 ${trip.title}\n${trip.destination} · ${fmtDate(
          trip.startDate
        )}\n\n${entries.length} memories · €${spent.toFixed(
          2
        )} spent\n\nMade calm with Driftly.`,
    });
  };

  return (
    <Screen
      title="Journal"
      subtitle={`${trip.title} · €${spent.toFixed(2)} spent`}
      right={
        <Pressable onPress={() => router.back()}>
          <Text style={[type.caption, { color: accent }]}>Done</Text>
        </Pressable>
      }
    >
      <Card>
        <TextInput
          placeholder="A small memory from today…"
          placeholderTextColor={palette.inkFaint}
          value={note}
          onChangeText={setNote}
          multiline
          style={styles.note}
        />
        <View style={styles.row}>
          <TextInput
            placeholder="€ spent"
            placeholderTextColor={palette.inkFaint}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            style={[styles.input, { flex: 1 }]}
          />
          <Pressable onPress={pick} style={styles.photoBtn}>
            <Text style={[type.caption, { color: accent }]}>
              {photo ? '✓ Photo' : '📷 Add'}
            </Text>
          </Pressable>
        </View>
        <Button label="Save entry" color={accent} onPress={save} />
      </Card>

      <SectionHeader
        title="Memories"
        action={
          <Pressable onPress={shareCard}>
            <Text style={[type.caption, { color: accent }]}>
              ⤴ Share trip card
            </Text>
          </Pressable>
        }
      />
      {entries.length === 0 ? (
        <Card>
          <Text style={type.body}>
            No entries yet — start with one calm moment.
          </Text>
        </Card>
      ) : (
        entries
          .slice()
          .reverse()
          .map((e) => (
            <Card key={e.id} style={{ marginBottom: spacing.sm }}>
              <View style={styles.row}>
                <Text style={type.caption}>{fmtDate(e.date)}</Text>
                {e.expenseAmount ? (
                  <Text style={type.bodyStrong}>
                    €{e.expenseAmount.toFixed(2)}
                  </Text>
                ) : null}
              </View>
              {e.note ? (
                <Text style={[type.body, { marginTop: spacing.xs }]}>
                  {e.note}
                </Text>
              ) : null}
              {e.photoUris[0] ? (
                <Image
                  source={{ uri: e.photoUris[0] }}
                  style={styles.photo}
                />
              ) : null}
            </Card>
          ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: {
    backgroundColor: palette.cloudDeep,
    borderRadius: radius.md,
    padding: spacing.lg,
    minHeight: 80,
    color: palette.ink,
    fontSize: 15,
    textAlignVertical: 'top',
    marginBottom: spacing.md,
  },
  input: {
    backgroundColor: palette.cloudDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: palette.ink,
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  photoBtn: {
    backgroundColor: palette.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
  photo: {
    width: '100%',
    height: 180,
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
});
