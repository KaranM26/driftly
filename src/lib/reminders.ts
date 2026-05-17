import type { ItineraryItem, ReminderHit, TravelDocument, Trip } from '../types';
import { moodThemes, type MoodMode } from '../theme/colors';
import { daysUntil } from './dates';

const DOC_LABEL: Record<TravelDocument['type'], string> = {
  passport: 'Passport',
  visa: 'Visa',
  insurance: 'Travel insurance',
  ticket: 'Ticket',
  other: 'Document',
};

/**
 * Visa & Document Reminder system — aggregates everything time-sensitive:
 * passport / visa / insurance expiry, flight check-in windows, trip start.
 * Mood mode controls reminder frequency: low-energy moods only see urgent ones.
 */
export function buildReminders(
  trips: Trip[],
  items: ItineraryItem[],
  docs: TravelDocument[],
  mood: MoodMode
): ReminderHit[] {
  const hits: ReminderHit[] = [];

  for (const d of docs) {
    if (!d.expiryDate) continue;
    const n = daysUntil(d.expiryDate);
    if (isNaN(n)) continue;
    hits.push({
      id: `doc-${d.id}`,
      kind: 'document',
      title: `${DOC_LABEL[d.type]} expires`,
      detail:
        n < 0
          ? `${d.label} expired ${Math.abs(n)}d ago`
          : `${d.label} • ${n}d left`,
      daysUntil: n,
      urgent: n <= 30,
    });
  }

  for (const f of items.filter((i) => i.type === 'flight')) {
    const n = daysUntil(f.start);
    if (isNaN(n) || n < 0 || n > 2) continue;
    hits.push({
      id: `chk-${f.id}`,
      kind: 'checkin',
      title: 'Online check-in opening',
      detail: `${f.title} • check in ~24h before`,
      daysUntil: n,
      urgent: n <= 1,
    });
  }

  for (const t of trips) {
    const n = daysUntil(t.startDate);
    if (isNaN(n) || n < 0 || n > 14) continue;
    hits.push({
      id: `trip-${t.id}`,
      kind: 'tripStart',
      title: `${t.title} begins`,
      detail: n === 0 ? 'Today — safe travels' : `In ${n} day${n === 1 ? '' : 's'}`,
      daysUntil: n,
      urgent: n <= 2,
    });
  }

  hits.sort((a, b) => a.daysUntil - b.daysUntil);

  // Reminder frequency scales with mood: calmer moods → only what matters.
  const density = moodThemes[mood].density;
  if (density <= 0.6) return hits.filter((h) => h.urgent);
  if (density < 1) return hits.slice(0, 5);
  return hits;
}
