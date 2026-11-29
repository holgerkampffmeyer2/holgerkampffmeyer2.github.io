import { describe, expect, it } from 'vitest';
import { djPageText } from '../src/data/i18n/pages/dj';
import { homePageText } from '../src/data/i18n/pages/home';
import { imprintPageText } from '../src/data/i18n/pages/imprint';
import { labelsPageText } from '../src/data/i18n/pages/labels';
import { mixesPageText } from '../src/data/i18n/pages/mixes';
import { photosPageText } from '../src/data/i18n/pages/photos';
import { videosPageText } from '../src/data/i18n/pages/videos';
import { workPageText } from '../src/data/i18n/pages/work';

const dictionaries = {
  dj: djPageText,
  home: homePageText,
  imprint: imprintPageText,
  labels: labelsPageText,
  mixes: mixesPageText,
  photos: photosPageText,
  videos: videosPageText,
  work: workPageText,
} as const;

function flattenKeys(value: unknown, prefix = ''): string[] {
  if (!value || typeof value !== 'object') return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, nested]) =>
    flattenKeys(nested, prefix ? `${prefix}.${key}` : key)
  );
}

function valueAt(dictionary: object, key: string): unknown {
  return key.split('.').reduce<unknown>(
    (current, segment) => (current as Record<string, unknown> | null)?.[segment],
    dictionary
  );
}

describe('page i18n dictionaries', () => {
  it.each(Object.entries(dictionaries))('%s has identical DE/EN key sets', (_name, dictionary) => {
    expect(flattenKeys(dictionary.en).sort()).toEqual(flattenKeys(dictionary.de).sort());
  });

  it.each(Object.entries(dictionaries))('%s has no empty values', (_name, dictionary) => {
    for (const [locale, values] of Object.entries(dictionary)) {
      const empty = flattenKeys(values).filter((key) => {
        const value = valueAt(values, key);
        return typeof value === 'string' && value.trim() === '';
      });
      expect(empty, `${locale} has empty values`).toEqual([]);
    }
  });
});
