import React, { useMemo, useState } from 'react';
import { Alert, Pressable, Share, StyleSheet, View } from 'react-native';
import {
  Button,
  Card,
  Checkbox,
  EmptyState,
  Screen,
  SectionHeader,
  Text,
} from '../../src/components';
import { useActiveTrip, useStore } from '../../src/store/useStore';
import { suggestPacking, CATEGORY_META } from '../../src/lib/packing';
import type { PackingCategory } from '../../src/types';
import { moodThemes } from '../../src/theme/colors';
import { palette, radius, spacing, type } from '../../src/theme';

const ORDER: PackingCategory[] = [
  'documents',
  'clothing',
  'toiletries',
  'medication',
  'electronics',
  'essentials',
];

export default function Packing() {
  const trip = useActiveTrip();
  const {
    packing,
    setPacking,
    togglePacking,
    templates,
    saveTemplate,
    applyTemplate,
    mood,
  } = useStore();
  const accent = moodThemes[mood].accent;
  const [generated, setGenerated] = useState(false);

  const list = useMemo(
    () => (trip ? packing.filter((p) => p.tripId === trip.id) : []),
    [packing, trip]
  );

  if (!trip) {
    return (
      <Screen title="Packing">
        <EmptyState
          emoji="🎒"
          title="No trip selected"
          body="Add a trip first and Driftly will suggest a calm, complete packing list."
        />
      </Screen>
    );
  }

  const generate = () => {
    const suggestions = suggestPacking(trip);
    setPacking(trip.id, suggestions);
    setGenerated(true);
  };

  const share = async () => {
    const text =
      `Packing for ${trip.title}\n\n` +
      ORDER.filter((c) => list.some((i) => i.category === c))
        .map(
          (c) =>
            `${CATEGORY_META[c].emoji} ${CATEGORY_META[c].label}\n` +
            list
              .filter((i) => i.category === c)
              .map((i) => `  ${i.checked ? '☑' : '☐'} ${i.label}`)
              .join('\n')
        )
        .join('\n\n');
    await Share.share({ message: text });
  };

  const done = list.filter((i) => i.checked).length;

  return (
    <Screen
      title="Packing"
      subtitle={`${trip.title} · ${done}/${list.length} ready`}
    >
      {list.length === 0 ? (
        <EmptyState
          emoji="🧴"
          title="Smart packing assistant"
          body={`Driftly tailors a list to ${trip.destination}, the season, your trip length and type.`}
          action={
            <Button label="Generate list" color={accent} onPress={generate} />
          }
        />
      ) : (
        <>
          <View style={styles.toolbar}>
            <Pressable onPress={generate} style={styles.tool}>
              <Text style={[type.caption, { color: accent }]}>
                ↻ Regenerate
              </Text>
            </Pressable>
            <Pressable
              onPress={() =>
                Alert.prompt
                  ? Alert.prompt('Save as template', 'Template name', (n) =>
                      n && saveTemplate(n, trip.id)
                    )
                  : saveTemplate(`${trip.destination} list`, trip.id)
              }
              style={styles.tool}
            >
              <Text style={[type.caption, { color: accent }]}>
                ＋ Save template
              </Text>
            </Pressable>
            <Pressable onPress={share} style={styles.tool}>
              <Text style={[type.caption, { color: accent }]}>⤴ Share</Text>
            </Pressable>
          </View>

          {ORDER.filter((c) => list.some((i) => i.category === c)).map((c) => (
            <View key={c}>
              <SectionHeader
                title={`${CATEGORY_META[c].emoji}  ${CATEGORY_META[c].label}`}
              />
              <Card>
                {list
                  .filter((i) => i.category === c)
                  .map((i) => (
                    <Checkbox
                      key={i.id}
                      label={i.label}
                      checked={i.checked}
                      accent={accent}
                      onToggle={() => togglePacking(i.id)}
                    />
                  ))}
              </Card>
            </View>
          ))}

          {templates.length > 0 ? (
            <>
              <SectionHeader title="Reuse a template" />
              {templates.map((t) => (
                <Card
                  key={t.id}
                  onPress={() => applyTemplate(t.id, trip.id)}
                  style={{ marginBottom: spacing.sm }}
                >
                  <Text style={type.bodyStrong}>{t.name}</Text>
                  <Text style={type.caption}>
                    {t.items.length} items · tap to apply
                  </Text>
                </Card>
              ))}
            </>
          ) : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  tool: {
    backgroundColor: palette.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
});
