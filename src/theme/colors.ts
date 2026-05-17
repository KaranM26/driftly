// Driftly calm palette — cloud white, dusty blue, lavender, warm beige, soft sage.
export const palette = {
  cloud: '#FBFBFD',
  cloudDeep: '#F1F1F6',
  dustyBlue: '#A9C0D6',
  dustyBlueDeep: '#7E9BB6',
  lavender: '#D6CDEA',
  lavenderDeep: '#B3A6D6',
  beige: '#EDE4D3',
  beigeDeep: '#D8C9AE',
  sage: '#C9D8C5',
  sageDeep: '#9CBA95',
  ink: '#3A3A44',
  inkSoft: '#6E6E78',
  inkFaint: '#9A9AA4',
  line: '#E7E7EE',
  white: '#FFFFFF',
  danger: '#C98A8A',
  warn: '#D8B27A',
};

export type MoodMode =
  | 'calm'
  | 'exhausted'
  | 'adventure'
  | 'social'
  | 'lowEnergy'
  | 'work';

// Each mood gently re-tints the accent and tunes density / intensity.
export const moodThemes: Record<
  MoodMode,
  { label: string; emoji: string; accent: string; tint: string; density: number; suggestionLimit: number }
> = {
  calm: { label: 'Calm', emoji: '🌿', accent: palette.sageDeep, tint: palette.sage, density: 1, suggestionLimit: 6 },
  exhausted: { label: 'Exhausted', emoji: '😮‍💨', accent: palette.lavenderDeep, tint: palette.lavender, density: 0.6, suggestionLimit: 3 },
  adventure: { label: 'Adventure', emoji: '🧭', accent: palette.dustyBlueDeep, tint: palette.dustyBlue, density: 1.4, suggestionLimit: 8 },
  social: { label: 'Social', emoji: '✨', accent: palette.beigeDeep, tint: palette.beige, density: 1.2, suggestionLimit: 7 },
  lowEnergy: { label: 'Low energy', emoji: '🌙', accent: palette.lavenderDeep, tint: palette.lavender, density: 0.5, suggestionLimit: 3 },
  work: { label: 'Work trip', emoji: '💼', accent: palette.dustyBlueDeep, tint: palette.dustyBlue, density: 0.9, suggestionLimit: 4 },
};
