export type ComfortCategory =
  | 'quietCafe'
  | 'pharmacy'
  | 'grocery'
  | 'laundromat'
  | 'comfortFood'
  | 'lateNight';

export const COMFORT_META: Record<
  ComfortCategory,
  { label: string; emoji: string; blurb: string }
> = {
  quietCafe: { label: 'Quiet cafés', emoji: '☕️', blurb: 'Calm spots to sit and reset' },
  pharmacy: { label: 'Pharmacies', emoji: '💊', blurb: 'For when you just need basics' },
  grocery: { label: 'Grocery stores', emoji: '🛒', blurb: 'Stock up without the fuss' },
  laundromat: { label: 'Laundromats', emoji: '🧺', blurb: 'Fresh clothes, less weight' },
  comfortFood: { label: 'Comfort food', emoji: '🍜', blurb: 'Warm, familiar, easy' },
  lateNight: { label: 'Late-night shops', emoji: '🌙', blurb: 'Open when you need them' },
};

export interface ComfortSpot {
  id: string;
  category: ComfortCategory;
  name: string;
  note: string;
  minutesAway: number;
  open: string;
}

// Curated calm essentials — list-first, no map key required.
// Keyed loosely by destination; falls back to a generic set.
const SEED: Record<string, ComfortSpot[]> = {
  copenhagen: [
    { id: 'c1', category: 'quietCafe', name: 'Stille Kaffe', note: 'Soft light, slow mornings', minutesAway: 4, open: '08:00–17:00' },
    { id: 'c2', category: 'pharmacy', name: 'Apotek Nørrebro', note: 'English spoken', minutesAway: 6, open: '09:00–20:00' },
    { id: 'c3', category: 'grocery', name: 'Netto Central', note: 'Basics & ready meals', minutesAway: 3, open: '07:00–22:00' },
    { id: 'c4', category: 'laundromat', name: 'Vask & Tør', note: 'Card-operated, cosy wait area', minutesAway: 9, open: '06:00–23:00' },
    { id: 'c5', category: 'comfortFood', name: 'Grød', note: 'Warm porridge bowls', minutesAway: 7, open: '08:00–21:00' },
    { id: 'c6', category: 'lateNight', name: '7-Eleven Vesterport', note: 'Open all night', minutesAway: 5, open: '24h' },
    { id: 'c7', category: 'quietCafe', name: 'Library Café', note: 'Whisper-quiet corner seats', minutesAway: 11, open: '10:00–18:00' },
  ],
};

const GENERIC: ComfortSpot[] = [
  { id: 'g1', category: 'quietCafe', name: 'Corner café', note: 'Calm, unhurried', minutesAway: 5, open: '08:00–18:00' },
  { id: 'g2', category: 'pharmacy', name: 'Local pharmacy', note: 'Travel basics & first aid', minutesAway: 7, open: '09:00–20:00' },
  { id: 'g3', category: 'grocery', name: 'Neighbourhood grocery', note: 'Snacks & water', minutesAway: 4, open: '07:00–22:00' },
  { id: 'g4', category: 'laundromat', name: 'Self-service laundry', note: 'Quick wash & dry', minutesAway: 10, open: '06:00–23:00' },
  { id: 'g5', category: 'comfortFood', name: 'Comfort kitchen', note: 'Warm, familiar food', minutesAway: 8, open: '11:00–22:00' },
  { id: 'g6', category: 'lateNight', name: 'Late-night shop', note: 'Open when you need it', minutesAway: 6, open: '24h' },
];

export function comfortSpotsFor(destination: string): ComfortSpot[] {
  const key = destination.trim().toLowerCase();
  return SEED[key] ?? GENERIC;
}
