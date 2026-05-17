import type { ParsedImport } from '../types';
import { combineDateTime, looseParseDate } from './dates';

/**
 * Smart Trip Import — rule-based offline extractor.
 *
 * `extractItinerary` is the single AI seam. The prototype runs fully offline
 * with zero setup using heuristics below. To plug in real extraction later,
 * implement `aiExtract` (e.g. a Claude API call behind an optional env var)
 * and call it here when available — the rest of the app is unchanged.
 */
export async function extractItinerary(text: string): Promise<ParsedImport> {
  // const key = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
  // if (key) return aiExtract(text, key); // future drop-in, not required for MVP
  return ruleExtract(text);
}

const TIME_RE = /\b([01]?\d|2[0-3]):([0-5]\d)\b/;
const FLIGHT_RE = /\b([A-Z]{2})\s?(\d{2,4})\b/;
const IATA_PAIR_RE = /\b([A-Z]{3})\s?(?:→|->|to|–|-)\s?([A-Z]{3})\b/;
const BOOKING_RE =
  /(?:confirmation(?:\s*(?:number|code|#))?|booking(?:\s*(?:reference|number|id|#))?|reservation(?:\s*(?:number|#))?|pnr|record locator)\s*[:#]?\s*([A-Z0-9]{5,8})/i;

const AIRLINES: Record<string, string> = {
  BA: 'British Airways', LH: 'Lufthansa', AF: 'Air France', KL: 'KLM',
  SK: 'SAS', AY: 'Finnair', U2: 'easyJet', FR: 'Ryanair', DL: 'Delta',
  UA: 'United', AA: 'American Airlines', EK: 'Emirates', QR: 'Qatar Airways',
  TK: 'Turkish Airlines', IB: 'Iberia', AZ: 'ITA Airways', DY: 'Norwegian',
};

function findDates(text: string): string[] {
  const found: string[] = [];
  const patterns = [
    /\b\d{1,2}\s+[A-Za-z]{3,9}\s+\d{4}\b/g,
    /\b[A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4}\b/g,
    /\b\d{4}-\d{2}-\d{2}\b/g,
    /\b\d{1,2}\/\d{1,2}\/\d{4}\b/g,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) found.push(...m);
  }
  return found;
}

function ruleExtract(text: string): ParsedImport {
  const result: ParsedImport = { trip: {}, items: [] };
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const joined = lines.join(' ');

  const booking = joined.match(BOOKING_RE)?.[1];
  const rawDates = findDates(joined)
    .map((d) => looseParseDate(d))
    .filter((d): d is Date => !!d)
    .sort((a, b) => a.getTime() - b.getTime());

  // ---- Flight ----
  const flightLine =
    lines.find((l) => FLIGHT_RE.test(l) && /flight|depart|airline|✈|airport/i.test(l)) ||
    lines.find((l) => FLIGHT_RE.test(l));
  if (flightLine) {
    const fm = flightLine.match(FLIGHT_RE);
    const route = joined.match(IATA_PAIR_RE);
    const time = flightLine.match(TIME_RE)?.[0];
    const carrier = fm ? AIRLINES[fm[1]] ?? fm[1] : undefined;
    const depDate = rawDates[0] ?? new Date();
    result.items.push({
      type: 'flight',
      title: route
        ? `${route[1]} → ${route[2]}`
        : carrier
        ? `${carrier} flight`
        : 'Flight',
      start: combineDateTime(new Date(depDate), time),
      provider: fm ? `${carrier}${fm[2] ? ' ' + fm[1] + fm[2] : ''}` : carrier,
      location: route ? `${route[1]} airport` : undefined,
      bookingNumber: booking,
    });
    if (route) result.trip.destination = route[2];
  }

  // ---- Hotel ----
  const hotelIdx = lines.findIndex((l) =>
    /\b(hotel|hostel|inn|resort|b&b|apartment|check-?in)\b/i.test(l)
  );
  if (hotelIdx >= 0) {
    const nameLine =
      lines.find((l) => /\b(hotel|hostel|inn|resort)\b/i.test(l) && l.length < 60) ||
      lines[hotelIdx];
    const addr = lines.find((l) =>
      /\d+\s+\w+.*(street|st\.?|road|rd\.?|ave|avenue|gade|vej|strasse|str\.?)/i.test(l)
    );
    const checkIn = rawDates[0] ?? new Date();
    const checkOut = rawDates[rawDates.length - 1];
    result.items.push({
      type: 'hotel',
      title: nameLine?.replace(/check-?in.*/i, '').trim() || 'Hotel stay',
      start: new Date(checkIn).toISOString(),
      end: checkOut ? new Date(checkOut).toISOString() : undefined,
      provider: nameLine?.slice(0, 48),
      address: addr,
      location: result.trip.destination,
      bookingNumber: booking,
    });
    if (addr) result.trip.hotelAddress = addr;
  }

  // ---- Generic reservation fallback ----
  if (result.items.length === 0 && rawDates.length) {
    result.items.push({
      type: 'reservation',
      title: lines[0]?.slice(0, 48) || 'Reservation',
      start: rawDates[0].toISOString(),
      bookingNumber: booking,
    });
  }

  // ---- Trip envelope ----
  if (rawDates.length) {
    result.trip.startDate = rawDates[0].toISOString().slice(0, 10);
    result.trip.endDate = rawDates[rawDates.length - 1]
      .toISOString()
      .slice(0, 10);
  }
  if (!result.trip.destination) {
    const cityHint = joined.match(
      /\b(?:to|in|arrival(?:\s*city)?|destination)\s*:?\s*([A-Z][a-zà-ÿ]+(?:\s[A-Z][a-zà-ÿ]+)?)\b/
    );
    if (cityHint) result.trip.destination = cityHint[1];
  }
  result.trip.title = result.trip.destination
    ? `Trip to ${result.trip.destination}`
    : 'Imported trip';

  return result;
}
