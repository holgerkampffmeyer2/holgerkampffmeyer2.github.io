/**
 * Map a site locale to an Intl locale tag.
 * Shared by the Astro app (TypeScript) and Node build scripts.
 *
 * @param {'de' | 'en'} locale
 * @returns {'de-DE' | 'en-US'}
 */
export function intlLocaleFor(locale) {
  return locale === 'en' ? 'en-US' : 'de-DE';
}
