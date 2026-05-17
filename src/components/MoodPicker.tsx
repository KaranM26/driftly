import React from 'react';
import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { moodThemes, type MoodMode } from '../theme/colors';
import { palette, radius, spacing, type } from '../theme';
import { Text } from './Text';

interface Props {
  value: MoodMode;
  onChange: (m: MoodMode) => void;
}

const ORDER: MoodMode[] = [
  'calm',
  'exhausted',
  'lowEnergy',
  'adventure',
  'social',
  'work',
];

export function MoodPicker({ value, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {ORDER.map((m) => {
        const t = moodThemes[m];
        const active = m === value;
        return (
          <Pressable
            key={m}
            onPress={() => onChange(m)}
            style={[
              styles.chip,
              {
                backgroundColor: active ? t.accent : palette.white,
                borderColor: active ? t.accent : palette.line,
              },
            ]}
          >
            <Text style={styles.emoji}>{t.emoji}</Text>
            <Text
              style={[
                type.caption,
                { color: active ? palette.white : palette.inkSoft },
              ]}
            >
              {t.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.sm, paddingVertical: spacing.xs },
  chip: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minWidth: 78,
  },
  emoji: { fontSize: 22, marginBottom: spacing.xs },
});
