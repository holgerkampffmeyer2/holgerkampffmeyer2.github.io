import type { LabelEntry } from './label-overview.js';
import { buildLabelEntries, type LabelRegistryData } from './label-overview.js';
import { loadBlogPosts } from './blog-data.js';
import labelsData from '../data/labels.json';
import { isIndexableLabel } from './label-indexability.mjs';

export interface LabelStaticPathProps {
  entry: LabelEntry;
  slug: string;
}

/** Shared static paths so both locale variants contain exactly the same labels. */
export async function getLabelStaticPaths() {
  const posts = await loadBlogPosts();
  const entries = buildLabelEntries(labelsData as LabelRegistryData, posts, {
    isLabelIndexable: isIndexableLabel,
  });

  return entries
    .filter((entry) => entry.mixCount > 0)
    .map((entry) => ({
      params: { label: entry.slug },
      props: { entry, slug: entry.slug } satisfies LabelStaticPathProps,
    }));
}
