import { describe, expect, it } from 'vitest';
import {
  alternatesFor,
  intlLocaleFor,
  localeFromPath,
  hasLocaleCounterpart,
  localizedHref,
  localizedPath,
  ogLocaleFor,
  stripLocale,
  withSearch,
} from '../src/utils/locale';

describe('locale helpers', () => {
  it('strips the English locale prefix', () => {
    expect(stripLocale('/en/booking')).toBe('/booking');
    expect(stripLocale('/en')).toBe('/');
    expect(stripLocale('/booking')).toBe('/booking');
  });

  it('detects the locale from a path', () => {
    expect(localeFromPath('/en/booking')).toBe('en');
    expect(localeFromPath('/booking')).toBe('de');
  });

  it('builds localized paths without touching existing German paths', () => {
    expect(localizedPath('/booking', 'de')).toBe('/booking');
    expect(localizedPath('/booking', 'en')).toBe('/en/booking');
    expect(localizedPath('dj/mixes/mix-205', 'en')).toBe('/en/dj/mixes/mix-205');
  });

  it('detects routes with a locale counterpart', () => {
    expect(hasLocaleCounterpart('/')).toBe(true);
    expect(hasLocaleCounterpart('/booking')).toBe(true);
    expect(hasLocaleCounterpart('/en/booking')).toBe(true);
    expect(hasLocaleCounterpart('/dj/mixes/mix-205')).toBe(true);
    expect(hasLocaleCounterpart('/en/dj/mixes/mix-205')).toBe(true);
    expect(hasLocaleCounterpart('/dj/labels/planet-rave')).toBe(true);
    expect(hasLocaleCounterpart('/dj/mixes-weekly')).toBe(true);
    expect(hasLocaleCounterpart('/djhulk-electronic-music')).toBe(true);
    expect(hasLocaleCounterpart('/impressum')).toBe(true);
    expect(hasLocaleCounterpart('/links')).toBe(false);
  });

  it('localizes paths with hashes', () => {
    expect(localizedHref('/#djing', 'en')).toBe('/en#djing');
    expect(localizedHref('/#mixes', 'de')).toBe('/#mixes');
    expect(localizedHref('/en/dj/mixes-weekly', 'de')).toBe('/dj/mixes-weekly');
  });

  it('builds de, en and x-default alternates', () => {
    expect(alternatesFor('/booking')).toEqual([
      { hreflang: 'de', href: '/booking' },
      { hreflang: 'en', href: '/en/booking' },
      { hreflang: 'x-default', href: '/booking' },
    ]);
  });

  it('maps OG and Intl locales', () => {
    expect(ogLocaleFor('de')).toBe('de_DE');
    expect(ogLocaleFor('en')).toBe('en_US');
    expect(intlLocaleFor('de')).toBe('de-DE');
    expect(intlLocaleFor('en')).toBe('en-US');
  });

  it('preserves query strings', () => {
    expect(withSearch('/en/booking', '?theme=electric-night')).toBe('/en/booking?theme=electric-night');
    expect(withSearch('/booking', '')).toBe('/booking');
  });
});
