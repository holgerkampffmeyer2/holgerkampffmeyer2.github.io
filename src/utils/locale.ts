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

const LOCALIZED_PATH_PATTERNS = [/^\/booking$/, /^\/dj\/mixes\/[^/]+$/];

/** True only for routes that actually have a DE/EN counterpart. */
export function hasLocaleCounterpart(path: string): boolean {
  const base = stripLocale(path);
  return LOCALIZED_PATH_PATTERNS.some((pattern) => pattern.test(base));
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
