import type { PackingCategory, TripType } from '../types';

type Season = 'winter' | 'spring' | 'summer' | 'autumn';
type Rule = { category: PackingCategory; label: string };

// Always-on basics — the calm core every traveller needs.
export const BASE_RULES: Rule[] = [
  { category: 'documents', label: 'Passport / ID' },
  { category: 'documents', label: 'Travel insurance copy' },
  { category: 'documents', label: 'Boarding passes' },
  { category: 'electronics', label: 'Phone charger' },
  { category: 'electronics', label: 'Power bank' },
  { category: 'toiletries', label: 'Toothbrush & toothpaste' },
  { category: 'toiletries', label: 'Skincare basics' },
  { category: 'medication', label: 'Personal medications' },
  { category: 'medication', label: 'Pain relief / basics' },
  { category: 'essentials', label: 'Reusable water bottle' },
  { category: 'essentials', label: 'Eye mask & earplugs' },
];

export const SEASON_RULES: Record<Season, Rule[]> = {
  winter: [
    { category: 'clothing', label: 'Thermal base layers' },
    { category: 'clothing', label: 'Insulated coat' },
    { category: 'clothing', label: 'Gloves' },
    { category: 'clothing', label: 'Warm hat & scarf' },
    { category: 'clothing', label: 'Wool socks' },
    { category: 'toiletries', label: 'Lip balm & hand cream' },
  ],
  summer: [
    { category: 'clothing', label: 'Light breathable tops' },
    { category: 'clothing', label: 'Sun hat' },
    { category: 'clothing', label: 'Sandals' },
    { category: 'toiletries', label: 'Sunscreen SPF 50' },
    { category: 'essentials', label: 'Sunglasses' },
  ],
  spring: [
    { category: 'clothing', label: 'Light layers' },
    { category: 'clothing', label: 'Packable rain jacket' },
    { category: 'essentials', label: 'Compact umbrella' },
  ],
  autumn: [
    { category: 'clothing', label: 'Mid-weight jumper' },
    { category: 'clothing', label: 'Packable rain jacket' },
    { category: 'clothing', label: 'Comfortable boots' },
  ],
};

export const TRIP_TYPE_RULES: Record<TripType, Rule[]> = {
  leisure: [{ category: 'electronics', label: 'Headphones' }],
  business: [
    { category: 'clothing', label: 'Smart outfit x2' },
    { category: 'electronics', label: 'Laptop & charger' },
    { category: 'documents', label: 'Business cards' },
  ],
  adventure: [
    { category: 'clothing', label: 'Hiking shoes' },
    { category: 'essentials', label: 'Daypack' },
    { category: 'essentials', label: 'First-aid kit' },
  ],
  family: [
    { category: 'essentials', label: 'Snacks for the journey' },
    { category: 'medication', label: 'Kids medication' },
  ],
  soloRetreat: [
    { category: 'essentials', label: 'Journal & pen' },
    { category: 'electronics', label: 'E-reader' },
  ],
};

export function internationalRules(international: boolean): Rule[] {
  return international
    ? [
        { category: 'electronics', label: 'Travel power adapter' },
        { category: 'documents', label: 'Visa / entry documents' },
        { category: 'essentials', label: 'Local currency' },
      ]
    : [];
}
