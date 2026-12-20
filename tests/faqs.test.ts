import { describe, expect, it } from 'vitest';
import { getFaqSchema, getFaqsForPage } from '../src/data/faqs';

describe('FAQ localization', () => {
  it('returns only German FAQs for the German homepage', () => {
    const faqs = getFaqsForPage('index', 'de');

    expect(faqs).toHaveLength(1);
    expect(faqs[0].question).toBe('Du hast Fragen zur Vermietung?');
    expect(faqs[0].answer).toContain('Meine Vermietungsseite ist umgezogen.');
  });

  it('returns only English FAQs for the English homepage', () => {
    const faqs = getFaqsForPage('index', 'en');

    expect(faqs).toHaveLength(1);
    expect(faqs[0].question).toBe('Questions about equipment rental?');
    expect(faqs[0].answer).toContain('My rental site has moved.');
    expect(faqs.some((faq) => /[äöüß]|Vermietung/.test(`${faq.question} ${faq.answer}`))).toBe(false);
  });

  it('keeps booking FAQs monolingual on both locales', () => {
    const de = getFaqsForPage('booking-de', 'de');
    const en = getFaqsForPage('booking-en', 'en');

    expect(de.length).toBeGreaterThan(0);
    expect(en.length).toBeGreaterThan(0);
    expect(de.some((faq) => /How|What|Do you/.test(faq.question))).toBe(false);
    expect(en.some((faq) => /[äöüß]|Wie|Was|Spielst|Fährst/.test(faq.question))).toBe(false);
  });

  it('answers the techno/house DJ booking query in both locales', () => {
    const de = getFaqsForPage('booking-de', 'de');
    const en = getFaqsForPage('booking-en', 'en');

    expect(de.some((faq) => /Techno- oder House-DJ in Stuttgart/.test(faq.question))).toBe(true);
    expect(en.some((faq) => /techno or house DJ in Stuttgart/i.test(faq.question))).toBe(true);
  });

  it('uses the same localized set for the FAQ schema', () => {
    const schema = getFaqSchema('index', 'en');
    const questions = schema.mainEntity.map((entity: { name: string }) => entity.name);

    expect(questions).toEqual(['Questions about equipment rental?']);
  });
});
