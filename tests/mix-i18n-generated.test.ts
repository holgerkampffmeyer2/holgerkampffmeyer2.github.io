import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import blogData from '../src/data/blog-posts.json';
import labelsData from '../src/data/labels.json';
import { localizeMixTags } from '../src/data/mix-i18n';
import { buildMixDescription, buildMixTitle } from '../src/utils/mix-seo.js';
import type { BlogPostData } from '../src/types/blog';
import type { Locale } from '../src/types/i18n';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join(ROOT_DIR, 'src/data/mix-i18n.generated.json');

interface LabelInfo {
  name: string;
  url: string | null;
  count: number;
}

type Post = BlogPostData;

const registry = labelsData as unknown as {
  tracks: Record<string, string | undefined>;
  labels: Record<string, { name: string; url?: string | null }>;
};

function labelsFor(post: Post): LabelInfo[] {
  const counts = new Map<string, LabelInfo>();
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

function buildEntries(): Record<string, Record<Locale, { title: string; description: string; tags: string[] }>> {
  const entries: Record<string, Record<Locale, { title: string; description: string; tags: string[] }>> = {};
  const posts = blogData.posts.filter((entry) => entry.hasTracklist) as unknown as Post[];
  for (const post of posts) {
    const labels = labelsFor(post);
    entries[post.slug] = {
      de: {
        title: buildMixTitle(post, labels, 'de'),
        description: buildMixDescription(post, labels, 'de'),
        tags: localizeMixTags(post.tags, 'de'),
      },
      en: {
        title: buildMixTitle(post, labels, 'en'),
        description: buildMixDescription(post, labels, 'en'),
        tags: localizeMixTags(post.tags, 'en'),
      },
    };
  }
  return entries;
}

describe('generated mix translations', () => {
  it('is in sync with every published mix', () => {
    const entries = buildEntries();
    if (process.env.GENERATE_MIX_I18N === '1') {
      fs.writeFileSync(OUTPUT, `${JSON.stringify(entries, null, 2)}\n`, 'utf8');
    }
    const stored = JSON.parse(fs.readFileSync(OUTPUT, 'utf8'));
    expect(stored).toEqual(entries);
  });
});
