import type { Locale } from '../../../types/i18n';

export interface MixesPageText {
  meta: {
    weeklyTitle: string;
    weeklyDescription: string;
    archiveTitle: string;
    archiveDescription: string;
    playlistName: string;
    playlistDescription: string;
    blogSchemaName: string;
    albumSchemaName: string;
    archiveSchemaName: string;
    archiveSchemaDescription: string;
    albumSchemaDescription: string;
    useCaseThingDescription: string;
  };
  breadcrumb: {
    home: string;
    djHulk: string;
    weekly: string;
    archive: string;
    archiveWithFilter: string;
  };
  weekly: {
    heading: string;
    intro: string;
    latestMix: string;
    playerEyebrow: string;
    playerHeading: string;
    tracklistEyebrow: string;
    tracklistHeading: string;
    noTracklist: string;
    findHeading: string;
    findIntro: string;
    allMixesHeading: string;
    allMixesIntro: string;
    latestBadge: string;
    archiveCta: string;
    libraryCta: string;
    listenOn: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    carouselPrevious: string;
    carouselNext: string;
  };
  archive: {
    eyebrow: string;
    heading: string;
    subheading: string;
    weeklyCta: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    filterAll: string;
    dateLabel: string;
    mixLengthLabel: string;
    tracksLabel: string;
    previous: string;
    next: string;
    pageInfo: string;
    backToWeekly: string;
    noResults: string;
    noResultsTry: string;
    noResultsStatus: string;
  };
  useCases: {
    gym: string;
    drive: string;
    work: string;
    party: string;
  };
  useCaseFilters: {
    gym: string;
    drive: string;
    work: string;
    party: string;
  };
  /** Labels emitted by the shared client-side search script. */
  client: {
    tracklistLabel: string;
    titleLabel: string;
    descriptionLabel: string;
    tagLabel: string;
    noMixesFound: string;
  };
}

