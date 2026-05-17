import type { MoodMode } from './theme/colors';

export type TripType = 'leisure' | 'business' | 'adventure' | 'family' | 'soloRetreat';

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  tripType: TripType;
  mood: MoodMode;
  coverColor: string;
  // Offline Essentials Hub
  hotelAddress?: string;
  emergencyContact?: string;
  notes?: string;
  attachmentUris?: string[]; // screenshots / QR / boarding passes stored locally
}

export type ItineraryType =
  | 'flight'
  | 'train'
  | 'hotel'
  | 'activity'
  | 'reservation'
  | 'reminder';

export interface ItineraryItem {
  id: string;
  tripId: string;
  type: ItineraryType;
  title: string;
  start: string; // ISO datetime
  end?: string; // ISO datetime
  location?: string;
  address?: string;
  bookingNumber?: string;
  provider?: string; // airline / hotel name
  notes?: string;
}

export type PackingCategory =
  | 'clothing'
  | 'electronics'
  | 'documents'
  | 'toiletries'
  | 'medication'
  | 'essentials';

export interface PackingItem {
  id: string;
  tripId: string;
  category: PackingCategory;
  label: string;
  checked: boolean;
}

export interface PackingTemplate {
  id: string;
  name: string;
  items: { category: PackingCategory; label: string }[];
}

export type DocumentType = 'passport' | 'visa' | 'insurance' | 'ticket' | 'other';

export interface TravelDocument {
  id: string;
  tripId?: string; // optional — passports are not trip-bound
  type: DocumentType;
  label: string;
  expiryDate?: string; // ISO date
  fileUri?: string;
  addedAt: string;
}

export interface JournalEntry {
  id: string;
  tripId: string;
  date: string;
  note: string;
  photoUris: string[];
  expenseAmount?: number;
  expenseCurrency?: string;
  expenseLabel?: string;
}

export interface ReminderHit {
  id: string;
  kind: 'document' | 'checkin' | 'tripStart';
  title: string;
  detail: string;
  daysUntil: number;
  urgent: boolean;
}

export interface ParsedImport {
  trip: Partial<Trip>;
  items: Omit<ItineraryItem, 'id' | 'tripId'>[];
}

export type { MoodMode };
