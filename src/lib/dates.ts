import {
  differenceInCalendarDays,
  format,
  isValid,
  parse,
  parseISO,
} from 'date-fns';

export function fmtDate(iso?: string): string {
  if (!iso) return '';
  const d = parseISO(iso);
  return isValid(d) ? format(d, 'EEE d MMM') : '';
}

export function fmtDateLong(iso?: string): string {
  if (!iso) return '';
  const d = parseISO(iso);
  return isValid(d) ? format(d, 'EEEE, d MMMM yyyy') : '';
}

export function fmtTime(iso?: string): string {
  if (!iso) return '';
  const d = parseISO(iso);
  return isValid(d) ? format(d, 'HH:mm') : '';
}

export function dayKey(iso: string): string {
  const d = parseISO(iso);
  return isValid(d) ? format(d, 'yyyy-MM-dd') : iso.slice(0, 10);
}

export function daysUntil(iso?: string): number {
  if (!iso) return NaN;
  const d = parseISO(iso);
  if (!isValid(d)) return NaN;
  return differenceInCalendarDays(d, new Date());
}

export function tripDurationDays(startISO: string, endISO: string): number {
  const s = parseISO(startISO);
  const e = parseISO(endISO);
  if (!isValid(s) || !isValid(e)) return 1;
  return Math.max(1, differenceInCalendarDays(e, s) + 1);
}

export function seasonFor(startISO: string, hemisphereNorth = true): 'winter' | 'spring' | 'summer' | 'autumn' {
  const d = parseISO(startISO);
  const m = isValid(d) ? d.getMonth() : new Date().getMonth();
  const north = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'] as const;
  const idx = north[m];
  if (hemisphereNorth) return idx;
  const flip = { winter: 'summer', summer: 'winter', spring: 'autumn', autumn: 'spring' } as const;
  return flip[idx];
}

// Tries a handful of common booking-email date formats and ISO.
const DATE_FORMATS = [
  'd MMM yyyy',
  'd MMMM yyyy',
  'MMM d, yyyy',
  'MMMM d, yyyy',
  'dd/MM/yyyy',
  'MM/dd/yyyy',
  'yyyy-MM-dd',
  'EEE, d MMM yyyy',
];

export function looseParseDate(raw: string): Date | null {
  const cleaned = raw.trim();
  const iso = parseISO(cleaned);
  if (isValid(iso)) return iso;
  for (const f of DATE_FORMATS) {
    const d = parse(cleaned, f, new Date());
    if (isValid(d)) return d;
  }
  return null;
}

export function combineDateTime(date: Date, time?: string): string {
  if (time) {
    const m = time.match(/(\d{1,2}):(\d{2})/);
    if (m) {
      date.setHours(Number(m[1]), Number(m[2]), 0, 0);
    }
  }
  return date.toISOString();
}
