#!/usr/bin/env node
/**
 * Playwright check for localized routes.
 *
 * Requires a running dev/preview server:
 *   BASE_URL=http://localhost:4321 node scripts/playwright-localization-check.mjs
 *
 * Finds broken switcher targets, unexpected 404s and browser errors.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';

const BASE_URL = process.env.BASE_URL || 'http://localhost:4321';
const ROOT_DIR = process.cwd();
const blogData = JSON.parse(
  fs.readFileSync(path.join(ROOT_DIR, 'src/data/blog-posts.json'), 'utf8')
);
const MIX_SLUG = blogData.posts.find((post) => post.hasTracklist)?.slug;

const PAGES = [
  '/',
  '/djhulk-electronic-music',
  '/dj/mixes-weekly',
  '/dj/mixes-blog-archive',
  '/dj/labels',
  '/dj/videos',
  '/work',
  '/links',
  '/booking',
  '/en/booking',
  '/booking?theme=electric-night',
  ...(MIX_SLUG ? [`/dj/mixes/${MIX_SLUG}`, `/en/dj/mixes/${MIX_SLUG}`] : []),
];

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

function isLocalizedRoute(pathname) {
  const base = normalizePath(pathname.replace(/^\/en(?=\/|$)/, '') || '/');
  return base === '/booking' || /^\/dj\/mixes\/[^/]+$/.test(base);
}

const failures = [];
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const baseOrigin = new URL(BASE_URL).origin;

try {
  for (const route of PAGES) {
    const url = new URL(route, BASE_URL).toString();
    const page = await context.newPage();
    const pageErrors = [];
    const badResponses = [];

    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400 && new URL(response.url()).origin === baseOrigin) {
        badResponses.push(`${response.status()} ${new URL(response.url()).pathname}`);
      }
    });

    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (!response || response.status() >= 400) {
      failures.push(`${route}: document status ${response?.status() ?? 'no response'}`);
      await page.close();
      continue;
    }

    const lang = await page.locator('html').getAttribute('lang');
    const expectedLang = route.startsWith('/en') ? 'en' : route === '/links' ? 'en' : 'de';
    if (lang !== expectedLang) {
      failures.push(`${route}: html lang="${lang}", expected "${expectedLang}"`);
    }

    const switcherLinks = await page
      .locator('[role="group"][aria-label="Sprache wählen"] a[hreflang], [role="group"][aria-label="Choose language"] a[hreflang]')
      .evaluateAll((links) => links.map((link) => ({
        hreflang: link.getAttribute('hreflang'),
        href: link.getAttribute('href'),
      })));

    const shouldHaveSwitcher = isLocalizedRoute(new URL(url).pathname);
    if (shouldHaveSwitcher && switcherLinks.length === 0) {
      failures.push(`${route}: missing DE | EN switcher`);
    }
    if (!shouldHaveSwitcher && switcherLinks.length > 0) {
      failures.push(`${route}: switcher links to unsupported locale route`);
    }

    for (const link of switcherLinks) {
      if (!link.href) {
        failures.push(`${route}: switcher ${link.hreflang} has no href`);
        continue;
      }
      const target = new URL(link.href, url);
      if (target.origin !== baseOrigin) {
        failures.push(`${route}: switcher ${link.hreflang} leaves the site`);
        continue;
      }
      if (!isLocalizedRoute(target.pathname)) {
        failures.push(`${route}: switcher ${link.hreflang} targets ${target.pathname} without counterpart`);
      }
      const targetResponse = await context.request.get(target.toString());
      if (targetResponse.status() >= 400) {
        failures.push(`${route}: switcher ${link.hreflang} -> ${target.pathname} returns ${targetResponse.status()}`);
      }
    }

    if (route === '/booking?theme=electric-night') {
      const enLink = switcherLinks.find((link) => link.hreflang === 'en');
      if (enLink?.href !== '/en/booking?theme=electric-night') {
        failures.push(`${route}: switcher lost query string (${enLink?.href ?? 'no EN link'})`);
      }
    }

    if (badResponses.length > 0) {
      failures.push(`${route}: failed requests: ${badResponses.join(', ')}`);
    }
    if (pageErrors.length > 0) {
      failures.push(`${route}: page errors: ${pageErrors.join(' | ')}`);
    }

    console.log(`  ✓ ${route}`);
    await page.close();
  }
} finally {
  await browser.close();
}

console.log('');

if (failures.length > 0) {
  console.error(`Playwright localization check FAILED (${failures.length} problems):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Playwright localization check passed (${PAGES.length} routes).`);
