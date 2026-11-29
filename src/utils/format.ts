import type { Locale } from '../types/i18n';
import { intlLocaleFor } from './locale';

const DEFAULT_TIME_ZONE = 'Europe/Berlin';

export function formatDate(dateStr: string, locale: Locale = 'de'): string {
  if (!dateStr) return '';
  return formatDateTime(new Date(dateStr), locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatDateTime(
  date: Date,
  locale: Locale = 'de',
  options: Intl.DateTimeFormatOptions = {}
): string {
  return date.toLocaleDateString(intlLocaleFor(locale), {
    timeZone: DEFAULT_TIME_ZONE,
    ...options,
  });
}

export function formatLongDate(date: Date, locale: Locale = 'de'): string {
  return formatDateTime(date, locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function toIsoDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `PT${mins}M${secs}S`;
}
