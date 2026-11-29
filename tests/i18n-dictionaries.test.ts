import { describe, expect, it } from 'vitest';
import { ui } from '../src/data/i18n';

function flattenKeys(value: unknown, prefix = ''): string[] {
  if (!value || typeof value !== 'object') return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, nested]) =>
    flattenKeys(nested, prefix ? `${prefix}.${key}` : key)
  );
}

describe('i18n dictionaries', () => {
  it('has identical key sets for de and en', () => {
    expect(flattenKeys(ui.en).sort()).toEqual(flattenKeys(ui.de).sort());
  });

  it('has no empty values', () => {
    for (const [locale, dictionary] of Object.entries(ui)) {
      const empty = flattenKeys(dictionary).filter((key) => {
        const value = key.split('.').reduce<unknown>(
          (current, segment) => (current as Record<string, unknown>)?.[segment],
          dictionary
        );
        return typeof value === 'string' && value.trim() === '';
      });
      expect(empty, `${locale} has empty dictionary values`).toEqual([]);
    }
  });
});
