import type { Locale } from './translations';

export interface PlaceTranslation {
  name: string;
  intro: string;
  highlights: string;
  address: string;
  manager?: string;
  hours?: string;
  admission?: string;
  transport: string;
  route: [string, string, string];
  photoTip: string;
  advice: string;
  faq: { q: string; a: string }[];
}

export interface NearbyPlace {
  slug: string;
  mapQuery: string;
  source: string;
  image?: { src: string; credit: string; url: string };
  rating?: { score: number; count: number; date: string; source: string };
  translations: Record<Locale, PlaceTranslation>;
}
