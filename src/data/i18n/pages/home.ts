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
    primaryButton: string;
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
      title: 'DJ Hulk – House, Afro House & Tech House DJ aus Stuttgart',
      description: 'DJ Hulk ist das Electronic-Music-Projekt von Holger Kampffmeyer aus Stuttgart: House, Afro House und Tech House für Clubs, Firmenfeiern und Straßenfeste.',
    },
    hero: {
      dj: {
        title: 'DJ Hulk',
        category: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
        description: 'DJ für Clubs, Firmenfeiern, Straßenfeste und Sektempfänge – auf Wunsch mit kompletter PA-, Licht- und Mikrofontechnik.',
        primaryButton: 'Mehr über DJ Hulk',
        secondaryButton: 'Booking & EPK',
      },
      mixes: {
        title: 'Mixes mit Tracklists',
        category: 'Weekly DJ Mixes',
        description: 'Jeden Sonntag ein neuer Mix auf Mixcloud – mit vollständiger Tracklist.',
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
      title: 'DJ Hulk – Electronic Music aus Stuttgart',
      paragraph1: '<strong>DJ Hulk</strong> ist das Electronic-Music-Projekt von Holger Kampffmeyer aus Stuttgart. Seit Jahren legt er House, Afro House, Tech House, Techno und Drum n Bass auf – von Clubnächten über Firmenfeiern und Straßenfeste bis zu Sektempfängen.',
      paragraph2: 'Als Mitgründer von <strong>ToMaTe Stuttgart n.e.V.</strong> und des <strong>EM3F Festivals</strong> sowie <strong>Resident DJ</strong> bei 365 FM Radio und CouchRadio ist er in der Stuttgarter Electronic-Szene verwurzelt.',
      button: 'Mehr über DJ Hulk',
      imageAlt: 'DJ Hulk',
    },
    mixes: {
      label: 'Mixcloud',
      title: 'Weekly DJ Mixes',
      paragraph: 'Jeden Sonntag veröffentliche ich einen neuen Mix der Reihe <strong>Weekly Sunday House Mix</strong> auf Mixcloud – meist House, Tech House, Deep House und Afro House. Jeder Mix kommt mit vollständiger Tracklist; viele entstehen als <strong>B2B-Collaboration</strong> mit DJs aus aller Welt.',
      items: [
        'Gym Session - High Energy Workouts',
        'Drive / Relax - Cruising Vibes',
        'Focus / Work - Konzentration',
        'Pre-Party - Party Warm-Up',
      ],
      primaryButton: 'Zu den Mixes',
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
        'Auf Anlass und Publikum abgestimmtes Set – vom Sektempfang bis zur Primetime',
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
      title: 'DJ Hulk – House, Afro House & Tech House DJ from Stuttgart',
      description: "DJ Hulk is Holger Kampffmeyer's electronic music project from Stuttgart: house, Afro house and tech house for clubs, corporate events and street festivals.",
    },
    hero: {
      dj: {
        title: 'DJ Hulk',
        category: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
        description: 'DJ for clubs, corporate events, street festivals and receptions – optionally with complete PA, lighting and microphone equipment.',
        primaryButton: 'More about DJ Hulk',
        secondaryButton: 'Booking & EPK',
      },
      mixes: {
        title: 'Mixes with tracklists',
        category: 'Weekly DJ Mixes',
        description: 'A new mix every Sunday on Mixcloud – with full tracklists.',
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
      title: 'DJ Hulk – Electronic Music from Stuttgart',
      paragraph1: '<strong>DJ Hulk</strong> is the electronic music project of Holger Kampffmeyer from Stuttgart. For years he has been playing house, Afro house, tech house, techno and drum n bass – from club nights and corporate events to street festivals and drinks receptions.',
      paragraph2: 'As a co-founder of <strong>ToMaTe Stuttgart n.e.V.</strong> and the <strong>EM3F Festival</strong>, and a <strong>resident DJ</strong> at 365 FM Radio and CouchRadio, he is rooted in Stuttgart\'s electronic music scene.',
      button: 'More about DJ Hulk',
      imageAlt: 'DJ Hulk',
    },
    mixes: {
      label: 'Mixcloud',
      title: 'Weekly DJ Mixes',
      paragraph: 'Every Sunday I publish a new mix in the <strong>Weekly Sunday House Mix</strong> series on Mixcloud – mostly house, tech house, deep house and Afro house. Every mix comes with a full tracklist; many are <strong>B2B collaborations</strong> with DJs from all over the world.',
      items: [
        'Gym session - high-energy workouts',
        'Drive / relax - cruising vibes',
        'Focus / work - concentration',
        'Pre-party - party warm-up',
      ],
      primaryButton: 'View mixes',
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
        'Sets tailored to the occasion and audience – from drinks reception to primetime',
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
