import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type {
  ItineraryItem,
  JournalEntry,
  MoodMode,
  PackingItem,
  PackingTemplate,
  TravelDocument,
  Trip,
} from '../types';
import { palette } from '../theme/colors';

export const FREE_TRIP_LIMIT = 2;

const COVERS = [palette.dustyBlue, palette.lavender, palette.beige, palette.sage];

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

interface State {
  hydrated: boolean;
  premium: boolean;
  mood: MoodMode;
  activeTripId?: string;
  trips: Trip[];
  items: ItineraryItem[];
  packing: PackingItem[];
  templates: PackingTemplate[];
  documents: TravelDocument[];
  journal: JournalEntry[];

  setPremium: (v: boolean) => void;
  setMood: (m: MoodMode) => void;
  setActiveTrip: (id: string) => void;

  canAddTrip: () => boolean;
  addTrip: (t: Omit<Trip, 'id' | 'coverColor'>) => string;
  updateTrip: (id: string, patch: Partial<Trip>) => void;
  removeTrip: (id: string) => void;

  addItems: (tripId: string, items: Omit<ItineraryItem, 'id' | 'tripId'>[]) => void;
  removeItem: (id: string) => void;

  setPacking: (tripId: string, list: Omit<PackingItem, 'id' | 'tripId' | 'checked'>[]) => void;
  togglePacking: (id: string) => void;
  addPackingItem: (tripId: string, category: PackingItem['category'], label: string) => void;
  saveTemplate: (name: string, tripId: string) => void;
  applyTemplate: (templateId: string, tripId: string) => void;

  addDocument: (d: Omit<TravelDocument, 'id' | 'addedAt'>) => void;
  removeDocument: (id: string) => void;

  addJournal: (e: Omit<JournalEntry, 'id'>) => void;
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      hydrated: false,
      premium: false,
      mood: 'calm',
      trips: [],
      items: [],
      packing: [],
      templates: [],
      documents: [],
      journal: [],

      setPremium: (v) => set({ premium: v }),
      setMood: (m) => set({ mood: m }),
      setActiveTrip: (id) => set({ activeTripId: id }),

      canAddTrip: () => {
        const s = get();
        return s.premium || s.trips.length < FREE_TRIP_LIMIT;
      },

      addTrip: (t) => {
        const id = uid();
        const coverColor = COVERS[get().trips.length % COVERS.length];
        set((s) => ({
          trips: [...s.trips, { ...t, id, coverColor }],
          activeTripId: id,
        }));
        return id;
      },

      updateTrip: (id, patch) =>
        set((s) => ({
          trips: s.trips.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),

      removeTrip: (id) =>
        set((s) => ({
          trips: s.trips.filter((t) => t.id !== id),
          items: s.items.filter((i) => i.tripId !== id),
          packing: s.packing.filter((p) => p.tripId !== id),
          journal: s.journal.filter((j) => j.tripId !== id),
          activeTripId: s.activeTripId === id ? undefined : s.activeTripId,
        })),

      addItems: (tripId, items) =>
        set((s) => ({
          items: [
            ...s.items,
            ...items.map((it) => ({ ...it, id: uid(), tripId })),
          ],
        })),

      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      setPacking: (tripId, list) =>
        set((s) => ({
          packing: [
            ...s.packing.filter((p) => p.tripId !== tripId),
            ...list.map((l) => ({ ...l, id: uid(), tripId, checked: false })),
          ],
        })),

      togglePacking: (id) =>
        set((s) => ({
          packing: s.packing.map((p) =>
            p.id === id ? { ...p, checked: !p.checked } : p
          ),
        })),

      addPackingItem: (tripId, category, label) =>
        set((s) => ({
          packing: [
            ...s.packing,
            { id: uid(), tripId, category, label, checked: false },
          ],
        })),

      saveTemplate: (name, tripId) =>
        set((s) => ({
          templates: [
            ...s.templates,
            {
              id: uid(),
              name,
              items: s.packing
                .filter((p) => p.tripId === tripId)
                .map((p) => ({ category: p.category, label: p.label })),
            },
          ],
        })),

      applyTemplate: (templateId, tripId) => {
        const tpl = get().templates.find((t) => t.id === templateId);
        if (!tpl) return;
        set((s) => ({
          packing: [
            ...s.packing.filter((p) => p.tripId !== tripId),
            ...tpl.items.map((i) => ({
              ...i,
              id: uid(),
              tripId,
              checked: false,
            })),
          ],
        }));
      },

      addDocument: (d) =>
        set((s) => ({
          documents: [
            ...s.documents,
            { ...d, id: uid(), addedAt: new Date().toISOString() },
          ],
        })),

      removeDocument: (id) =>
        set((s) => ({
          documents: s.documents.filter((d) => d.id !== id),
        })),

      addJournal: (e) =>
        set((s) => ({ journal: [...s.journal, { ...e, id: uid() }] })),
    }),
    {
      name: 'driftly-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ hydrated, ...rest }) => rest,
      onRehydrateStorage: () => () => {
        useStore.setState({ hydrated: true });
      },
    }
  )
);

// Cover the case where hydration finished before the listener attached.
if (useStore.persist.hasHydrated()) {
  useStore.setState({ hydrated: true });
}

// ---- Selectors ----
export function useActiveTrip(): Trip | undefined {
  return useStore((s) =>
    s.trips.find((t) => t.id === s.activeTripId) ?? s.trips[0]
  );
}
