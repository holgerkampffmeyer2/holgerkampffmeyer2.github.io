import type { Locale } from '../../../types/i18n';

export interface LabelsPageText {
  meta: {
    overviewTitle: string;
    overviewDescription: string;
    overviewSchemaName: string;
    overviewSchemaDescription: string;
    mixSingular: string;
    mixPlural: string;
    trackSingular: string;
    trackPlural: string;
    detailTitleLong: string;
    detailTitleShort: string;
    detailDescriptionBase: string;
    detailDescriptionSuffix: string;
    detailExamplesPrefix: string;
    detailExamples: string;
    detailExampleJoin: string;
    detailSchemaName: string;
    detailOrganizationDescription: string;
  };
  breadcrumb: {
    home: string;
    djHulk: string;
    labels: string;
    labelPrefix: string;
  };
  overview: {
    heading: string;
    intro: string;
    searchLabel: string;
    searchPlaceholder: string;
    minTracks: string;
    perPageLabel: string;
    submit: string;
    reset: string;
    status: string;
    table: {
      label: string;
      tracks: string;
      mixes: string;
      latestMix: string;
      website: string;
    };
    toggleHide: string;
    toggleShow: string;
    websiteAriaLabel: string;
    subline: string;
    labelFallback: string;
    noMatches: string;
    paginationAriaLabel: string;
    previous: string;
    next: string;
    pageStatus: string;
  };
  detail: {
    intro: string;
    officialWebsite: string;
    mixesHeading: string;
    allLabels: string;
    allMixes: string;
    mixArchive: string;
  };
}

