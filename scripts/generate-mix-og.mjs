import fs from 'node:fs';
import path from 'node:path';
import { brandedOgImageFile } from '../src/utils/og-image.js';
import { intlLocaleFor } from '../src/utils/intl-locale.mjs';
import { OG_DIR, ROOT_DIR, renderOgImage } from './lib/og-overlay.mjs';
import { getTopLabels, readLabelRegistry } from './lib/og-labels.mjs';

const BLOG_DATA = path.join(ROOT_DIR, 'src/data/blog-posts.json');
const MIX_I18N = path.join(ROOT_DIR, 'src/data/mix-i18n.generated.json');
const LOCALES = ['de', 'en'];
const FORCE = process.argv.includes('--force');

function formatDate(dateStr, locale) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(intlLocaleFor(locale), {
    timeZone: 'Europe/Berlin',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function findSourceImage(post) {
  if (post.heroImage) {
    const relative = decodeURIComponent(post.heroImage).replace(/^\//, '');
    const fullPath = path.join(ROOT_DIR, 'public', relative);
    if (fs.existsSync(fullPath)) return fullPath;
  }
  return path.join(ROOT_DIR, 'src/assets/img/booking/dj-hulk-neon.webp');
}

function localizedTitle(mixI18n, post, locale) {
  const title = mixI18n?.[post.slug]?.[locale]?.title;
  if (title) return title;
  console.warn(`! Missing ${locale} mix title for ${post.slug}; using source title`);
  return post.title || post.slug;
}

async function generateMixOG() {
  const blogData = JSON.parse(fs.readFileSync(BLOG_DATA, 'utf-8'));
  const mixI18n = JSON.parse(fs.readFileSync(MIX_I18N, 'utf-8'));
  const registry = readLabelRegistry();
  const posts = blogData.posts.filter((post) => post.hasTracklist);

  fs.mkdirSync(OG_DIR, { recursive: true });
  console.log(`Generating OG images for ${posts.length} mixes × ${LOCALES.length} locales...`);

  for (const post of posts) {
    const sourceImage = findSourceImage(post);
    const details = getTopLabels(post.tracklist ?? [], registry);

    for (const locale of LOCALES) {
      await renderOgImage({
        source: sourceImage,
        output: path.join(OG_DIR, brandedOgImageFile(post.slug, locale)),
        force: FORCE,
        title: localizedTitle(mixI18n, post, locale),
        subtitle: formatDate(post.created_time, locale),
        details,
        detailHeader: locale === 'en' ? 'LABELS IN THIS MIX' : 'LABELS IN DIESEM MIX',
        url: `holger-kampffmeyer.de${locale === 'en' ? '/en' : ''}/dj/mixes/${post.slug}`,
      });
    }
  }
}

await generateMixOG();
