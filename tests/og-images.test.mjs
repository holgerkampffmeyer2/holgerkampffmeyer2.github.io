import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import blogData from '../src/data/blog-posts.json';
import {
  brandedOgImageFile,
  brandedOgImagePath,
  labelsOverviewOgImageFile,
  labelsOverviewOgImagePath,
  siteOgEntries,
  siteOgImagePath,
  siteOgTitle,
  siteOgUrl,
} from '../src/utils/og-image.js';

const ROOT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const LOCALES = ['de', 'en'];
const mixPosts = blogData.posts.filter((post) => post.hasTracklist);

function ogFile(ogPath) {
  return path.join(PUBLIC_DIR, ogPath.replace(/^\//, ''));
}

async function expect1200x630Jpeg(ogPath) {
  const file = ogFile(ogPath);
  expect(ogPath).toMatch(/\.(jpg|jpeg|png)$/);
  expect(fs.existsSync(file), `missing ${ogPath}`).toBe(true);
  const meta = await sharp(file).metadata();
  expect(meta.format).toBe('jpeg');
  expect(meta.width).toBe(1200);
  expect(meta.height).toBe(630);
  return file;
}

/** The real white DJ Hulk logo must be visible in the top-left overlay area. */
async function expectLogoOverlay(file) {
  const { data, info } = await sharp(file)
    .extract({ left: 64, top: 52, width: 150, height: 134 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let brightPixels = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 205 && g > 205 && b > 205 && Math.max(r, g, b) - Math.min(r, g, b) < 30) {
      brightPixels++;
    }
  }
  expect(brightPixels, `no white logo pixels in ${path.basename(file)}`).toBeGreaterThan(250);
}

describe('OG image path helpers', () => {
  it('uses localized mix image names', () => {
    expect(brandedOgImagePath('dj-hulk-mix203', 'de')).toBe('/og/mix-dj-hulk-mix203-de.jpg');
    expect(brandedOgImageFile('dj-hulk-mix203', 'en')).toBe('mix-dj-hulk-mix203-en.jpg');
    expect(brandedOgImagePath('dj-hulk-mix203')).toBe(brandedOgImagePath('dj-hulk-mix203', 'de'));
  });

  it('uses localized record labels image names', () => {
    expect(labelsOverviewOgImagePath('de')).toBe('/og/site-labels-overview-de.jpg');
    expect(labelsOverviewOgImageFile('en')).toBe('site-labels-overview-en.jpg');
  });

  it('builds localized preview URLs without hardcoding the domain', () => {
    expect(siteOgUrl('home', 'de')).toBe('holger-kampffmeyer.de');
    expect(siteOgUrl('home', 'en')).toBe('holger-kampffmeyer.de/en');
    expect(siteOgUrl('links', 'en')).toBe('holger-kampffmeyer.de/links');
    expect(siteOgTitle('links', 'en')).toContain('DJ Hulk');
  });
});

describe('site OG images', () => {
  const entries = siteOgEntries();

  it('has a manifest entry for every static page and locale', () => {
    expect(entries.length).toBeGreaterThan(10);
    expect(new Set(entries.map((entry) => `${entry.key}-${entry.locale}`)).size).toBe(entries.length);
    expect(entries.every((entry) => entry.title.length > 0 && entry.url.startsWith('holger-kampffmeyer.de'))).toBe(true);
  });

  it('renders every entry as a 1200x630 JPEG with the DJ Hulk logo', async () => {
    for (const entry of entries) {
      const file = await expect1200x630Jpeg(siteOgImagePath(entry.key, entry.locale));
      await expectLogoOverlay(file);
    }
  });
});

describe('mix OG images', () => {
  it('has mix posts with tracklist to check', () => {
    expect(mixPosts.length).toBeGreaterThan(0);
  });

  it('does not reference a webp og image anymore', () => {
    const ogRefs = mixPosts.flatMap((post) =>
      Object.values(post).filter((value) => typeof value === 'string' && value.startsWith('/og/')),
    );
    expect(ogRefs.filter((value) => value.endsWith('.webp'))).toEqual([]);
  });

  it('renders both locales for every mix with the DJ Hulk logo', async () => {
    expect(mixPosts.length * LOCALES.length).toBeGreaterThan(0);
    for (const post of mixPosts) {
      for (const locale of LOCALES) {
        const file = await expect1200x630Jpeg(brandedOgImagePath(post.slug, locale));
        await expectLogoOverlay(file);
      }
    }
  });
});
