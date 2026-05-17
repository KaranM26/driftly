import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {
  Button,
  Card,
  EmptyState,
  FeatureLock,
  Screen,
  SectionHeader,
  Text,
} from '../../src/components';
import { useStore } from '../../src/store/useStore';
import { buildReminders } from '../../src/lib/reminders';
import { daysUntil, fmtDate } from '../../src/lib/dates';
import type { DocumentType } from '../../src/types';
import { moodThemes } from '../../src/theme/colors';
import { palette, radius, spacing, type } from '../../src/theme';

const DOC_TYPES: { type: DocumentType; label: string; emoji: string }[] = [
  { type: 'passport', label: 'Passport', emoji: '🛂' },
  { type: 'visa', label: 'Visa', emoji: '📑' },
  { type: 'insurance', label: 'Insurance', emoji: '🛡️' },
  { type: 'ticket', label: 'Ticket', emoji: '🎫' },
  { type: 'other', label: 'Other', emoji: '📄' },
];

export default function Vault() {
  const { trips, items, documents, addDocument, removeDocument, mood, premium } =
    useStore();
  const accent = moodThemes[mood].accent;
  const reminders = buildReminders(trips, items, documents, mood);

  const [adding, setAdding] = useState(false);
  const [docType, setDocType] = useState<DocumentType>('passport');
  const [label, setLabel] = useState('');
  const [expiry, setExpiry] = useState('');

  const save = () => {
    if (!label.trim()) return;
    addDocument({
      type: docType,
      label: label.trim(),
      expiryDate: /^\d{4}-\d{2}-\d{2}$/.test(expiry) ? expiry : undefined,
    });
    setLabel('');
    setExpiry('');
    setAdding(false);
  };

  return (
    <Screen title="Vault" subtitle="Documents & deadlines, calmly tracked">
      <SectionHeader title="Reminders" />
      {reminders.length === 0 ? (
        <Card>
          <Text style={type.body}>
            Nothing time-sensitive. You're well ahead.
          </Text>
        </Card>
      ) : (
        reminders.map((r) => (
          <Card
            key={r.id}
            style={{ marginBottom: spacing.sm }}
            tone={r.urgent ? 'tinted' : 'plain'}
            tint={r.urgent ? palette.danger : undefined}
          >
            <View style={styles.row}>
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
                  : `${r.daysUntil}d left`}
              </Text>
            </View>
            <Text style={type.body}>{r.detail}</Text>
          </Card>
        ))
      )}

      <SectionHeader
        title="Documents"
        action={
          <Pressable onPress={() => setAdding((v) => !v)}>
            <Text style={[type.caption, { color: accent }]}>
              {adding ? 'Close' : '＋ Add'}
            </Text>
          </Pressable>
        }
      />

      {adding ? (
        <Card style={{ marginBottom: spacing.md }}>
          <View style={styles.typeRow}>
            {DOC_TYPES.map((d) => (
              <Pressable
                key={d.type}
                onPress={() => setDocType(d.type)}
                style={[
                  styles.typeChip,
                  {
                    backgroundColor:
                      docType === d.type ? accent : palette.cloudDeep,
                  },
                ]}
              >
                <Text
                  style={[
                    type.caption,
                    {
                      color:
                        docType === d.type ? palette.white : palette.inkSoft,
                    },
                  ]}
                >
                  {d.emoji} {d.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            placeholder="Label (e.g. My passport)"
            placeholderTextColor={palette.inkFaint}
            value={label}
            onChangeText={setLabel}
            style={styles.input}
          />
          <TextInput
            placeholder="Expiry date — YYYY-MM-DD (optional)"
            placeholderTextColor={palette.inkFaint}
            value={expiry}
            onChangeText={setExpiry}
            style={styles.input}
          />
          <Button label="Save document" color={accent} onPress={save} />
        </Card>
      ) : null}

      {documents.length === 0 && !adding ? (
        <EmptyState
          emoji="🗄️"
          title="Your document vault"
          body="Track passport & visa expiry, insurance and tickets. Stored on-device — available offline."
        />
      ) : (
        documents.map((d) => {
          const meta = DOC_TYPES.find((x) => x.type === d.type)!;
          const n = daysUntil(d.expiryDate);
          return (
            <Card key={d.id} style={{ marginBottom: spacing.sm }}>
              <View style={styles.row}>
                <Text style={type.bodyStrong}>
                  {meta.emoji} {d.label}
                </Text>
                <Pressable onPress={() => removeDocument(d.id)}>
                  <Text style={[type.caption, { color: palette.inkFaint }]}>
                    Remove
                  </Text>
                </Pressable>
              </View>
              <Text style={type.caption}>
                {d.expiryDate
                  ? `Expires ${fmtDate(d.expiryDate)}${
                      !isNaN(n) ? ` · ${n}d` : ''
                    }`
                  : 'No expiry tracked'}
              </Text>
            </Card>
          );
        })
      )}

      <SectionHeader title="Backup" />
      {premium ? (
        <Card>
          <Text style={type.bodyStrong}>☁️ Cloud backup active</Text>
          <Text style={type.caption}>
            Documents securely synced (demo).
          </Text>
        </Card>
      ) : (
        <FeatureLock
          title="Encrypted cloud backup"
          body="Keep copies safe if your phone is lost. Premium."
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  input: {
    backgroundColor: palette.cloudDeep,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    color: palette.ink,
    fontSize: 15,
  },
});
