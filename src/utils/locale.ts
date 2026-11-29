import type { Locale } from '../types/i18n';
import { intlLocaleFor as intlLocaleForShared } from './intl-locale.mjs';

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

function ensureLeadingSlash(path: string): string {
  if (!path || path === '/') return '/';
  return path.startsWith('/') ? path : `/${path}`;
}

export function stripLocale(path: string): string {
  const normalized = ensureLeadingSlash(path);
  if (normalized === '/en' || normalized === '/en/') return '/';
  if (normalized.startsWith('/en/')) return normalized.slice(3);
  return normalized;
}

export function localeFromPath(path: string): Locale {
  const normalized = ensureLeadingSlash(path);
  return normalized === '/en' || normalized.startsWith('/en/') ? 'en' : 'de';
}

export function localizedPath(path: string, locale: Locale): string {
  const base = stripLocale(path);
  if (locale === 'de') return base;
  return base === '/' ? '/en' : `/en${base}`;
}

const LOCALIZED_BASE_PATHS = new Set([
  '/',
  '/booking',
  '/dj/em3f',
  '/dj/labels',
  '/dj/mixes-blog-archive',
  '/dj/mixes-weekly',
  '/dj/videos',
  '/djhulk-electronic-music',
  '/impressum',
  '/work',
]);
const LOCALIZED_DYNAMIC_PATTERNS = [/^\/dj\/labels\/[^/]+$/, /^\/dj\/mixes\/[^/]+$/];

/** True for every route that has a DE/EN counterpart (`/links` is English-only). */
export function hasLocaleCounterpart(path: string): boolean {
  const base = stripLocale(path);
  return LOCALIZED_BASE_PATHS.has(base) || LOCALIZED_DYNAMIC_PATTERNS.some((pattern) => pattern.test(base));
}

/** Localizes a path while preserving a trailing hash such as `/#djing`. */
export function localizedHref(path: string, locale: Locale): string {
  const hashIndex = path.indexOf('#');
  if (hashIndex < 0) return localizedPath(path, locale);
  const pathname = path.slice(0, hashIndex);
  const hash = path.slice(hashIndex + 1);
  const base = localizedPath(pathname || '/', locale);
  return hash ? `${base}#${hash}` : base;
}

export function alternatesFor(path: string): HreflangAlternate[] {
  const dePath = localizedPath(path, 'de');
  const enPath = localizedPath(path, 'en');
  return [
    { hreflang: 'de', href: dePath },
    { hreflang: 'en', href: enPath },
    { hreflang: 'x-default', href: dePath },
  ];
}

export function ogLocaleFor(locale: Locale): string {
  return locale === 'en' ? 'en_US' : 'de_DE';
}

export function intlLocaleFor(locale: Locale): string {
  return intlLocaleForShared(locale);
}

export function withSearch(path: string, search?: string): string {
  if (!search || search === '?') return path;
  return `${path}${search.startsWith('?') ? search : `?${search}`}`;
}
