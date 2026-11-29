import type { Locale, UiDictionary } from '../../types/i18n';
import { deUi } from './de';
import { enUi } from './en';

export const ui: Record<Locale, UiDictionary> = {
  de: deUi,
  en: enUi,
};

export { deUi, enUi };
