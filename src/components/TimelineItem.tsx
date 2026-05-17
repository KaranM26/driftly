import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { ItineraryItem, ItineraryType } from '../types';
import { palette, radius, softShadow, spacing, type } from '../theme';
import { fmtTime } from '../lib/dates';
import { Text } from './Text';

const ICON: Record<ItineraryType, string> = {
  flight: '✈️',
  train: '🚆',
  hotel: '🏨',
  activity: '🎟️',
  reservation: '📌',
  reminder: '🔔',
};

interface Props {
  item: ItineraryItem;
  last: boolean;
  density: number; // mood-driven spacing
}

export function TimelineItem({ item, last, density }: Props) {
  const gap = Math.round(spacing.lg * Math.max(0.55, density));
  return (
    <View style={[styles.row, { marginBottom: last ? 0 : gap }]}>
      <View style={styles.rail}>
        <View style={styles.dot}>
          <Text style={styles.icon}>{ICON[item.type]}</Text>
        </View>
        {!last ? <View style={styles.line} /> : null}
      </View>

      <View style={styles.card}>
        <View style={styles.cardHead}>
          <Text style={type.bodyStrong}>{item.title}</Text>
          {fmtTime(item.start) ? (
            <Text style={type.caption}>{fmtTime(item.start)}</Text>
          ) : null}
        </View>
        {item.provider ? (
          <Text style={type.body}>{item.provider}</Text>
        ) : null}
        {item.address ? (
          <Text style={[type.caption, { marginTop: spacing.xs }]}>
            📍 {item.address}
          </Text>
        ) : null}
        {item.bookingNumber ? (
          <Text style={[type.caption, { marginTop: spacing.xs }]}>
            Ref · {item.bookingNumber}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  rail: { width: 44, alignItems: 'center' },
  dot: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...softShadow,
  },
  icon: { fontSize: 18 },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: palette.line,
    marginTop: spacing.xs,
  },
  card: {
    flex: 1,
    marginLeft: spacing.md,
    backgroundColor: palette.white,
    borderRadius: radius.md,
    padding: spacing.lg,
    ...softShadow,
  },
  cardHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
});
