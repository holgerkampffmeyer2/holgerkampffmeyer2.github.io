import type { BlogPostData } from '../types/blog';
import type { Locale } from '../types/i18n';
import { localizeMixTags } from '../data/mix-i18n';
import { formatDate } from './format.js';
import { localizedPath } from './locale';
import { getMixDisplay } from './mix-display.js';

export interface MixLabelInfo {
  name: string;
  url: string | null;
  count: number;
}

export interface RelatedMix {
  slug: string;
  title: string;
  href: string;
  reason: string;
}

export interface MixCandidate {
  post: BlogPostData;
  labels: MixLabelInfo[];
}

const TITLE_MAX_LENGTH = 68;
const DESCRIPTION_MIN_LENGTH = 140;
const DESCRIPTION_MAX_LENGTH = 160;

const USE_CASE_TEXT: Record<Locale, Record<string, string>> = {
  de: {
    gym: 'Gym-Sessions',
    drive: 'Autofahrten',
    work: 'Fokus-Phasen bei der Arbeit',
    party: 'Vorpartys',
  },
  en: {
    gym: 'gym sessions',
    drive: 'road trips',
    work: 'focus at work',
    party: 'pre-parties',
  },
};

const DESCRIPTION_FILLERS: Record<Locale, string[]> = {
  de: [
    'Komplette Tracklist mit Künstlern und Labels auf der Seite.',
    'Vollständige Tracklist mit Künstlern und Labels.',
    'Alle Tracks mit Künstlern und Labels.',
    'Tracklist mit Künstlern und Labels ansehen.',
    'Stream auf Mixcloud.',
    'DJ Hulk aus Stuttgart.',
  ],
  en: [
    'Full tracklist with artists and labels on the page.',
    'Complete tracklist with artists and labels.',
    'All tracks with artists and labels.',
    'See the tracklist with artists and labels.',
    'Stream on Mixcloud.',
    'DJ Hulk from Stuttgart.',
  ],
};

const RELATED_REASONS: Record<Locale, { latest: string; label: string; genres: string }> = {
  de: { latest: 'Neueste Mixes', label: 'Gleiches Label', genres: 'Ähnliche Genres' },
  en: { latest: 'Latest mixes', label: 'Same label', genres: 'Similar genres' },
};

function cleanTag(tag: string): string {
  return tag
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\bhouse\b/i, 'House')
    .replace(/\bafro\b/i, 'Afro')
    .replace(/\btech\b/i, 'Tech')
    .replace(/\bdeep\b/i, 'Deep')
    .replace(/\bfunky\b/i, 'Funky');
}

function normalizeWords(text: string): string[] {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function selectedGenres(post: BlogPostData, name: string, locale: Locale): string[] {
  const tags = localizeMixTags(post.tags, locale)
    .map(cleanTag)
    .filter((tag, index, all) => all.indexOf(tag) === index)
    .filter((tag) => tag.length > 2);

  const specific = tags.filter((tag) => tag.toLowerCase() !== 'house');
  const pool = specific.length > 0 ? specific : tags;

  const nameWords = new Set(normalizeWords(name));
  const alreadyInName = (tag: string) => {
    const words = normalizeWords(tag);
    return words.length > 0 && words.every((word) => nameWords.has(word));
  };

  return pool.filter((tag) => !alreadyInName(tag)).slice(0, 2);
}

function genrePart(post: BlogPostData, name: string, locale: Locale): string {
  const selected = selectedGenres(post, name, locale);
  if (selected.length === 0) return '';

  const separator = selected.some((tag) => tag.includes('&')) ? ', ' : ' & ';
  return selected.join(separator);
}

function mixName(post: BlogPostData): string {
  const display = getMixDisplay(post.key, post.title);
  if (display.mixNum) return `Mix#${display.mixNum}`;

  const cleaned = post.title
    .replace(/^DJ\s*Hulk\s*[-–|]\s*/i, '')
    .replace(/\s*[-–]\s*DJ\s*Hulk\s*$/i, '')
    .trim();

  return trimWords(cleaned, 30);
}

function trimWords(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 10 ? cut.slice(0, lastSpace) : cut).trim();
}

function localizedDate(dateStr: string, locale: Locale): string {
  if (!dateStr) return '';
  return formatDate(dateStr, locale);
}

function durationText(seconds: number, locale: Locale): string {
  if (!seconds || seconds < 60) return '';
  const minutes = Math.round(seconds / 60);
  return locale === 'en' ? `${minutes} minutes` : `${minutes} Minuten`;
}

