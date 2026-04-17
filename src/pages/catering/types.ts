export type FilterType = 'semua' | 'buffet' | 'pondokan';

export type CateringPackage = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  minPortion: number | null;
  minSpendLabel: string;
  guestBadge: string;
  description: string;
  highlight: string;
  features: string[];
  menuExamples: string[];
  category: 'buffet' | 'pondokan';
  suitableFor: string;
  comparisonLabel?: string;
  note?: string;
  isRecommended?: boolean;
  photo: string;
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  eventDate: string;
  guestCount: string;
  package: string;
  quote: string;
  avatarUrl: string;
  highlight: string;
};

export type FAQEntry = {
  q: string;
  a: string;
};

export type AccentColor = {
  border: string;
  dot: string;
  text: string;
};
