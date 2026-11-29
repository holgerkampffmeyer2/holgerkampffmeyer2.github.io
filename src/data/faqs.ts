import type { Locale } from '../types/i18n';
import faqData from './faqs.json';

export interface Faq {
  id: string;
  question: string;
  answer: string;
  pages: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

function pageIds(pageId: string, locale: Locale): string[] {
  if (locale === 'de') return [pageId];
  return [pageId.endsWith('-en') ? pageId : `${pageId}-en`, pageId];
}

export function getFaqsForPage(pageId: string, locale: Locale = 'de'): FaqItem[] {
  const ids = pageIds(pageId, locale);
  return faqData.faqs
    .filter((faq) => faq.pages.some((page) => ids.includes(page)))
    .map(({ question, answer }) => ({ question, answer }));
}

export function getFaqSchema(pageId: string, locale: Locale = 'de') {
  const faqs = getFaqsForPage(pageId, locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}