function useCaseTexts(post: BlogPostData, locale: Locale): string[] {
  return (post.useCases || []).map((key) => USE_CASE_TEXT[locale][key]).filter(Boolean);
}

const USE_CASE_BADGES: Record<Locale, Record<string, string>> = {
  de: { gym: 'Gym-Sessions', drive: 'Autofahrten', work: 'Fokus & Arbeit', party: 'Vorpartys' },
  en: { gym: 'Gym sessions', drive: 'Road trips', work: 'Focus & work', party: 'Pre-parties' },
};

export function useCaseBadgeLabel(key: string, locale: Locale): string {
  return USE_CASE_BADGES[locale][key] || key;
}

export function buildMixBreadcrumbLabel(post: BlogPostData): string {
  const display = getMixDisplay(post.key, post.title);
  if (display.mixNum) return `Mix#${display.mixNum}`;

  const cleaned = post.title
    .replace(/^DJ\s*Hulk\s*[-–|]\s*/i, '')
    .replace(/\s*[-–]\s*DJ\s*Hulk\s*$/i, '')
    .trim();

  return trimWords(cleaned, 34);
}

export function buildMixCardTitle(post: BlogPostData, locale: Locale = 'de'): string {
  const name = mixName(post);
  const genre = genrePart(post, name, locale);
  if (!genre) return name;
  return trimWords(`${name} – ${genre}`, 48);
}

export function buildMixTitle(post: BlogPostData, labels: MixLabelInfo[], locale: Locale = 'de'): string {
  const brand = ' | DJ Hulk';
  const name = mixName(post);
  const genre = genrePart(post, name, locale);
  const genreShort = selectedGenres(post, name, locale)[0] || '';
  const label = labels.find((entry) => !/unreleased|unknown/i.test(entry.name))?.name;

  const withBrand = (base: string) =>
    base.length + brand.length <= TITLE_MAX_LENGTH ? `${base}${brand}` : null;

  const candidates = [
    withBrand(genre ? `${name} – ${genre}` : name),
    withBrand(genreShort && genreShort !== genre ? `${name} – ${genreShort}` : ''),
    withBrand(label ? `${name} – ${label}` : ''),
    withBrand(name),
  ].filter((candidate): candidate is string => Boolean(candidate));

  if (candidates.length > 0) return candidates[0];

  const shortened = trimWords(name, TITLE_MAX_LENGTH - brand.length);
  return `${shortened}${brand}`;
}

function fitDescription(parts: string[], locale: Locale): string {
  let text = parts.join(' ').replace(/\s+/g, ' ').trim();

  if (text.length > DESCRIPTION_MAX_LENGTH) {
    const kept: string[] = [];
    for (const part of parts) {
      const next = [...kept, part].join(' ');
      if (next.length > DESCRIPTION_MAX_LENGTH) break;
      kept.push(part);
    }
    text = kept.join(' ').replace(/\s+/g, ' ').trim();
  }

  if (text.length < DESCRIPTION_MIN_LENGTH) {
    for (const filler of DESCRIPTION_FILLERS[locale]) {
      if (text.length >= DESCRIPTION_MIN_LENGTH) break;
      const next = `${text} ${filler}`;
      if (next.length > DESCRIPTION_MAX_LENGTH) continue;
      text = next;
    }
  }

  if (text.length > DESCRIPTION_MAX_LENGTH) {
    text = trimWords(text.slice(0, DESCRIPTION_MAX_LENGTH - 1), DESCRIPTION_MAX_LENGTH);
  }

  return text.replace(/[,\s]+$/, '.');
}

