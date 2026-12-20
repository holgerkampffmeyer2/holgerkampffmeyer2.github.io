import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import blogData from '../src/data/blog-posts.json';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE = 'https://holger-kampffmeyer.de';

function read(relative) {
  return fs.readFileSync(path.join(DIST_DIR, relative), 'utf8');
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const hasBuild = fs.existsSync(path.join(DIST_DIR, 'booking/index.html'));
const mixSlug = blogData.posts.find((post) => post.hasTracklist)?.slug;
const mixI18n = JSON.parse(
  fs.readFileSync(path.join(ROOT_DIR, 'src/data/mix-i18n.generated.json'), 'utf8')
);

const LOCALIZED_PAGE_PAIRS = [
  ['index.html', 'en/index.html', '/', '/en'],
  ['djhulk-electronic-music/index.html', 'en/djhulk-electronic-music/index.html', '/djhulk-electronic-music', '/en/djhulk-electronic-music'],
  ['dj/mixes-weekly/index.html', 'en/dj/mixes-weekly/index.html', '/dj/mixes-weekly', '/en/dj/mixes-weekly'],
  ['dj/mixes-blog-archive/index.html', 'en/dj/mixes-blog-archive/index.html', '/dj/mixes-blog-archive', '/en/dj/mixes-blog-archive'],
  ['dj/labels/index.html', 'en/dj/labels/index.html', '/dj/labels', '/en/dj/labels'],
  ['dj/videos/index.html', 'en/dj/videos/index.html', '/dj/videos', '/en/dj/videos'],
  ['dj/em3f/index.html', 'en/dj/em3f/index.html', '/dj/em3f', '/en/dj/em3f'],
  ['work/index.html', 'en/work/index.html', '/work', '/en/work'],
  ['booking/index.html', 'en/booking/index.html', '/booking', '/en/booking'],
  ['impressum/index.html', 'en/impressum/index.html', '/impressum', '/en/impressum'],
];

describe.skipIf(!hasBuild)('localized build output', () => {
  it.each(LOCALIZED_PAGE_PAIRS)('renders %s with its English counterpart', (deFile, enFile, dePath, enPath) => {
    const de = read(deFile);
    const en = read(enFile);

    expect(de).toContain('<html lang="de"');
    expect(en).toContain('<html lang="en"');
    expect(de).toContain('property="og:locale" content="de_DE"');
    expect(en).toContain('property="og:locale" content="en_US"');
    expect(de).toContain(`rel="canonical" href="${SITE}${dePath}"`);
    expect(en).toContain(`rel="canonical" href="${SITE}${enPath}"`);

    for (const html of [de, en]) {
      expect(html).toContain(`hreflang="de" href="${SITE}${dePath}"`);
      expect(html).toContain(`hreflang="en" href="${SITE}${enPath}"`);
      expect(html).toContain(`hreflang="x-default" href="${SITE}${dePath}"`);
      expect(html).toMatch(/<a[^>]+hreflang="de"[^>]*>DE<\/a>/);
      expect(html).toMatch(/<a[^>]+hreflang="en"[^>]*>EN<\/a>/);
    }
    expect(de).toContain('aria-label="Sprache wählen"');
    expect(en).toContain('aria-label="Choose language"');
    expect(de).toMatch(/<a[^>]+hreflang="de"[^>]+aria-current="page"[^>]*>DE<\/a>/);
    expect(en).toMatch(/<a[^>]+hreflang="en"[^>]+aria-current="page"[^>]*>EN<\/a>/);
  });

  it('localizes booking chrome and navigation', () => {
    const de = read('booking/index.html');
    const en = read('en/booking/index.html');

    expect(de).toContain('Zum Inhalt springen');
    expect(en).toContain('Skip to content');
    expect(de).toContain('data-locale-switch-base="/booking"');
    expect(en).toContain('data-locale-switch-base="/booking"');
    expect(de).toContain('class="nav-link active"');
    expect(en).toContain('class="nav-link active"');
  });

  it('renders homogeneous mix locale pairs', () => {
    const de = read(`dj/mixes/${mixSlug}/index.html`);
    const en = read(`en/dj/mixes/${mixSlug}/index.html`);
    const text = mixI18n[mixSlug];

    expect(de).toContain('<html lang="de"');
    expect(en).toContain('<html lang="en"');
    expect(de).toContain(`rel="canonical" href="${SITE}/dj/mixes/${mixSlug}"`);
    expect(en).toContain(`rel="canonical" href="${SITE}/en/dj/mixes/${mixSlug}"`);
    expect(de).toContain('hreflang="en" href="https://holger-kampffmeyer.de/en/dj/mixes/');
    expect(en).toContain('hreflang="de" href="https://holger-kampffmeyer.de/dj/mixes/');

    expect(de).toContain(escapeHtml(text.de.description));
    expect(de).not.toContain(escapeHtml(text.en.description));
    expect(en).toContain(escapeHtml(text.en.description));
    expect(en).not.toContain(escapeHtml(text.de.description));

    expect(de).toContain('Labels in diesem Mix');
    expect(de).toContain('Ähnliche Mixes');
    expect(en).toContain('Labels in this mix');
    expect(en).toContain('Similar mixes');
    expect(de).toContain('"inLanguage":"de"');
    expect(en).toContain('"inLanguage":"en"');
  });

  it('keeps /links English-only without switcher or alternates', () => {
    const html = read('links/index.html');

    expect(html).toContain('<html lang="en"');
    expect(html).toContain('property="og:locale" content="en_US"');
    expect(html).toContain('rel="canonical" href="https://holger-kampffmeyer.de/links"');
    expect(html).not.toContain('hreflang=');
    expect(html).not.toContain('aria-label="Choose language"');
    expect(html).not.toContain('aria-label="Sprache wählen"');
    expect(html).toContain('All important links for DJ Hulk');
    expect(html).toContain('EPK as PDF');
  });

  it('references llms.txt from every rendered page', () => {
    for (const [file] of LOCALIZED_PAGE_PAIRS) {
      expect(read(file)).toContain(`rel="describedby" href="${SITE}/llms.txt"`);
    }
    expect(read('links/index.html')).toContain(`rel="describedby" href="${SITE}/llms.txt"`);
  });

  it('ships a current llms.txt with booking and mix entry points', () => {
    const source = fs.readFileSync(path.join(ROOT_DIR, 'public/llms.txt'), 'utf8');
    const built = fs.readFileSync(path.join(DIST_DIR, 'llms.txt'), 'utf8');

    expect(built).toBe(source);
    expect(source).toMatch(/^# DJ Hulk/);
    expect(source).toMatch(/^> /m);
    expect(source).toContain('(/booking)');
    expect(source).toContain('(/en/booking)');
    expect(source).toContain('(/dj/mixes-weekly)');
    expect(source).toContain('Über 200 Mixes');
    expect(source).not.toContain('179+');
    expect(source).not.toContain('Veranstaltungspaket ab 180€');
  });
});
