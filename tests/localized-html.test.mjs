import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import blogData from '../src/data/blog-posts.json';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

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

describe.skipIf(!hasBuild)('localized build output', () => {
  it('renders the booking locale pair with matching metadata and active navigation', () => {
    const de = read('booking/index.html');
    const en = read('en/booking/index.html');

    expect(de).toContain('<html lang="de"');
    expect(de).toContain('property="og:locale" content="de_DE"');
    expect(de).toContain('rel="canonical" href="https://holger-kampffmeyer.de/booking"');
    expect(en).toContain('<html lang="en"');
    expect(en).toContain('property="og:locale" content="en_US"');
    expect(en).toContain('rel="canonical" href="https://holger-kampffmeyer.de/en/booking"');

    for (const html of [de, en]) {
      expect(html).toContain('hreflang="de" href="https://holger-kampffmeyer.de/booking"');
      expect(html).toContain('hreflang="en" href="https://holger-kampffmeyer.de/en/booking"');
      expect(html).toContain('hreflang="x-default" href="https://holger-kampffmeyer.de/booking"');
      expect(html).toContain('class="nav-link active"');
    }

    expect(de).toContain('Zum Inhalt springen');
    expect(en).toContain('Skip to content');
    expect(de).toMatch(/<a[^>]+hreflang="de"[^>]+aria-current="page"[^>]*>DE<\/a>/);
    expect(en).toMatch(/<a[^>]+hreflang="en"[^>]+aria-current="page"[^>]*>EN<\/a>/);
    expect(de).toContain('aria-label="Sprache wählen"');
    expect(en).toContain('aria-label="Choose language"');
    expect(de).toContain('data-locale-switch-base="/booking"');
    expect(en).toContain('data-locale-switch-base="/booking"');
  });

  it('omits the switcher on pages without an English counterpart', () => {
    const html = read('dj/mixes-weekly/index.html');

    expect(html).not.toContain('aria-label="Sprache wählen"');
    expect(html).not.toContain('aria-label="Choose language"');
    expect(html).not.toContain('data-locale-switch-base="');
    expect(html).not.toContain('hreflang=');
  });

  it('renders homogeneous mix locale pairs', () => {
    const de = read(`dj/mixes/${mixSlug}/index.html`);
    const en = read(`en/dj/mixes/${mixSlug}/index.html`);
    const text = mixI18n[mixSlug];

    expect(de).toContain('<html lang="de"');
    expect(en).toContain('<html lang="en"');
    expect(de).toContain(`rel="canonical" href="https://holger-kampffmeyer.de/dj/mixes/${mixSlug}"`);
    expect(en).toContain(`rel="canonical" href="https://holger-kampffmeyer.de/en/dj/mixes/${mixSlug}"`);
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
});
