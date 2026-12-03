import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { siteOgEntries } from '../src/utils/og-image.js';
import { OG_DIR, ROOT_DIR, renderOgImage } from './lib/og-overlay.mjs';
import { getTopRegistryLabels, readLabelRegistry } from './lib/og-labels.mjs';

/**
 * Generates the branded OG/Twitter previews for all static site pages.
 * `public/og/mix-*.jpg` files are handled by generate-mix-og.mjs.
 */
export async function generateSiteOg({ force = process.argv.includes('--force'), only } = {}) {
  fs.mkdirSync(OG_DIR, { recursive: true });
  const registry = readLabelRegistry();
  const entries = siteOgEntries().filter((entry) => !only || only.includes(entry.key));

  for (const entry of entries) {
    const options = {
      source: path.join(ROOT_DIR, entry.source),
      output: path.join(OG_DIR, entry.file),
      force,
      title: entry.title,
      subtitle: entry.subtitle,
      url: entry.url,
    };

    if (entry.key === 'labelsOverview') {
      options.details = getTopRegistryLabels(registry);
      options.detailHeader = entry.locale === 'en' ? 'LABELS IN FOCUS' : 'LABELS IM FOKUS';
    }

    await renderOgImage(options);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  generateSiteOg().catch((error) => {
    console.error('Failed to generate site OG images:', error);
    process.exitCode = 1;
  });
}
