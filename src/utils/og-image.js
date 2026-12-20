/**
 * Naming-Konvention der gebrandeten OG-Bilder (1200x630 JPEG).
 *
 * Wird von den Seiten, den Generatoren und den Tests geteilt, damit Pages,
 * Assets und Tests nicht auseinanderlaufen. Bewusst nur JPEG: WebP wird von
 * einem Teil der Social-Crawler nicht gerendert.
 *
 * Die Bilder enthalten das echte DJ-Hulk-Logo und einen lokalisierten Titel
 * als Overlay über dem jeweiligen Seitenbild (siehe scripts/lib/og-overlay.mjs).
 */

const ALL_LOCALES = ['de', 'en'];

/**
 * Manifest aller statischen Social-Previews. Titel sind bewusst kurz gehalten
 * und orientieren sich an den lokalisierten SEO-/Hero-Titeln der Seiten.
 */
export const siteOgPages = {
  home: {
    file: 'site-home-{locale}.jpg',
    source: 'public/img/header.webp',
    path: '',
    title: {
      de: 'DJ Hulk – Elektronische Musik aus Stuttgart',
      en: 'DJ Hulk – Electronic Music from Stuttgart',
    },
    subtitle: {
      de: 'DJ · HOUSE · TECH HOUSE · DRUM & BASS',
      en: 'DJ · HOUSE · TECH HOUSE · DRUM & BASS',
    },
  },
  work: {
    file: 'site-work-{locale}.jpg',
    source: 'public/img/header-work.webp',
    path: '/work',
    title: {
      de: 'Arbeit & Forschung – Holger Kampffmeyer',
      en: 'Work & Research – Holger Kampffmeyer',
    },
    subtitle: {
      de: 'DEVOPS · KI · PLATFORM ENGINEERING',
      en: 'DEVOPS · AI · PLATFORM ENGINEERING',
    },
  },
  djInfo: {
    file: 'site-dj-info-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/djhulk-electronic-music',
    title: {
      de: 'DJ Hulk – DJ für elektronische Musik',
      en: 'DJ Hulk – Electronic Music DJ',
    },
    subtitle: {
      de: 'HOUSE · TECH HOUSE · DRUM & BASS · STUTTGART',
      en: 'HOUSE · TECH HOUSE · DRUM & BASS · STUTTGART',
    },
  },
  mixesWeekly: {
    file: 'site-mixes-weekly-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/dj/mixes-weekly',
    title: {
      de: 'Wöchentliche DJ-Mixes mit Tracklist',
      en: 'Weekly DJ Mixes with Tracklists',
    },
    subtitle: {
      de: 'JEDEN SONNTAG NEU AUF MIXCLOUD',
      en: 'NEW EVERY SUNDAY ON MIXCLOUD',
    },
  },
  mixesArchive: {
    file: 'site-mixes-archive-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/dj/mixes-blog-archive',
    title: {
      de: 'Mix-Archiv mit Tracklists',
      en: 'Mix Archive with Tracklists',
    },
    subtitle: {
      de: 'ALLE MIXES · HOUSE · TECH HOUSE · AFRO · LATIN',
      en: 'ALL MIXES · HOUSE · TECH HOUSE · AFRO · LATIN',
    },
  },
  labelsOverview: {
    file: 'site-labels-overview-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/dj/labels',
    title: {
      de: 'Record Labels in DJ-Hulk-Mixes',
      en: 'Record Labels in DJ Hulk Mixes',
    },
    subtitle: {
      de: 'ALLE LABELS · TRACKS · RELEASE-DATEN',
      en: 'ALL LABELS · TRACKS · RELEASE DATES',
    },
  },
  labelDetail: {
    file: 'site-label-detail-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/dj/labels',
    title: {
      de: 'Record Label im Fokus',
      en: 'Record Label in Focus',
    },
    subtitle: {
      de: 'LABELS AUS DEN DJ-HULK-MIXES',
      en: 'LABELS FROM DJ HULK MIXES',
    },
  },
  videos: {
    file: 'site-videos-{locale}.jpg',
    source: 'public/img/_81A4218.webp',
    path: '/dj/videos',
    title: {
      de: 'DJ Hulk – Videos & Aftermovies',
      en: 'DJ Hulk – Videos & Aftermovies',
    },
    subtitle: {
      de: 'EVENT-AUFNAHMEN · YOUTUBE',
      en: 'EVENT RECORDINGS · YOUTUBE',
    },
  },
  photos: {
    file: 'site-photos-{locale}.jpg',
    source: 'public/img/tomatefestival.webp',
    path: '/dj/em3f',
    title: {
      de: 'DJ Hulk – Eventfotos',
      en: 'DJ Hulk – Event Photos',
    },
    subtitle: {
      de: 'FESTIVALS · PARTYS · AFTERHOUR',
      en: 'FESTIVALS · PARTIES · AFTER HOUR',
    },
  },
  booking: {
    file: 'booking-dj-hulk-{locale}.jpg',
    source: 'src/assets/img/booking/dj-hulk-neon.webp',
    path: '/booking',
    title: {
      de: 'DJ Hulk Booking – Stuttgart',
      en: 'DJ Hulk Booking – Stuttgart',
    },
    subtitle: {
      de: 'ELECTRONIC MUSIC · HOUSE · TECHNO · TECH HOUSE',
      en: 'ELECTRONIC MUSIC · HOUSE · TECHNO · TECH HOUSE',
    },
  },
  links: {
    file: 'site-links-{locale}.jpg',
    source: 'public/img/_81A4010.webp',
    path: '/links',
    localized: false,
    locales: ['en'],
    title: {
      en: 'DJ Hulk – Social Media & Kontakt',
    },
    subtitle: {
      en: 'MIXCLOUD · INSTAGRAM · SPOTIFY · YOUTUBE',
    },
  },
};

