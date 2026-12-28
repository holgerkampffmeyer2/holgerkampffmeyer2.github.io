import { describe, it, expect } from 'vitest';
import { bookingContent, bookingMailto } from '../src/data/booking.ts';

describe('bookingContent', () => {
  it('provides German and English content', () => {
    expect(Object.keys(bookingContent).sort()).toEqual(['de', 'en']);
  });

  it('uses the expected canonical paths', () => {
    expect(bookingContent.de.seo.path).toBe('/booking');
    expect(bookingContent.en.seo.path).toBe('/en/booking');
    expect(bookingContent.de.seo.alternatePath).toBe('/en/booking');
    expect(bookingContent.en.seo.alternatePath).toBe('/booking');
  });

  it('targets house, Afro house, tech house and event DJ booking searches', () => {
    expect(bookingContent.de.seo.title).toContain('buchen');
    for (const keyword of [
      'House DJ buchen Stuttgart',
      'Afro House DJ buchen Stuttgart',
      'Tech House DJ buchen Stuttgart',
      'DJ Firmenfeier Stuttgart',
      'DJ Straßenfest Stuttgart',
      'DJ Sektempfang Stuttgart',
      'DJ mit Technik Stuttgart',
    ]) {
      expect(bookingContent.de.seo.keywords).toContain(keyword);
    }
    expect(bookingContent.en.seo.description).toMatch(/house, Afro house, tech house, deep house, funky house, jackin house or drum n bass DJ in Stuttgart/i);
    expect(bookingContent.en.seo.description).toMatch(/drum and bass|drum n bass/i);
    expect(bookingContent.en.seo.keywords).toMatch(/afro house DJ Stuttgart/i);
    expect(bookingContent.en.seo.keywords).toMatch(/corporate event DJ Stuttgart/i);
    expect(bookingContent.en.seo.keywords).toMatch(/street festival DJ Stuttgart/i);
    expect(bookingContent.en.seo.keywords).toMatch(/reception DJ Stuttgart/i);
  });

  it('offers corporate events, street festivals, receptions and complete equipment', () => {
    for (const lang of ['de', 'en']) {
      const formats = bookingContent[lang].formats.items.map((item) => `${item.title} ${item.description}`).join(' ');
      expect(formats).toMatch(/Sektempfang|reception/i);
      expect(formats).toMatch(/Straßenfest|street festival/i);
      expect(formats).toMatch(/Firmenfeier|corporate event/i);
      expect(formats).toMatch(/Mikrofon|microphone/i);
      expect(bookingContent[lang].formats.items.some((item) => item.link === 'https://soundundlicht-stuttgart.de/vermietung')).toBe(true);
    }
  });

  it('lists House subgenres and spells out Drum n Bass without Electro as a genre', () => {
    for (const lang of ['de', 'en']) {
      const content = bookingContent[lang];
      const genres = [
        content.facts.find((fact) => fact.label === 'Genres')?.value ?? '',
        ...content.genres.groups.flatMap((group) => group.items),
      ].join(' ');

      for (const subgenre of ['Deep House', 'Funky House', 'Jackin House', 'Afro House', 'Drum n Bass']) {
        expect(genres).toContain(subgenre);
      }
      expect(genres).not.toMatch(/\bDnB\b/);
      expect(content.genres.groups.map((group) => group.title).join(' ')).not.toMatch(/\bElectro\b/);
    }
  });

  it('contains the required booking facts and rider groups', () => {
    for (const lang of ['de', 'en']) {
      const content = bookingContent[lang];
      expect(content.facts.length).toBeGreaterThanOrEqual(6);
      expect(content.rider.groups.length).toBeGreaterThanOrEqual(3);
      expect(content.rider.groups.flatMap((group) => group.items).join(' ')).toMatch(/CDJ/);
      expect(content.rider.groups.flatMap((group) => group.items).join(' ')).toMatch(/DDJ-1000/);
    }
  });

  it('lists press photos with downloads and the Crossi0711 credit', () => {
    for (const lang of ['de', 'en']) {
      const photos = bookingContent[lang].press.photos;
      expect(photos.length).toBeGreaterThanOrEqual(6);
      for (const photo of photos) {
        expect(photo.download.startsWith('/img/press/')).toBe(true);
      }
      const credited = photos.find((photo) => photo.key === 'liveBw');
      expect(credited?.creditUrl).toBe('https://www.instagram.com/crossi0711/');
    }
  });

  it('contains contact, PDF and sharing data', () => {
    for (const lang of ['de', 'en']) {
      const content = bookingContent[lang];
      expect(content.contact.email).toBe('holger.kampffmeyer+dj@gmail.com');
      expect(content.contact.whatsappHref.startsWith('https://wa.me/491711467491')).toBe(true);
      expect(content.press.pdfHref.endsWith(`-${lang}.pdf`)).toBe(true);
      expect(content.share.hashtags).toContain('DJHulk');
      expect(content.share.text.length).toBeGreaterThan(20);
    }
  });

  it('builds a localized booking mailto link', () => {
    const de = bookingMailto('de');
    const en = bookingMailto('en');
    expect(de).toContain('mailto:holger.kampffmeyer+dj@gmail.com');
    expect(de).toContain(encodeURIComponent(bookingContent.de.mail.subject));
    expect(en).toContain(encodeURIComponent(bookingContent.en.mail.subject));
    expect(de).not.toBe(en);
  });
});
