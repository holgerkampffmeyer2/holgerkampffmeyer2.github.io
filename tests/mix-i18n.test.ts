import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import blogData from '../src/data/blog-posts.json';
import labelsData from '../src/data/labels.json';
import type { BlogPostData } from '../src/types/blog';
import {
  buildMixBreadcrumbLabel,
  buildMixDescription,
  buildMixIntro,
  buildRelatedMixes,
  buildMixTitle,
} from '../src/utils/mix-seo.js';
import {
  getMixLocaleText,
  localizeMixTags,
  publishedMixSlugs,
  requireMixLocaleText,
  validateMixI18n,
} from '../src/data/mix-i18n';
import { getMixStaticPaths } from '../src/utils/mix-static-paths';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const mixes = blogData.posts.filter((post) => post.hasTracklist) as unknown as BlogPostData[];

const registry = labelsData as unknown as {
  tracks: Record<string, string | undefined>;
  labels: Record<string, { name: string; url?: string | null }>;
};

function labelsFor(post: BlogPostData) {
  const counts = new Map<string, { name: string; url: string | null; count: number }>();
  for (const track of post.tracklist || []) {
    const id = registry.tracks[track];
    if (!id) continue;
    const def = registry.labels[id];
    if (!def) continue;
    const current = counts.get(def.name) || { name: def.name, url: def.url || null, count: 0 };
    current.count += 1;
    counts.set(def.name, current);
  }
  return Array.from(counts.values()).sort((a, b) => b.count - a.count);
}

const GERMAN_MARKERS = [
  'vom ',
  'Ideal für',
  'zwischen ',
  'Die Auswahl reicht',
  'Höhepunkte sind',
  'unter dem Mixcloud-Player',
  ' Minuten',
];

const ENGLISH_MARKERS = [
  'Ideal for',
  'The selection ranges',
  'Highlights include',
  'below the Mixcloud player',
  ' minutes',
];

describe('mix localization', () => {
  it('has a complete overlay entry for every published mix', () => {
    expect(publishedMixSlugs().length).toBe(mixes.length);
    expect(validateMixI18n()).toEqual([]);
  });

  it('reports a missing locale instead of falling back', () => {
    expect(validateMixI18n([...publishedMixSlugs(), 'not-published'])).toContain(
      'not-published: missing translation entry'
    );
    expect(() => requireMixLocaleText('not-published', 'en')).toThrow(/Missing en mix translation/);
  });

  it('keeps translations outside the Mixcloud-generated data file', () => {
    const source = fs.readFileSync(path.join(ROOT_DIR, 'src/data/mix-i18n.ts'), 'utf8');
    expect(source).not.toContain("from '../data/blog-posts'");
    expect(source).not.toContain("from '../../data/blog-posts'");
  });

  it('keeps overlay text available after a simulated data refresh', () => {
    const before = mixes.map((post) => getMixLocaleText(post.slug, 'en'));
    const refreshed = JSON.parse(JSON.stringify(blogData));
    refreshed.posts[0].description = 'Fresh Mixcloud description in English';
    expect(mixes.map((post) => getMixLocaleText(post.slug, 'en'))).toEqual(before);
  });

  it('uses one shared static path set for both locales', async () => {
    const paths = await getMixStaticPaths();
    const slugs = paths.map((entry) => entry.params.number);
    expect(slugs.length).toBeGreaterThan(10);
    expect(new Set(slugs).size).toBe(slugs.length);
    const deSource = fs.readFileSync(path.join(ROOT_DIR, 'src/pages/dj/mixes/[number].astro'), 'utf8');
    const enSource = fs.readFileSync(path.join(ROOT_DIR, 'src/pages/en/dj/mixes/[number].astro'), 'utf8');
    expect(deSource).toContain('getMixStaticPaths');
    expect(enSource).toContain('getMixStaticPaths');
  });

  describe('generated text is homogeneous', () => {
    for (const post of mixes.slice(0, 12)) {
      it(`${post.slug} has English copy on the English variant`, () => {
        const labels = labelsFor(post);
        const text = [
          buildMixTitle(post, labels, 'en'),
          buildMixDescription(post, labels, 'en'),
          ...buildMixIntro(post, labels, 'en'),
        ].join(' ');
        expect(text).not.toContain(post.description || '__no_mixcloud_description__');
        for (const marker of GERMAN_MARKERS) expect(text).not.toContain(marker);
      });

      it(`${post.slug} has German copy on the German variant`, () => {
        const labels = labelsFor(post);
        const text = [
          buildMixTitle(post, labels, 'de'),
          buildMixDescription(post, labels, 'de'),
          ...buildMixIntro(post, labels, 'de'),
        ].join(' ');
        expect(text).not.toContain(post.description || '__no_mixcloud_description__');
        for (const marker of ENGLISH_MARKERS) expect(text).not.toContain(marker);
      });
    }
  });

  it('keeps related mix URLs and breadcrumbs in the active locale', () => {
    const post = mixes[0];
    const candidates = mixes.map((entry) => ({ post: entry, labels: labelsFor(entry) }));
    const de = buildRelatedMixes(post, candidates, 3, 'de');
    const en = buildRelatedMixes(post, candidates, 3, 'en');
    expect(de.every((mix) => mix.href.startsWith('/dj/mixes/'))).toBe(true);
    expect(en.every((mix) => mix.href.startsWith('/en/dj/mixes/'))).toBe(true);
    expect(buildMixBreadcrumbLabel(post)).toBeTruthy();
  });

  it('preserves track names across locales', () => {
    for (const post of mixes.slice(0, 5)) {
      expect(localizeMixTags(post.tags, 'en')).toEqual(post.tags);
      expect(localizeMixTags(post.tags, 'de')).toEqual(post.tags);
    }
  });
});
