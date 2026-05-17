import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import {
  Button,
  Card,
  Screen,
  SectionHeader,
  Text,
} from '../src/components';
import { useStore } from '../src/store/useStore';
import { extractItinerary } from '../src/lib/parser';
import { fmtDate } from '../src/lib/dates';
import { SAMPLE_BOOKING } from '../src/data/sampleBookings';
import type { ParsedImport } from '../src/types';
import { moodThemes } from '../src/theme/colors';
import { palette, radius, spacing, type } from '../src/theme';

export default function ImportScreen() {
  const router = useRouter();
  const { addTrip, addItems, canAddTrip, mood } = useStore();
  const accent = moodThemes[mood].accent;

  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [parsed, setParsed] = useState<ParsedImport | null>(null);
  const [attachUri, setAttachUri] = useState<string>();
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');

  const parse = async () => {
    if (!text.trim()) return;
    setBusy(true);
    try {
      const r = await extractItinerary(text);
      setParsed(r);
      setTitle(r.trip.title ?? 'Imported trip');
      setDestination(r.trip.destination ?? '');
    } finally {
      setBusy(false);
    }
  };

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!res.canceled && res.assets[0]) {
      setAttachUri(res.assets[0].uri);
    }
  };

  const pickDoc = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'image/*'],
    });
    if (!res.canceled && res.assets?.[0]) {
      setAttachUri(res.assets[0].uri);
    }
  };

  const confirm = () => {
    if (!parsed) return;
    if (!canAddTrip()) {
      router.replace('/paywall');
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const id = addTrip({
      title: title || 'Imported trip',
      destination: destination || 'Unknown',
      startDate: parsed.trip.startDate ?? today,
      endDate: parsed.trip.endDate ?? parsed.trip.startDate ?? today,
      tripType: 'leisure',
      mood,
      hotelAddress: parsed.trip.hotelAddress,
      attachmentUris: attachUri ? [attachUri] : undefined,
    });
    addItems(id, parsed.items);
    router.replace('/(tabs)/timeline');
  };

  return (
    <Screen title="Smart import" subtitle="Booking → structured itinerary">
      {!parsed ? (
        <>
          <Card>
            <Text style={type.micro}>WORKS OFFLINE · NO API KEY NEEDED</Text>
            <Text style={[type.body, { marginTop: spacing.sm }]}>
              Paste a booking email or confirmation. Driftly extracts dates,
              flights, hotels, addresses and booking numbers.
            </Text>
          </Card>

          <TextInput
            multiline
            placeholder="Paste your booking confirmation here…"
            placeholderTextColor={palette.inkFaint}
            value={text}
            onChangeText={setText}
            style={styles.textarea}
          />

          <View style={styles.attachRow}>
            <Pressable onPress={pickDoc} style={styles.attach}>
              <Text style={[type.caption, { color: accent }]}>
                📄 Upload PDF
              </Text>
            </Pressable>
            <Pressable onPress={pickImage} style={styles.attach}>
              <Text style={[type.caption, { color: accent }]}>
                🖼️ Screenshot
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setText(SAMPLE_BOOKING)}
              style={styles.attach}
            >
              <Text style={[type.caption, { color: accent }]}>
                ✨ Try sample
              </Text>
            </Pressable>
          </View>
          {attachUri ? (
            <Text style={[type.caption, { marginBottom: spacing.md }]}>
              Attached · saved offline with this trip
            </Text>
          ) : null}

          <Button
            label={busy ? 'Reading…' : 'Extract itinerary'}
            color={accent}
            onPress={parse}
            loading={busy}
            disabled={!text.trim()}
          />
        </>
      ) : (
        <>
          <Card tone="tinted" tint={accent}>
            <Text style={type.micro}>REVIEW & EDIT BEFORE SAVING</Text>
            <Text style={[type.caption, { marginTop: spacing.xs }]}>
              Driftly extracted the details below — adjust anything that looks
              off.
            </Text>
          </Card>

          <SectionHeader title="Trip" />
          <Card>
            <Text style={type.micro}>TITLE</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              style={styles.inline}
            />
            <Text style={[type.micro, { marginTop: spacing.md }]}>
              DESTINATION
            </Text>
            <TextInput
              value={destination}
              onChangeText={setDestination}
              style={styles.inline}
            />
            <Text style={[type.caption, { marginTop: spacing.md }]}>
              {fmtDate(parsed.trip.startDate)} →{' '}
              {fmtDate(parsed.trip.endDate)}
            </Text>
          </Card>

          <SectionHeader title={`Itinerary · ${parsed.items.length}`} />
          {parsed.items.map((it, i) => (
            <Card key={i} style={{ marginBottom: spacing.sm }}>
              <Text style={type.bodyStrong}>
                {it.type.toUpperCase()} · {it.title}
              </Text>
              {it.provider ? (
                <Text style={type.body}>{it.provider}</Text>
              ) : null}
              {it.bookingNumber ? (
                <Text style={type.caption}>Ref · {it.bookingNumber}</Text>
              ) : null}
              {it.address ? (
                <Text style={type.caption}>📍 {it.address}</Text>
              ) : null}
            </Card>
          ))}

          <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
            <Button label="Save trip" color={accent} onPress={confirm} />
            <Button
              label="Back"
              variant="soft"
              onPress={() => setParsed(null)}
            />
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  textarea: {
    backgroundColor: palette.white,
    borderRadius: radius.lg,
    padding: spacing.lg,
    minHeight: 180,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    color: palette.ink,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  attachRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
    flexWrap: 'wrap',
  },
  attach: {
    backgroundColor: palette.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
  },
  inline: {
    backgroundColor: palette.cloudDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
    color: palette.ink,
    fontSize: 15,
  },
});
