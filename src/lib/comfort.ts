import { moodThemes, type MoodMode } from '../theme/colors';
import { comfortSpotsFor, type ComfortSpot } from '../data/comfortSeed';

/**
 * Local Comfort Suggestions — what tired travellers actually need.
 * Mood mode tunes how much we surface: low-energy moods see fewer,
 * gentler results so the screen never overwhelms.
 */
export function comfortFor(
  destination: string,
  mood: MoodMode
): ComfortSpot[] {
  const limit = moodThemes[mood].suggestionLimit;
  const spots = comfortSpotsFor(destination).slice();
  // Nearest first — least effort for a tired traveller.
  spots.sort((a, b) => a.minutesAway - b.minutesAway);
  return spots.slice(0, limit);
}
