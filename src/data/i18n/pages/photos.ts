import type { Locale } from '../../../types/i18n';

export interface PhotosPageText {
  seo: {
    title: string;
    description: string;
  };
  heroTitle: string;
  heroSubtitle: string;
  about: {
    heading: string;
    introBefore: string;
    collective: string;
    introAfter: string;
    festivalBefore: string;
    festival: string;
    festivalAfter: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
  };
  more: {
    heading: string;
    text: string;
    galleryButton: string;
  };
  photos: {
    src: string;
    alt: string;
  }[];
}

export const photosPageText: Record<Locale, PhotosPageText> = {
  de: {
    seo: {
      title: 'DJ Fotos - Electronic Music Family and Friends Festival',
      description:
        'Fotos vom Electronic Music Family and Friends Festival (EM3F). DJ Hulk\'s Festival-Fotogalerie mit Eindrücken vom Event. Jetzt ansehen und inspirieren lassen!',
    },
    heroTitle: 'DJ Fotos',
    heroSubtitle: 'Eindrücke von Events und Festivals',
    about: {
      heading: 'Electronic Music Family and Friends Festival',
      introBefore: 'Als Mitgründer des DJ Kollektivs ',
      collective: 'ToMaTe Stuttgart n.e.V.',
      introAfter: ' organisiere ich Veranstaltungen für Elektronische Musik.',
      festivalBefore: 'Das jährlich stattfindende ',
      festival: 'Electronic Music Family and Friends Festival',
      festivalAfter: ' ist ein Highlight für alle Electronic Music Liebhaber in der Region Stuttgart.',
    },
    gallery: {
      eyebrow: 'Galerie',
      heading: 'Event Fotos',
    },
    more: {
      heading: 'Mehr Videos',
      text: 'Schau dir auch meine Videos auf YouTube und die Galerie auf der DJ Hulk Seite an.',
      galleryButton: 'Video Galerie',
    },
    photos: [
      { src: '/img/em3f/DSC_2142.webp', alt: 'DJ Hulk EM3F Festival Foto 1' },
      { src: '/img/em3f/DSC_2157.webp', alt: 'DJ Hulk EM3F Festival Foto 2' },
      { src: '/img/em3f/DSC_2289.webp', alt: 'DJ Hulk EM3F Festival Foto 3' },
      { src: '/img/em3f/DSC_2305.webp', alt: 'DJ Hulk EM3F Festival Foto 4' },
      { src: '/img/em3f/DSC_2308.webp', alt: 'DJ Hulk EM3F Festival Foto 5' },
      { src: '/img/em3f/DSC_2311.webp', alt: 'DJ Hulk EM3F Festival Foto 6' },
      { src: '/img/em3f/DSC_2315.webp', alt: 'DJ Hulk EM3F Festival Foto 7' },
      { src: '/img/em3f/DSC_2316.webp', alt: 'DJ Hulk EM3F Festival Foto 8' },
      { src: '/img/em3f/DSC_2320.webp', alt: 'DJ Hulk EM3F Festival Foto 9' },
      { src: '/img/em3f/DSC_2386.webp', alt: 'DJ Hulk EM3F Festival Foto 10' },
      { src: '/img/em3f/DSC_2451.webp', alt: 'DJ Hulk EM3F Festival Foto 11' },
      { src: '/img/em3f/DSC_2583.webp', alt: 'DJ Hulk EM3F Festival Foto 12' },
      { src: '/img/em3f/UP8A7720.webp', alt: 'DJ Hulk EM3F Festival Foto 13' },
      { src: '/img/em3f/UP8A7733.webp', alt: 'DJ Hulk EM3F Festival Foto 14' },
      { src: '/img/em3f/UP8A7778.webp', alt: 'DJ Hulk EM3F Festival Foto 15' },
      { src: '/img/em3f/UP8A8078.webp', alt: 'DJ Hulk EM3F Festival Foto 16' },
    ],
  },
  en: {
    seo: {
      title: 'DJ photos - Electronic Music Family and Friends Festival',
      description:
        'Photos from the Electronic Music Family and Friends Festival (EM3F). DJ Hulk\'s festival photo gallery with impressions from the event. Take a look and get inspired!',
    },
    heroTitle: 'DJ photos',
    heroSubtitle: 'Impressions from events and festivals',
    about: {
      heading: 'Electronic Music Family and Friends Festival',
      introBefore: 'As a co-founder of the DJ collective ',
      collective: 'ToMaTe Stuttgart n.e.V.',
      introAfter: ', I organize events for electronic music.',
      festivalBefore: 'The annual ',
      festival: 'Electronic Music Family and Friends Festival',
      festivalAfter: ' is a highlight for all electronic music lovers in the Stuttgart region.',
    },
    gallery: {
      eyebrow: 'Gallery',
      heading: 'Event photos',
    },
    more: {
      heading: 'More videos',
      text: 'Also check out my videos on YouTube and the gallery on the DJ Hulk page.',
      galleryButton: 'Video gallery',
    },
    photos: [
      { src: '/img/em3f/DSC_2142.webp', alt: 'DJ Hulk EM3F Festival photo 1' },
      { src: '/img/em3f/DSC_2157.webp', alt: 'DJ Hulk EM3F Festival photo 2' },
      { src: '/img/em3f/DSC_2289.webp', alt: 'DJ Hulk EM3F Festival photo 3' },
      { src: '/img/em3f/DSC_2305.webp', alt: 'DJ Hulk EM3F Festival photo 4' },
      { src: '/img/em3f/DSC_2308.webp', alt: 'DJ Hulk EM3F Festival photo 5' },
      { src: '/img/em3f/DSC_2311.webp', alt: 'DJ Hulk EM3F Festival photo 6' },
      { src: '/img/em3f/DSC_2315.webp', alt: 'DJ Hulk EM3F Festival photo 7' },
      { src: '/img/em3f/DSC_2316.webp', alt: 'DJ Hulk EM3F Festival photo 8' },
      { src: '/img/em3f/DSC_2320.webp', alt: 'DJ Hulk EM3F Festival photo 9' },
      { src: '/img/em3f/DSC_2386.webp', alt: 'DJ Hulk EM3F Festival photo 10' },
      { src: '/img/em3f/DSC_2451.webp', alt: 'DJ Hulk EM3F Festival photo 11' },
      { src: '/img/em3f/DSC_2583.webp', alt: 'DJ Hulk EM3F Festival photo 12' },
      { src: '/img/em3f/UP8A7720.webp', alt: 'DJ Hulk EM3F Festival photo 13' },
      { src: '/img/em3f/UP8A7733.webp', alt: 'DJ Hulk EM3F Festival photo 14' },
      { src: '/img/em3f/UP8A7778.webp', alt: 'DJ Hulk EM3F Festival photo 15' },
      { src: '/img/em3f/UP8A8078.webp', alt: 'DJ Hulk EM3F Festival photo 16' },
    ],
  },
};
