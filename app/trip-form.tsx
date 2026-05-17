import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Card, Screen, SectionHeader, Text } from '../src/components';
import { useStore } from '../src/store/useStore';
import type { TripType } from '../src/types';
import { moodThemes } from '../src/theme/colors';
import { palette, radius, spacing, type } from '../src/theme';

const TYPES: { v: TripType; label: string }[] = [
  { v: 'leisure', label: 'Leisure' },
  { v: 'business', label: 'Business' },
  { v: 'adventure', label: 'Adventure' },
  { v: 'family', label: 'Family' },
  { v: 'soloRetreat', label: 'Solo retreat' },
];

export default function TripForm() {
  const router = useRouter();
  const { addTrip, canAddTrip, mood } = useStore();
  const accent = moodThemes[mood].accent;

  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [tripType, setTripType] = useState<TripType>('leisure');
  const [emergency, setEmergency] = useState('');

  const valid =
    destination.trim() &&
    /^\d{4}-\d{2}-\d{2}$/.test(start) &&
    /^\d{4}-\d{2}-\d{2}$/.test(end);

  const save = () => {
    if (!valid) return;
    if (!canAddTrip()) {
      router.replace('/paywall');
      return;
    }
    addTrip({
      title: title.trim() || `Trip to ${destination.trim()}`,
      destination: destination.trim(),
      startDate: start,
      endDate: end,
      tripType,
      mood,
      emergencyContact: emergency.trim() || undefined,
    });
    router.replace('/(tabs)');
  };

  const field = (
    placeholder: string,
    value: string,
    set: (s: string) => void
  ) => (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor={palette.inkFaint}
      value={value}
      onChangeText={set}
      style={styles.input}
    />
  );

  return (
    <Screen title="New trip" subtitle="A calm container for your journey">
      <Card>
        {field('Trip title (optional)', title, setTitle)}
        {field('Destination', destination, setDestination)}
        {field('Start date — YYYY-MM-DD', start, setStart)}
        {field('End date — YYYY-MM-DD', end, setEnd)}
        {field('Emergency contact (optional)', emergency, setEmergency)}
      </Card>

      <SectionHeader title="Trip type" />
      <View style={styles.types}>
        {TYPES.map((t) => (
          <Pressable
            key={t.v}
            onPress={() => setTripType(t.v)}
            style={[
              styles.typeChip,
              {
                backgroundColor:
                  tripType === t.v ? accent : palette.white,
              },
            ]}
          >
            <Text
              style={[
                type.caption,
                {
                  color:
                    tripType === t.v ? palette.white : palette.inkSoft,
                },
              ]}
            >
              {t.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={{ gap: spacing.md, marginTop: spacing.xl }}>
        <Button
          label="Create trip"
          color={accent}
          onPress={save}
          disabled={!valid}
        />
        <Button
          label="Cancel"
          variant="soft"
          onPress={() => router.back()}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: palette.cloudDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    color: palette.ink,
    fontSize: 15,
  },
  types: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  typeChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
});