export function buildMixDescription(post: BlogPostData, labels: MixLabelInfo[], locale: Locale = 'de'): string {
  const name = mixName(post);
  const date = localizedDate(post.created_time, locale);
  const trackCount = post.tracklist?.length || 0;
  const genre = genrePart(post, name, locale);
  const labelNames = labels.slice(0, 3).map((label) => label.name);
  const useCase = useCaseTexts(post, locale)[0];

  const lead = [
    name,
    date ? `${locale === 'en' ? 'from' : 'vom'} ${date}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const body = [
    trackCount ? `${trackCount} ${locale === 'en' ? 'tracks' : 'Tracks'}` : '',
    genre ? `${trackCount ? (locale === 'en' ? 'with' : 'zwischen') : (locale === 'en' ? 'featuring' : 'mit')} ${genre}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const parts = [body ? `${lead}: ${body}.` : `${lead}.`];

  if (labelNames.length > 0) {
    parts.push(`Labels: ${labelNames.join(', ')}.`);
  }

  if (useCase) {
    parts.push(`${locale === 'en' ? 'Ideal for' : 'Ideal für'} ${useCase}.`);
  }

  return fitDescription(parts, locale);
}

export function buildMixIntro(post: BlogPostData, labels: MixLabelInfo[], locale: Locale = 'de'): string[] {
  const name = mixName(post);
  const date = localizedDate(post.created_time, locale);
  const trackCount = post.tracklist?.length || 0;
  const genre = genrePart(post, name, locale);
  const duration = durationText(post.audio_length, locale);
  const labelNames = labels.slice(0, 3).map((label) => label.name);
  const useCases = useCaseTexts(post, locale);

  const sentences: string[] = [];

  const lead = `${name}${date ? ` ${locale === 'en' ? 'from' : 'vom'} ${date}` : ''}`;

  sentences.push(
    `${[
      lead,
      trackCount ? `: ${trackCount} ${locale === 'en' ? 'tracks' : 'Tracks'}` : '',
      genre ? ` ${locale === 'en' ? 'with' : 'zwischen'} ${genre}` : '',
      duration ? ` ${locale === 'en' ? 'lasting' : 'auf'} ${duration}` : '',
    ]
      .filter(Boolean)
      .join('')}.`
  );

  if (labelNames.length > 0) {
    const joined = locale === 'en' ? ' to ' : ' bis ';
    const range = labelNames.length > 2
      ? `${labelNames.slice(0, -1).join(locale === 'en' ? ', ' : ' über ')}${joined}${labelNames[labelNames.length - 1]}`
      : labelNames.join(joined);
    sentences.push(
      locale === 'en'
        ? `The selection ranges from ${range} and shows how broad the repertoire gets on the dancefloor.`
        : `Die Auswahl reicht von ${range} und zeigt, wie breit das Repertoire auf den Dancefloor geht.`
    );
  }

  const highlights = (post.tracklist || []).slice(0, 2);
  if (highlights.length > 0) {
    sentences.push(
      locale === 'en'
        ? `Highlights include ${highlights.map((track) => `“${track}”`).join(' and ')}.`
        : `Höhepunkte sind ${highlights.map((track) => `„${track}“`).join(' und ')}.`
    );
  }

  if (useCases.length > 0) {
    sentences.push(
      locale === 'en'
        ? `This mix works especially well for ${useCases.join(', ')} and keeps the pace steady throughout.`
        : `Der Mix funktioniert besonders gut für ${useCases.join(', ')} und hält das Tempo über die volle Länge konstant.`
    );
  }

  sentences.push(
    locale === 'en'
      ? 'You can find the complete tracklist with artists and labels below the Mixcloud player.'
      : 'Die komplette Tracklist mit Künstlern und Labels findest du unter dem Mixcloud-Player.'
  );

  return sentences;
}

export function buildRelatedMixes(
  post: BlogPostData,
  candidates: MixCandidate[],
  limit = 3,
  locale: Locale = 'de'
): RelatedMix[] {
  const ownLabels = new Set(
    candidates.find((entry) => entry.post.slug === post.slug)?.labels.map((label) => label.name) || []
  );
  const ownTags = new Set((post.tags || []).map((tag) => tag.toLowerCase()));

  const scored = candidates
    .filter((entry) => entry.post.slug !== post.slug && entry.post.hasTracklist)
    .map((entry) => {
      const sharedTags = (entry.post.tags || []).filter((tag) =>
        ownTags.has(tag.toLowerCase())
      ).length;
      const sharedLabels = entry.labels.filter((label) => ownLabels.has(label.name)).length;
      return { entry, sharedTags, sharedLabels, score: sharedTags * 2 + sharedLabels * 3 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const reason = RELATED_REASONS[locale];
  const hrefFor = (slug: string) => localizedPath(`/dj/mixes/${slug}`, locale);

  if (scored.length === 0) {
    return candidates
      .filter((entry) => entry.post.slug !== post.slug && entry.post.hasTracklist)
      .slice(0, limit)
      .map((entry) => ({
        slug: entry.post.slug,
        title: buildMixCardTitle(entry.post, locale),
        href: hrefFor(entry.post.slug),
        reason: reason.latest,
      }));
  }

  return scored.slice(0, limit).map(({ entry, sharedLabels }) => ({
    slug: entry.post.slug,
    title: buildMixCardTitle(entry.post, locale),
    href: hrefFor(entry.post.slug),
    reason: sharedLabels > 0 ? reason.label : reason.genres,
  }));
}