function pageFor(key) {
  const page = siteOgPages[key];
  if (!page) throw new Error(`Unknown OG image page: ${key}`);
  return page;
}

function textFor(value, locale) {
  const text = value?.[locale];
  if (!text) throw new Error(`Missing OG image text for ${locale}`);
  return text;
}

/** All rendered site previews as flat entries for generators and tests. */
export function siteOgEntries() {
  return Object.entries(siteOgPages).flatMap(([key, page]) =>
    (page.locales ?? ALL_LOCALES).map((locale) => ({
      key,
      locale,
      file: siteOgImageFile(key, locale),
      path: siteOgImagePath(key, locale),
      source: page.source,
      title: siteOgTitle(key, locale),
      subtitle: siteOgSubtitle(key, locale),
      url: siteOgUrl(key, locale),
    })),
  );
}

export function siteOgImageFile(key, locale = 'de') {
  return pageFor(key).file.replace('{locale}', locale);
}

export function siteOgImagePath(key, locale = 'de') {
  return `/og/${siteOgImageFile(key, locale)}`;
}

export function siteOgTitle(key, locale = 'de') {
  return textFor(pageFor(key).title, locale);
}

export function siteOgSubtitle(key, locale = 'de') {
  return textFor(pageFor(key).subtitle, locale);
}

export function siteOgSource(key) {
  return pageFor(key).source;
}

export function siteOgUrl(key, locale = 'de') {
  const page = pageFor(key);
  const prefix = page.localized === false || locale === 'de' ? '' : '/en';
  return `holger-kampffmeyer.de${prefix}${page.path}`;
}

/** Pfad des gebrandeten OG-Bildes eines Mixes. */
export function brandedOgImagePath(slug, locale = 'de') {
  return `/og/${brandedOgImageFile(slug, locale)}`;
}

/** Dateiname des gebrandeten OG-Bildes eines Mixes. */
export function brandedOgImageFile(slug, locale = 'de') {
  return `mix-${slug}-${locale}.jpg`;
}

/** Pfad des gebrandeten OG-Bildes der Record-Labels-Uebersicht. */
export function labelsOverviewOgImagePath(locale = 'de') {
  return siteOgImagePath('labelsOverview', locale);
}

/** Dateiname des gebrandeten OG-Bildes der Record-Labels-Uebersicht. */
export function labelsOverviewOgImageFile(locale = 'de') {
  return siteOgImageFile('labelsOverview', locale);
}

/** Pfad des gebrandeten OG-Bildes einer Label-Detailseite. */
export function labelDetailOgImagePath(locale = 'de') {
  return siteOgImagePath('labelDetail', locale);
}
