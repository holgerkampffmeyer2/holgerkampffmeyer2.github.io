import type { Locale } from '../types/i18n';
import { ui } from './i18n';
import { localizedPath } from '../utils/locale';

const SITE_URL = 'https://holger-kampffmeyer.de';

function siteUrl(path: string, locale: Locale): string {
  return `${SITE_URL}${localizedPath(path, locale)}`;
}

function staticUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export const serviceArea = [
  { "@type": "City" as const, "name": "Stuttgart" },
  { "@type": "City" as const, "name": "Leinfelden-Echterdingen" },
  { "@type": "City" as const, "name": "Esslingen am Neckar" },
  { "@type": "City" as const, "name": "Tübingen" },
  { "@type": "City" as const, "name": "Böblingen" },
  { "@type": "City" as const, "name": "Filderstadt" },
  { "@type": "City" as const, "name": "Ludwigsburg" },
  { "@type": "City" as const, "name": "Reutlingen" }
];

const businessDescriptions: Record<Locale, string> = {
  de: "Verleih von Musikanlagen, Partyboxen, Lichttechnik und Tontechnik im Großraum Stuttgart. House-, Afro-House-, Tech-House- und Drum-n-Bass-DJ für Clubs, Firmenfeiern, Straßenfeste und Sektempfänge – auf Wunsch mit kompletter Technik über Sound & Licht Stuttgart.",
  en: "Rental of sound systems, party speakers, lighting and audio equipment in the Stuttgart area. House, Afro house, tech house and drum n bass DJ for clubs, corporate events, street festivals and receptions – optionally with complete equipment via Sound & Licht Stuttgart.",
};

export function localBusinessJsonLd(locale: Locale = 'de') {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://holger-kampffmeyer.de/#dj",
    "name": "DJ Hulk - Holger Kampffmeyer",
    "description": businessDescriptions[locale],
    "url": SITE_URL,
    "image": "https://holger-kampffmeyer.de/img/header.webp",
    "priceRange": "€€",
    "telephone": "+491711467491",
    "email": "holger.kampffmeyer+dj@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Magellanstraße 4",
      "addressLocality": "Leinfelden-Echterdingen",
      "postalCode": "70771",
      "addressRegion": "Baden-Württemberg",
      "addressCountry": "DE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "48.6938",
      "longitude": "9.1539"
    },
    "openingHours": ["Mo 09:00-20:00", "Tu 09:00-20:00", "We 09:00-20:00", "Th 09:00-20:00", "Fr 09:00-20:00", "Sa 09:00-20:00", "Su 09:00-20:00"],
    "areaServed": serviceArea,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+491711467491",
      "contactType": "customer service",
      "email": "holger.kampffmeyer+dj@gmail.com",
      "availableLanguage": ["German", "English"]
    },
    "sameAs": [
      "https://www.facebook.com/holger.kampffmeyer",
      "https://www.instagram.com/djhulk_de",
      "https://www.youtube.com/@djhulk_de",
      "https://www.mixcloud.com/holger-kampffmeyer/",
      "https://soundcloud.com/djhulk",
      "https://open.spotify.com/user/11131869179",
      "https://github.com/holgerkampffmeyer2",
      "https://soundundlicht-stuttgart.de"
    ]
  };
}

export function siteNavigationJsonLd(locale: Locale = 'de') {
  const t = ui[locale].nav;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": t.ariaLabel,
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": t.home,
        "url": staticUrl('/')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": t.djHulk,
        "url": staticUrl('/djhulk-electronic-music')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": t.rental,
        "url": "https://soundundlicht-stuttgart.de/vermietung"
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": locale === 'en' ? "DJ mixes" : "DJ Mixes",
        "url": staticUrl('/dj/mixes-weekly')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": t.videos,
        "url": staticUrl('/dj/videos')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 6,
        "name": t.work,
        "url": staticUrl('/work')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 7,
        "name": t.booking,
        "url": siteUrl('/booking', locale)
      },
      {
        "@type": "SiteNavigationElement",
        "position": 8,
        "name": t.links,
        "url": staticUrl('/links')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 9,
        "name": t.imprint,
        "url": staticUrl('/impressum')
      },
      {
        "@type": "SiteNavigationElement",
        "position": 10,
        "name": t.recordLabels,
        "url": staticUrl('/dj/labels')
      }
    ]
  };
}
