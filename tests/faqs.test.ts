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

  it('answers the house/Afro house/techno DJ booking query in both locales', () => {
    const de = getFaqsForPage('booking-de', 'de');
    const en = getFaqsForPage('booking-en', 'en');

    expect(de.some((faq) => /House-, Afro-House- oder Techno-DJ in Stuttgart/.test(faq.question))).toBe(true);
    expect(en.some((faq) => /house, Afro house or techno DJ in Stuttgart/i.test(faq.question))).toBe(true);

    const deGenres = de.find((faq) => /Musikrichtung/.test(faq.question))?.answer ?? '';
    const enGenres = en.find((faq) => /What music do you play/i.test(faq.question))?.answer ?? '';
    for (const genre of ['Deep House', 'Funky House', 'Jackin House', 'Drum n Bass']) {
      expect(deGenres).toContain(genre);
      expect(enGenres).toMatch(new RegExp(genre, 'i'));
    }
  });

  it('covers corporate events, street festivals, receptions and complete equipment', () => {
    const de = getFaqsForPage('booking-de', 'de');
    const en = getFaqsForPage('booking-en', 'en');

    expect(de.some((faq) => /Firmenfeier, Straßenfest oder Sektempfang/.test(faq.question))).toBe(true);
    expect(de.some((faq) => /Anlage, Licht und Mikrofon/.test(faq.question))).toBe(true);
    expect(en.some((faq) => /corporate event, street festival or reception/i.test(faq.question))).toBe(true);
    expect(en.some((faq) => /sound system, lighting and microphone/i.test(faq.question))).toBe(true);
  });

  it('uses the same localized set for the FAQ schema', () => {
    const schema = getFaqSchema('index', 'en');
    const questions = schema.mainEntity.map((entity: { name: string }) => entity.name);

    expect(questions).toEqual(['Questions about equipment rental?']);
  });
});
