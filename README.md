# Driftly

A calm travel operating system — *travel without mental clutter*.

Expo React Native MVP. Offline-first, no login, no API key required.

## Run

```bash
npm install
npx expo start
```

- Press `i` / `a` for iOS / Android simulators, scan the QR with **Expo Go** on a phone, or press `w` for web.
- All data is stored on-device (AsyncStorage). Works fully offline.

## Try it

1. **Smart import** (Home → Smart import) → tap **✨ Try sample** → **Extract itinerary** → review → **Save trip**.
2. **Timeline** shows the parsed flight + hotel grouped by day.
3. **Packing** → **Generate list** (tailored to destination, season, duration, trip type) → check items, save a template, share.
4. **Vault** → add a passport with an expiry date → a countdown reminder appears on Home and in Vault.
5. Switch **mood mode** (Home chips) → schedule density, reminder frequency, comfort-list length and accent all shift.
6. Free plan caps at 2 trips → 3rd trip routes to the **Premium** paywall. Toggle demo premium in **Settings**.

## Features

Smart Trip Import · Unified Timeline · Smart Packing · Visa & Document Reminders · Offline Essentials Hub · Local Comfort Suggestions · Mood-Based Travel Mode · Freemium gating.

## Architecture

- `app/` — expo-router screens (5 tabs + import / trip-form / journal / paywall / settings modals)
- `src/theme/` — calm design system (palette, type, spacing, mood themes)
- `src/store/useStore.ts` — Zustand store, persisted to AsyncStorage
- `src/lib/` — `parser` (rule-based import), `packing`, `comfort`, `reminders`, `dates`
- `src/data/` — packing rules, comfort seed, sample bookings

### Adding real AI later

`src/lib/parser.ts` → `extractItinerary()` is the single seam. The MVP runs a
fully offline rule-based extractor. Drop a Claude API call into the commented
branch (behind `EXPO_PUBLIC_ANTHROPIC_API_KEY`) and nothing else changes.
