import type { Article, ArticleSection } from './articles';
import type { Locale } from './translations';
import type { NearbyPlace } from './nearby-types';
import { aboutCopy } from './nearby-about';
import { visitDetails, visitLabels } from './nearby-visit';
import { nearbyLabels } from './nearby-labels';
import { core } from './nearby-core';
import { city } from './nearby-city';
import { region } from './nearby-region';
import { south } from './nearby-south';

const captureDate = '2026-12-07';
const snapshot = (score: number, count: number, listing: string) => ({
  score,
  count,
  date: captureDate,
  source: `https://wanderlog.com/place/details/${listing}`
});

const datedRatings: Record<string, NearbyPlace['rating']> = {
  crocolandia: snapshot(4.3, 490, '214216/crocolandia'),
  'anjo-world': snapshot(4.4, 1955, '1695450/anjo-world-theme-park'),
  'plaza-independencia': snapshot(4.5, 1703, '2368090'),
  'national-museum-cebu': snapshot(4.7, 763, '1789132'),
  'cebu-metropolitan-cathedral': snapshot(4.7, 2256, '118061'),
  'jesuit-house-museum': snapshot(4.6, 206, '118063'),
  'heritage-of-cebu-monument': snapshot(4.3, 1077, '572008'),
  'colon-street': snapshot(4.3, 150, '214170/colon-st'),
  'carbon-market': snapshot(4.2, 7612, '214267'),
  'magellans-cross': snapshot(4.4, 12315, '78511/magellans-cross'),
  'basilica-del-santo-nino': snapshot(4.7, 8872, '30632'),
  'casa-gorordo-museum': snapshot(4.6, 1259, '118066'),
  'yap-sandiego-ancestral-house': snapshot(
    4.4,
    2032,
    '118073/yap-san-diego-ancestral-house'
  )
};

const southernStops = new Set([
  'santa-teresa-church-talisay',
  'talisay-landing'
]);

export const nearbyGroups: NearbyPlace[][] = [
  core,
  city,
  region.filter((place) => !southernStops.has(place.slug)),
  [...region.filter((place) => southernStops.has(place.slug)), ...south]
].map((group) =>
  group.map((place) => ({
    ...place,
    rating: place.rating ?? datedRatings[place.slug]
  }))
);
export const nearbyPlaces = nearbyGroups.flat();
export const nearbyPath = (locale: Locale, place?: NearbyPlace) =>
  `${locale === 'en' ? '' : '/' + locale}/nearby/${place ? place.slug + '/' : ''}`;
export const mapPath = (place: NearbyPlace) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;

function describe(intro: string) {
  if (intro.length <= 155) return intro;
  const wordEnd = intro.lastIndexOf(' ', 152);
  return intro.slice(0, wordEnd > 110 ? wordEnd : 152) + '…';
}

function translate(place: NearbyPlace, locale: Locale) {
  const p = place.translations[locale];
  const l = nearbyLabels[locale];
  const copy = aboutCopy[locale];
  const details = visitDetails(
    place,
    locale,
    nearbyGroups.findIndex((group) => group.includes(place))
  );
  const guide = visitLabels[locale];
  const sections: ArticleSection[] = [
    { heading: l.transport, paragraphs: [p.transport] },
    { heading: guide.discover, paragraphs: [p.highlights] },
    { heading: l.route, steps: p.route },
    { heading: guide.notes, paragraphs: [details.notes] },
    { heading: l.photos, paragraphs: [p.photoTip] },
    { heading: guide.stay, paragraphs: [details.stay] }
  ];
  const faq = [
    ...p.faq,
    { q: l.finish, a: p.route.join(' → ') },
    { q: copy.dropoff, a: `${p.name} · ${p.address}` },
    { q: guide.timingQ, a: details.hours ?? details.hoursAdvice },
    { q: guide.feeQ, a: details.admission ?? details.admissionAdvice },
    { q: guide.stayQ, a: details.stay }
  ];
  return {
    slug: place.slug,
    title: p.name,
    description: describe(p.intro),
    h1: p.name,
    intro: p.intro,
    sections,
    faq,
    relatedLabel: l.related,
    updatedLabel: l.updated,
    backToGuideLabel: l.home
  };
}

export function nearbyArticle(place: NearbyPlace): Article {
  return {
    id: place.slug,
    image: place.image?.src ?? '',
    imageAltKey: 'entranceAlt',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    translations: {
      en: translate(place, 'en'),
      fil: translate(place, 'fil'),
      ja: translate(place, 'ja'),
      zh: translate(place, 'zh')
    }
  };
}