export const mixesPageText: Record<Locale, MixesPageText> = {
  de: {
    meta: {
      weeklyTitle: 'Wöchentliche DJ-Mixes – DJ Hulk – House, Tech House, Deep House',
      weeklyDescription:
        'Jeden Sonntag ein neuer DJ-Mix von DJ Hulk auf Mixcloud. House, Tech House, Deep House mit Tracklist – ideal für Gym, Auto, Arbeit oder Vorparty.',
      archiveTitle: 'Mix-Archiv – wöchentliche DJ-Mixes von DJ Hulk',
      archiveDescription:
        'Alle DJ-Mixes von DJ Hulk mit Tracklist nach Stimmung filtern: Gym, Auto, Arbeit oder Vorparty. House, Tech House, Deep House, Latin House.',
      playlistName: 'DJ Hulk Weekly Mixes',
      playlistDescription:
        'Wöchentliche elektronische DJ-Mixes von DJ Hulk mit vollständigen Tracklists – für Gym, Autofahrten, Arbeit und Vorpartys.',
      blogSchemaName: 'DJ Hulk Weekly Mixes Blog',
      albumSchemaName: 'DJ Hulk Mix-Archiv',
      archiveSchemaName: 'DJ Hulk Mix-Archiv',
      archiveSchemaDescription:
        'Vollständiges Archiv der elektronischen DJ-Mixes von DJ Hulk mit Tracklists – House, Tech House, Deep House, Latin House.',
      albumSchemaDescription: 'Alle DJ-Mixes von DJ Hulk mit vollständiger Tracklist',
      useCaseThingDescription: 'DJ-Mixes optimiert für {useCase}',
    },
    breadcrumb: {
      home: 'Startseite',
      djHulk: 'DJ Hulk',
      weekly: 'Wöchentliche DJ-Mixes',
      archive: 'Mix-Archiv',
      archiveWithFilter: 'Archiv – {useCase}',
    },
    weekly: {
      heading: 'Wöchentliche DJ-Mixes auf Mixcloud',
      intro:
        'Jeden Sonntag veröffentliche ich einen neuen DJ-Mix auf Mixcloud. Meine Mixes enthalten House, Tech House, Deep House, Latin House und mehr – ideal für Gym, Autofahrten, konzentrierte Arbeit oder die Vorparty. Viele Mixes entstehen zusammen mit anderen DJs (B2B-Sets) aus der ganzen Welt.',
      latestMix: 'Neuester Mix',
      playerEyebrow: 'Player',
      playerHeading: 'Einfach auf Play drücken und den Mix im Mixcloud-Player anhören',
      tracklistEyebrow: 'Tracklist',
      tracklistHeading: 'Tracklist ({count} Tracks)',
      noTracklist: 'Für diesen Mix ist keine Tracklist verfügbar.',
      findHeading: 'Finde deinen perfekten Mix',
      findIntro:
        'Stöbere durch mein Mix-Archiv nach Stimmung. Klicke auf eine Kategorie, um alle passenden Mixes zu sehen – von energiegeladenen Gym-Sessions bis zu entspannten Fahrten oder fokussierten Arbeitsphasen.',
      allMixesHeading: 'Alle Mixes mit Tracklist',
      allMixesIntro:
        'Alle verfügbaren Mixes mit vollständiger Tracklist durchstöbern. Scrolle, um mehr zu sehen.',
      latestBadge: 'Neueste',
      archiveCta: 'Mix-Archiv',
      libraryCta: 'Alle Mixcloud-Mixes',
      listenOn: 'Anhören auf:',
      searchPlaceholder: 'Nach Artist, Titel oder Stichwort suchen…',
      searchAriaLabel: 'Mixes durchsuchen',
      carouselPrevious: 'Vorherige Mixes anzeigen',
      carouselNext: 'Weitere Mixes anzeigen',
    },
    archive: {
      eyebrow: 'Alle Mixcloud-Mixes',
      heading: 'Alle DJ-Mixes',
      subheading: 'Alle House- & Tech-House-Mixes auf Mixcloud',
      weeklyCta: 'Wöchentliche DJ-Mixes →',
      searchPlaceholder: 'Nach Artist, Titel oder Stichwort suchen…',
      searchAriaLabel: 'Mixes durchsuchen',
      filterAll: 'Alle',
      dateLabel: 'Datum:',
      mixLengthLabel: 'Mixlänge:',
      tracksLabel: 'Tracks:',
      previous: '← Zurück',
      next: 'Weiter →',
      pageInfo: 'Seite {page} von {total}',
      backToWeekly: '← Zurück zu den wöchentlichen DJ-Mixes',
      noResults: 'Keine Mixes gefunden für „{query}“.',
      noResultsTry: 'Versuche einen anderen Suchbegriff.',
      noResultsStatus: 'Keine Ergebnisse',
    },
    useCases: {
      gym: 'Gym-Session',
      drive: 'Fahrt / Entspannung',
      work: 'Fokus / Arbeit',
      party: 'Vorparty',
    },
    useCaseFilters: {
      gym: 'Gym',
      drive: 'Fahrt',
      work: 'Arbeit',
      party: 'Party',
    },
    client: {
      tracklistLabel: 'Tracklist',
      titleLabel: 'Titel',
      descriptionLabel: 'Beschreibung',
      tagLabel: 'Schlagwort',
      noMixesFound: 'Keine Mixes gefunden für „{query}“',
    },
  },
  en: {
    meta: {
      weeklyTitle: 'Weekly DJ mixes – DJ Hulk – house, tech house, deep house',
      weeklyDescription:
        'Every Sunday a new DJ mix by DJ Hulk on Mixcloud. House, tech house, deep house with tracklists – perfect for the gym, driving, work or pre-party.',
      archiveTitle: 'Mix archive – DJ Hulk weekly DJ mixes',
      archiveDescription:
        'Browse all DJ Hulk mixes with tracklists. Filter by mood: gym, drive, work or pre-party. House, tech house, deep house, Latin house.',
      playlistName: 'DJ Hulk Weekly Mixes',
      playlistDescription:
        'Weekly electronic music DJ mixes by DJ Hulk with full tracklists. Perfect for gym, driving, work focus and pre-party.',
      blogSchemaName: 'DJ Hulk Weekly Mixes Blog',
      albumSchemaName: 'DJ Hulk Mix Archive',
      archiveSchemaName: 'DJ Hulk Mix Archive',
      archiveSchemaDescription:
        'Complete archive of DJ Hulk’s electronic music mixes with tracklists – house, tech house, deep house, Latin house.',
      albumSchemaDescription: 'All DJ mixes with full tracklists by DJ Hulk',
      useCaseThingDescription: 'DJ mixes optimized for {useCase}',
    },
    breadcrumb: {
      home: 'Home',
      djHulk: 'DJ Hulk',
      weekly: 'Weekly DJ mixes',
      archive: 'Mix archive',
      archiveWithFilter: 'Archive – {useCase}',
    },
    weekly: {
      heading: 'Weekly DJ mixes on Mixcloud',
      intro:
        'Every Sunday I publish a new DJ mix on Mixcloud. My mixes feature house, tech house, deep house, Latin house and more – perfect for gym workouts, driving, work focus or pre-party vibes. Many mixes are collaborations with other DJs (B2B sets) from around the world.',
      latestMix: 'Latest mix',
      playerEyebrow: 'Player',
      playerHeading: 'Just press play to listen to the mix in the Mixcloud player',
      tracklistEyebrow: 'Tracklist',
      tracklistHeading: 'Tracklist ({count} tracks)',
      noTracklist: 'No tracklist available for this mix.',
      findHeading: 'Find your perfect mix',
      findIntro:
        'Browse my mix archive by mood. Click a category below to see all mixes tailored for that occasion – from high-energy gym workouts to relaxing drives or focused work sessions.',
      allMixesHeading: 'All mixes with tracklists',
      allMixesIntro: 'Browse all available mixes with full tracklists. Scroll to see more.',
      latestBadge: 'Latest',
      archiveCta: 'Mix archive',
      libraryCta: 'Full Mixcloud library',
      listenOn: 'Listen on:',
      searchPlaceholder: 'Search by artist, title, or keyword...',
      searchAriaLabel: 'Search mixes',
      carouselPrevious: 'Show previous mixes',
      carouselNext: 'Show more mixes',
    },
    archive: {
      eyebrow: 'All Mixcloud mixes',
      heading: 'All DJ mixes',
      subheading: 'Browse all house & tech house mixes on Mixcloud',
      weeklyCta: 'Weekly DJ mixes →',
      searchPlaceholder: 'Search by artist, title, or keyword...',
      searchAriaLabel: 'Search mixes',
      filterAll: 'All',
      dateLabel: 'Date:',
      mixLengthLabel: 'Length:',
      tracksLabel: 'Tracks:',
      previous: '← Previous',
      next: 'Next →',
      pageInfo: 'Page {page} of {total}',
      backToWeekly: '← Back to weekly DJ mixes',
      noResults: 'No mixes found for "{query}".',
      noResultsTry: 'Try a different search term.',
      noResultsStatus: 'No results',
    },
    useCases: {
      gym: 'Gym session',
      drive: 'Drive / relax',
      work: 'Focus / work',
      party: 'Pre-party',
    },
    useCaseFilters: {
      gym: 'Gym',
      drive: 'Drive',
      work: 'Work',
      party: 'Party',
    },
    client: {
      tracklistLabel: 'Tracklist',
      titleLabel: 'Title',
      descriptionLabel: 'Description',
      tagLabel: 'Tag',
      noMixesFound: 'No mixes found for "{query}"',
    },
  },
};
