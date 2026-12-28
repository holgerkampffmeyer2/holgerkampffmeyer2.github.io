import type { Locale } from '../../../types/i18n';

export interface HomePageText {
  seo: {
    title: string;
    description: string;
  };
  hero: {
    dj: {
      title: string;
      category: string;
      description: string;
      primaryButton: string;
      secondaryButton: string;
    };
    mixes: {
      title: string;
      category: string;
      description: string;
      button: string;
    };
    work: {
      title: string;
      category: string;
      description: string;
      button: string;
    };
    rental: {
      title: string;
      category: string;
      description: string;
      button: string;
    };
  };
  djing: {
    label: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    button: string;
    imageAlt: string;
  };
  mixes: {
    label: string;
    title: string;
    paragraph: string;
    items: string[];
    collaboration: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
  openSource: {
    label: string;
    title: string;
    paragraph: string;
    tools: { name: string; description: string }[];
    button: string;
    imageAlt: string;
  };
  booking: {
    label: string;
    title: string;
    intro: string;
    bullets: string[];
    viewButton: string;
    pdfButton: string;
    pdfHref: string;
    factsTitle: string;
    facts: { label: string; value: string }[];
  };
  contact: {
    label: string;
    title: string;
    paragraph: string;
    email: string;
    bookButton: string;
    rentButton: string;
    mapTitle: string;
  };
}

export const homePageText: Record<Locale, HomePageText> = {
  de: {
    seo: {
      title: 'DJ Hulk - Electronic Music DJ aus Stuttgart',
      description: 'DJ Hulk - Holger Kampffmeyer. House, Afro House, Tech House, Deep House, Funky House, Jackin House und Techno DJ aus Stuttgart für Clubs, Firmenfeiern, Straßenfeste und Sektempfänge – auf Wunsch mit kompletter Technik.',
    },
    hero: {
      dj: {
        title: 'DJ Hulk',
        category: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
        description: 'Stuttgarter DJ für elektronische Musik - House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
        primaryButton: 'Mehr über DJ Hulk',
        secondaryButton: 'Booking & EPK',
      },
      mixes: {
        title: 'Mixes mit Tracklists',
        category: 'Weekly DJ Mixes',
        description: 'Jeden Sonntag neuer Mix - House, Tech House, Deep House. Mit vollständiger Tracklist und optimiert für Gym, Drive, Work oder Party.',
        button: 'Zu den Mixes',
      },
      work: {
        title: 'Work',
        category: 'DevOps & Platform Engineering',
        description: 'Holger Kampffmeyer - Director DevOps bei Vector. AI Agentic Development, Platform Engineering, Cloud Native.',
        button: 'Mehr erfahren',
      },
      rental: {
        title: 'Technik mieten',
        category: 'Vermietung',
        description: 'PA-Anlagen, Partyboxen, Lichttechnik und DJ-Equipment für deine Veranstaltung in Stuttgart und Umgebung.',
        button: 'Zur Vermietung',
      },
    },
    djing: {
      label: 'DJing',
      title: 'DJ Hulk - DJ für Elektronische Musik',
      paragraph1: 'Unter meinem Alter Ego <strong>DJ Hulk</strong> bin ich seit Jahren als DJ für elektronische Musik aktiv. Ich lege bei privaten Partys, Firmenevents und kleineren Veranstaltungen auf - immer mit dem Fokus auf House, Techno und Drum n Bass.',
      paragraph2: 'Auf <strong>Mixcloud</strong> veröffentliche ich wöchentliche DJ-Mixe und bin <strong>Resident DJ</strong> bei verschiedenen Online-Radiostationen.',
      button: 'Mehr über mich als DJ',
      imageAlt: 'DJ Hulk',
    },
    mixes: {
      label: 'Mixcloud',
      title: 'Weekly DJ Mixes',
      paragraph: 'Jeden Sonntag veröffentliche ich einen neuen DJ Mix auf Mixcloud. Die Mixes beinhalten vollständige Tracklists und sind sorgfältig für verschiedene Anlässe zusammengestellt - perfekt für das Training im Fitnessstudio, entspannte Fahrten im Auto, konzentriertes Arbeiten oder die Aufwärmphase vor einer Party.',
      items: [
        'Gym Session - High Energy Workouts',
        'Drive / Relax - Cruising Vibes',
        'Focus / Work - Konzentration',
        'Pre-Party - Party Warm-Up',
      ],
      collaboration: 'Viele Mixes sind <strong>B2B Collaborations</strong> mit DJs aus aller Welt.',
      primaryButton: 'Zu den Mixes',
      secondaryButton: 'Mehr über DJ Hulk',
      imageAlt: 'DJ Hulk Mix on Mixcloud',
    },
    openSource: {
      label: 'Open Source',
      title: 'DJ Tools & Utilities',
      paragraph: 'Für das Mastering und die Vorbereitung meiner Musik-Tracks habe ich einige <strong>Open Source Tools</strong> entwickelt, die ich auf GitHub zur Verfügung stelle.',
      tools: [
        { name: 'remotion_teaser', description: 'AI-generierte Video-Teaser für DJ Mixes (Remotion)' },
        { name: 'wav-to-aac-converter', description: 'Konvertiert WAV zu AAC/MP3, optimiert Lautstärke, extrahiert Metadaten' },
        { name: 'organize_mp3s', description: 'Organisiert MP3-Dateien nach Artist, Album und Track' },
        { name: 'generate-mixcloud-tracklist', description: 'Erstellt Tracklists aus Rekordbox CUE-Dateien' },
      ],
      button: 'Alle Projekte ansehen',
      imageAlt: 'DJ Tools Open Source Projects',
    },
    booking: {
      label: 'Booking',
      title: 'House, Afro House & Techno DJ in Stuttgart buchen',
      intro: 'Clubnacht, Festival, Firmenfeier oder private Party: Alle Infos zu Sound, Referenzen, technischem Rider und Pressefotos findest du im Booking & EPK.',
      bullets: [
        'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno & Drum n Bass',
        'CDJ-Setup oder eigener DDJ-1000',
        'EPK als PDF & Pressefotos',
        'Stuttgart & deutschlandweit',
      ],
      viewButton: 'DJ in Stuttgart buchen',
      pdfButton: 'EPK als PDF',
      pdfHref: '/files/dj-hulk-epk-de.pdf',
      factsTitle: 'Auf einen Blick',
      facts: [
        { label: 'Genres', value: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass' },
        { label: 'Formate', value: 'Club, Festival, Straßenfest, Firmenfeier, Sektempfang, Private' },
        { label: 'Standort', value: 'Stuttgart / Leinfelden-Echterdingen' },
        { label: 'Preise', value: 'Auf Anfrage' },
      ],
    },
    contact: {
      label: 'Kontakt',
      title: 'Lass uns feiern!',
      paragraph: 'Du planst eine Party oder Veranstaltung? Ich helfe dir gerne bei der Technik oder trete als DJ auf.',
      email: 'holger.kampffmeyer+dj@gmail.com',
      bookButton: 'DJ in Stuttgart buchen',
      rentButton: 'Technik mieten',
      mapTitle: 'Google Maps - Holger Kampffmeyer DJ Dienstleistungen',
    },
  },
  en: {
    seo: {
      title: 'DJ Hulk - Electronic Music DJ from Stuttgart',
      description: 'DJ Hulk - Holger Kampffmeyer. House, Afro house, tech house, deep house, funky house, jackin house and techno DJ from Stuttgart for clubs, corporate events, street festivals and receptions – optionally with complete equipment.',
    },
    hero: {
      dj: {
        title: 'DJ Hulk',
        category: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
        description: 'DJ from Stuttgart playing electronic music - house, Afro house, tech house, deep house, funky house, jackin house, techno, drum and bass',
        primaryButton: 'More about DJ Hulk',
        secondaryButton: 'Booking & EPK',
      },
      mixes: {
        title: 'Mixes with tracklists',
        category: 'Weekly DJ Mixes',
        description: 'New mix every Sunday - house, tech house, deep house. With full tracklists and optimized for the gym, driving, work or a party.',
        button: 'View mixes',
      },
      work: {
        title: 'Work',
        category: 'DevOps & Platform Engineering',
        description: 'Holger Kampffmeyer - Director of DevOps at Vector. AI agentic development, platform engineering, cloud native.',
        button: 'Learn more',
      },
      rental: {
        title: 'Rent equipment',
        category: 'Equipment rental',
        description: 'PA systems, party speakers, lighting and DJ equipment for your event in Stuttgart and the surrounding area.',
        button: 'View rental',
      },
    },
    djing: {
      label: 'DJing',
      title: 'DJ Hulk - DJ for electronic music',
      paragraph1: 'Under my alter ego <strong>DJ Hulk</strong>, I have been active as an electronic music DJ for years. I play at private parties, corporate events and smaller gatherings - always with a focus on house, techno and drum and bass.',
      paragraph2: 'On <strong>Mixcloud</strong> I publish weekly DJ mixes and am a <strong>resident DJ</strong> at various online radio stations.',
      button: 'More about me as a DJ',
      imageAlt: 'DJ Hulk',
    },
    mixes: {
      label: 'Mixcloud',
      title: 'Weekly DJ Mixes',
      paragraph: 'Every Sunday I publish a new DJ mix on Mixcloud. The mixes include full tracklists and are carefully put together for different occasions - perfect for a workout at the gym, a relaxed drive, focused work or warming up before a party.',
      items: [
        'Gym session - high-energy workouts',
        'Drive / relax - cruising vibes',
        'Focus / work - concentration',
        'Pre-party - party warm-up',
      ],
      collaboration: 'Many mixes are <strong>B2B collaborations</strong> with DJs from all over the world.',
      primaryButton: 'View mixes',
      secondaryButton: 'More about DJ Hulk',
      imageAlt: 'DJ Hulk mix on Mixcloud',
    },
    openSource: {
      label: 'Open Source',
      title: 'DJ tools & utilities',
      paragraph: 'For mastering and preparing my music tracks, I have developed a few <strong>open source tools</strong> that I share on GitHub.',
      tools: [
        { name: 'remotion_teaser', description: 'AI-generated video teasers for DJ mixes (Remotion)' },
        { name: 'wav-to-aac-converter', description: 'Converts WAV to AAC/MP3, optimizes volume and extracts metadata' },
        { name: 'organize_mp3s', description: 'Organizes MP3 files by artist, album and track' },
        { name: 'generate-mixcloud-tracklist', description: 'Generates tracklists from Rekordbox CUE files' },
      ],
      button: 'View all projects',
      imageAlt: 'Open source DJ tools projects',
    },
    booking: {
      label: 'Booking',
      title: 'Book a house, Afro house & techno DJ in Stuttgart',
      intro: 'Club night, festival, corporate party or private event: you will find all the details about sound, references, technical rider and press photos in the booking & EPK.',
      bullets: [
        'House, Afro house, tech house, deep house, funky house, jackin house, techno & drum and bass',
        'CDJ setup or my own DDJ-1000',
        'EPK as PDF & press photos',
        'Stuttgart and throughout Germany',
      ],
      viewButton: 'Book a DJ in Stuttgart',
      pdfButton: 'EPK as PDF',
      pdfHref: '/files/dj-hulk-epk-en.pdf',
      factsTitle: 'At a glance',
      facts: [
        { label: 'Genres', value: 'House, Afro house, tech house, deep house, funky house, jackin house, techno, drum and bass' },
        { label: 'Formats', value: 'Club, festival, street festival, corporate event, reception, private' },
        { label: 'Location', value: 'Stuttgart / Leinfelden-Echterdingen' },
        { label: 'Rates', value: 'On request' },
      ],
    },
    contact: {
      label: 'Contact',
      title: "Let's celebrate!",
      paragraph: "Planning a party or event? I'm happy to help with the equipment or perform as a DJ.",
      email: 'holger.kampffmeyer+dj@gmail.com',
      bookButton: 'Book a DJ in Stuttgart',
      rentButton: 'Rent equipment',
      mapTitle: 'Google Maps - Holger Kampffmeyer DJ services',
    },
  },
};