export const labelsPageText: Record<Locale, LabelsPageText> = {
  de: {
    meta: {
      overviewTitle: 'Record Labels – alle Labels in DJ-Hulk-Mixes',
      overviewDescription:
        'Alle Record Labels aus den DJ-Hulk-Mixes: durchsuchbar nach Label, Artist, Track und Jahr, mit Tracklists und Release-Daten.',
      overviewSchemaName: 'Record Labels in DJ Hulk Mixes',
      overviewSchemaDescription:
        'Durchsuchbare Übersicht aller Record Labels in den DJ-Hulk-Mixes mit Tracklists und Release-Daten.',
      mixSingular: 'Mix',
      mixPlural: 'Mixes',
      trackSingular: 'Track',
      trackPlural: 'Tracks',
      detailTitleLong: '{name} – {mixCount} {mixLabel} von DJ Hulk | Record Label',
      detailTitleShort: '{name} – {mixCount} {mixLabel} | Record Label',
      detailDescriptionBase: '{name} in {mixCount} DJ-Hulk-{mixLabel} mit {trackCount} {trackLabel}',
      detailDescriptionSuffix: '. Alle Mixes mit Tracklist und Release-Datum findest du hier.',
      detailExamplesPrefix: ' – u.a. ',
      detailExamples: '„{examples}“',
      detailExampleJoin: '“ und “',
      detailSchemaName: '{name} – Mixes von DJ Hulk',
      detailOrganizationDescription: 'Record label: {name}',
    },
    breadcrumb: {
      home: 'Startseite',
      djHulk: 'DJ Hulk',
      labels: 'Record Labels',
      labelPrefix: 'Label: {name}',
    },
    overview: {
      heading: 'Record Labels',
      intro:
        'Alle {count} Labels aus der Registry und den DJ-Hulk-Mixes. Suche nach Labelnamen, Artists, Tracktiteln, Mixnamen oder Jahr und klappe die zugehörigen Mixes direkt auf.',
      searchLabel: 'Suche',
      searchPlaceholder: 'Label, Artist, Track oder Jahr',
      minTracks: 'Mindestens 3 Tracks',
      perPageLabel: 'Zeilen pro Seite',
      submit: 'Suche ausführen',
      reset: 'Zurücksetzen',
      status: '{count} Labels · Seite {page} von {total}',
      table: {
        label: 'Label',
        tracks: 'Tracks',
        mixes: 'Mixes',
        latestMix: 'Letzter Mix',
        website: 'Website',
      },
      toggleHide: '{name} Mixes ausblenden',
      toggleShow: '{name} Mixes einblenden',
      websiteAriaLabel: 'Website von {name} öffnen',
      subline: '{tracks} Tracks · {mixes} Mixes',
      labelFallback: 'Label',
      noMatches: 'Keine passenden Mixes oder Tracks.',
      paginationAriaLabel: 'Seitennavigation',
      previous: '← Zurück',
      next: 'Weiter →',
      pageStatus: 'Seite {page} von {total}',
    },
    detail: {
      intro:
        '{name} liefert {trackCount} {trackLabel} in {mixCount} {mixLabel} von DJ Hulk. Jeder Mix unten verlinkt auf die Detailseite mit vollständiger Tracklist, sodass sich der Sound der Label-Reihe direkt vergleichen lässt.',
      officialWebsite: 'Offizielle Website von {name}',
      mixesHeading: 'Mixes mit {name}',
      allLabels: '← Alle Record Labels',
      allMixes: 'Alle DJ Mixes',
      mixArchive: 'Mix-Archiv',
    },
  },
  en: {
    meta: {
      overviewTitle: 'Record labels – all labels in DJ Hulk mixes',
      overviewDescription:
        'All record labels in DJ Hulk mixes: searchable by label, artist, track and year, with tracklists and release dates.',
      overviewSchemaName: 'Record labels in DJ Hulk mixes',
      overviewSchemaDescription:
        'Searchable overview of all record labels in DJ Hulk mixes with tracklists and release dates.',
      mixSingular: 'mix',
      mixPlural: 'mixes',
      trackSingular: 'track',
      trackPlural: 'tracks',
      detailTitleLong: '{name} – {mixCount} {mixLabel} by DJ Hulk | Record label',
      detailTitleShort: '{name} – {mixCount} {mixLabel} | Record label',
      detailDescriptionBase: '{name} in {mixCount} DJ Hulk {mixLabel} with {trackCount} {trackLabel}',
      detailDescriptionSuffix: '. Find all mixes with tracklists and release dates here.',
      detailExamplesPrefix: ' – including ',
      detailExamples: '“{examples}”',
      detailExampleJoin: '” and “',
      detailSchemaName: '{name} – mixes by DJ Hulk',
      detailOrganizationDescription: 'Record label: {name}',
    },
    breadcrumb: {
      home: 'Home',
      djHulk: 'DJ Hulk',
      labels: 'Record labels',
      labelPrefix: 'Label: {name}',
    },
    overview: {
      heading: 'Record labels',
      intro:
        'All {count} labels from the registry and DJ Hulk mixes. Search by label name, artists, track titles, mix names or year and expand the matching mixes directly.',
      searchLabel: 'Search',
      searchPlaceholder: 'Label, artist, track or year',
      minTracks: 'At least 3 tracks',
      perPageLabel: 'Rows per page',
      submit: 'Submit search',
      reset: 'Reset',
      status: '{count} labels · page {page} of {total}',
      table: {
        label: 'Label',
        tracks: 'Tracks',
        mixes: 'Mixes',
        latestMix: 'Latest mix',
        website: 'Website',
      },
      toggleHide: 'Hide mixes by {name}',
      toggleShow: 'Show mixes by {name}',
      websiteAriaLabel: 'Open website for {name}',
      subline: '{tracks} tracks · {mixes} mixes',
      labelFallback: 'Label',
      noMatches: 'No matching mixes or tracks.',
      paginationAriaLabel: 'Pagination',
      previous: '← Previous',
      next: 'Next →',
      pageStatus: 'Page {page} of {total}',
    },
    detail: {
      intro:
        '{name} contributes {trackCount} {trackLabel} across {mixCount} {mixLabel} by DJ Hulk. Every mix below links to its detail page with the full tracklist, so you can directly compare the sound of this label series.',
      officialWebsite: 'Official website of {name}',
      mixesHeading: 'Mixes featuring {name}',
      allLabels: '← All record labels',
      allMixes: 'All DJ mixes',
      mixArchive: 'Mix archive',
    },
  },
};
