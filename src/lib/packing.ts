import type { PackingCategory, Trip } from '../types';
import { seasonFor, tripDurationDays } from './dates';
import {
  BASE_RULES,
  SEASON_RULES,
  TRIP_TYPE_RULES,
  internationalRules,
} from '../data/packingRules';

export const CATEGORY_META: Record<
  PackingCategory,
  { label: string; emoji: string }
> = {
  clothing: { label: 'Clothing', emoji: '👕' },
  electronics: { label: 'Electronics', emoji: '🔌' },
  documents: { label: 'Documents', emoji: '📄' },
  toiletries: { label: 'Toiletries', emoji: '🧴' },
  medication: { label: 'Medication', emoji: '💊' },
  essentials: { label: 'Essentials', emoji: '🎒' },
};

const HOME_HINTS = /\b(uk|united kingdom|london|england|britain)\b/i;

/**
 * Suggested packing list from destination + season + duration + trip type.
 * e.g. a 7-day Copenhagen winter trip → thermals, gloves, adapter, meds.
 */
export function suggestPacking(
  trip: Trip
): { category: PackingCategory; label: string }[] {
  const season = seasonFor(trip.startDate);
  const days = tripDurationDays(trip.startDate, trip.endDate);
  const international = !HOME_HINTS.test(trip.destination);

  const rules = [
    ...BASE_RULES,
    ...SEASON_RULES[season],
    ...TRIP_TYPE_RULES[trip.tripType],
    ...internationalRules(international),
  ];

  // Scale clothing quantity to trip length.
  if (days >= 5) {
    rules.push(
      { category: 'clothing', label: `Tops x${Math.min(days, 10)}` },
      { category: 'clothing', label: `Underwear x${Math.min(days + 1, 12)}` },
      { category: 'toiletries', label: 'Laundry pouch' }
    );
  } else {
    rules.push({ category: 'clothing', label: `Outfits x${days}` });
  }

  // De-dupe by label.
  const seen = new Set<string>();
  return rules.filter((r) => {
    const k = r.label.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
