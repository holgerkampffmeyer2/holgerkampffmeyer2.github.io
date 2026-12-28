import type { Locale } from '../../../types/i18n';

interface EventCopy {
  title: string;
  location: string;
  description: string;
}

const de = {
  seo: {
    title: 'DJ Hulk - Electronic Music DJ Stuttgart',
    description: 'DJ Hulk - House, Afro House, Tech House, Deep House, Funky House, Jackin House & Techno DJ aus Stuttgart. DJ buchen für Clubs, Festivals, Firmenfeiern und Events. Wöchentliche Mixes auf Mixcloud.',
    webPageName: 'DJ Hulk - Electronic Music DJ Stuttgart',
    localBusinessName: 'DJ Hulk - Holger Kampffmeyer',
    localBusinessDescription: 'House-, Afro-House- und Techno-DJ aus Stuttgart. DJ buchen für Clubs, Festivals, Firmenfeiern, Straßenfeste und Sektempfänge. Auch Tech House, Deep House, Funky House, Jackin House und Drum n Bass.',
  },
  hero: {
    eyebrow: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
    title: 'DJ Hulk',
    subtitle: 'Stuttgarter DJ für elektronische Musik - House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
    ctaInfo: 'Infos zu DJ Hulk',
    ctaMixes: 'Meine DJ Mixes',
    ctaBooking: 'Booking & EPK',
  },
  sectionNav: [
    { id: 'djing', label: 'DJing' },
    { id: 'galerie', label: 'Videos' },
    { id: 'mixes', label: 'Mixes' },
    { id: 'veranstaltungsarchiv', label: 'Events' },
    { id: 'radio', label: 'Radio' },
    { id: 'resident-advisor', label: 'RA' },
    { id: 'spotify', label: 'Spotify' },
    { id: 'kontakt', label: 'Kontakt' },
  ],
  seoSummary: {
    heading: 'Über DJ Hulk',
    text: 'DJ Hulk ist ein elektronischer DJ aus Stuttgart, spezialisiert auf House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno und Drum n Bass. Hier findest du Informationen zu Auftritten, Mixes, Festival-Projekte und Technik-Verleih.',
  },
  djing: {
    eyebrow: 'DJing',
    heading: 'DJ Hulk - DJ für Elektronische Musik',
    intro: 'Unter meinem Alter Ego DJ Hulk betätige ich mich als DJ für elektronische Musik. Auf Mixcloud veröffentliche ich wöchentliche DJ-Mixe (Weekly Sunday House Mix) mit den besten House und Tech House Tracks.',
    repertoire: 'Mein musikalisches Repertoire umfasst neben diversen House-Stilrichtungen (Deep, Funky, Jackin, Afro und Latin House) auch Drum n Bass, R&B, 2000er Hip-Hop, Reggae sowie Eurodance der 90er - 2000er Jahre.',
    collectiveBefore: 'Als Mitgründer des DJ Kollektivs ',
    collectiveAfter: ' organisiere ich Veranstaltungen für Elektronische Musik wie beispielsweise das jährlich stattfindende ',
    collectiveEnd: '.',
    venuesLead: 'Ich habe in besonderen Venues in ',
    venuesAfterStuttgart: ' wie ',
    venuesAfterRomy: ', ',
    venuesAfterEx: ' und ',
    venuesAfterJones: ' aufgelegt. ',
    venuesFinal: 'Ich spiele am liebsten House, Deep House, Funky House und Jackin House - ab und zu mit Afro House, Techno und Drum n Bass gewürzt.',
    ctaWeekly: 'Weekly DJ Mixes',
    ctaAll: 'All Mixes',
    ctaFestival: 'EM3F Electronic Music Festival',
    imageAlt: 'DJ Hulk Stuttgart Tech House',
  },
  videos: {
    eyebrow: 'Videos',
    heading: 'Meine Videos',
    text: 'Event-Aufnahmen, Aftermovies und Party-Sessions auf meinem YouTube-Kanal.',
    cta: 'Alle Videos ansehen',
  },
  mixes: {
    eyebrow: 'Mixcloud',
    heading: 'Weekly DJ Mixes',
    text: 'Jeden Sonntag veröffentliche ich einen neuen Mix auf Mixcloud - House, Tech House, Deep House, Latin House und mehr. Viele Mixes sind B2B Collaborations mit DJs aus aller Welt.',
    searchPlaceholder: 'Nach Interpret, Titel oder Stichwort suchen...',
    searchAriaLabel: 'Mixes durchsuchen',
    cta: 'Alle Mixes ansehen',
  },
  events: {
    eyebrow: 'Veranstaltungsarchiv',
    heading: 'Ausgewählte Veranstaltungen & Flyer',
    text: 'Eine Auswahl vergangener Gigs, Festivals und Clubnächte.',
    flyerAltPrefix: 'Flyer:',
    items: {
      '20-jahre-propp': {
        title: '20 Jahre Propp Friseure',
        location: 'Propp Friseursalon',
        description: 'Jubiläumsparty und Firmenfest mit DJ Hulk.',
      },
      'boho-vibes': {
        title: 'Boho Vibes',
        location: 'Mauritius Stuttgart Süd',
        description: 'Sommerparty, bei der ich als DJ mitgewirkt habe.',
      },
      'adp-afterhour': {
        title: 'ADP Afterhour Clubbing',
        location: 'Vector, Stuttgart',
        description: 'Afterhour / Firmenfeier, bei der ich als DJ für die musikalische Gestaltung verantwortlich war.',
      },
      'adp-evening-event': {
        title: 'ADP Evening Event 2023',
        location: 'Vector Stuttgart',
        description: 'DJ Auftritt bei einer Firmenveranstaltung.',
      },
      'romys-clubnight': {
        title: "Romy's Clubnight 2023",
        location: "Romy's Club, Stuttgart",
        description: 'Clubnight mit elektronischer Musik bei der ich als DJ und Mit-Organisator mitgewirkt habe.',
      },
      'em3f-2024': {
        title: 'EM3F Festival 2024',
        location: 'Kulturinsel Stuttgart',
        description: 'Festival mit lokalen & internationalen DJ Acts. Als DJ und Mit-Organisator.',
      },
      'entdeckerfest-2025': {
        title: 'Entdeckerfest 2025',
        location: 'Echterdingen',
        description: 'Jährliches Stadtteilfest mit elektronischer Musik.',
      },
      'entdeckerfest-2026': {
        title: 'Entdeckerfest 2026',
        location: 'Echterdingen',
        description: 'Jährliches Stadtteilfest mit elektronischer Musik.',
      },
      'schmellbackyard-crosslauf-2026': {
        title: 'Schmellbackyard Crosslauf',
        location: 'Schmellbachtal, Leinfelden-Echterdingen',
        description: 'Crosslauf im Schmellbachtal, bei dem ich die Veranstaltungstechnik für Sound und Licht gestellt und das Event musikalisch begleitet habe.',
      },
      'firmenweihnachtsfeier-ostfildern-2026': {
        title: 'Firmenweihnachtsfeier Ostfildern',
        location: 'Ostfildern-Nellingen',
        description: 'DJ Auftritt auf der Firmenweihnachtsfeier mit Afro House, House und 90s Dance für ca. 50 Gäste.',
      },
    } as Record<string, EventCopy>,
  },
  radio: {
    eyebrow: 'Radio',
    heading: 'Resident DJ bei Web-Radios',
    text: 'Als Resident DJ bin ich regelmäßig bei verschiedenen Online-Radiostationen zu hören. 24/7 Electronic Music Streams mit Live-DJ-Sessions am Wochenende.',
    radio365: {
      tagline: 'Electronic Music 24/7',
      text: '365 FM Radio - elektronische Musik 24/7. Die heißesten Beats und die besten DJs direkt aus der Szene.',
    },
    couchRadio: {
      tagline: 'Finest Deep House & Tech House',
      text: 'CouchRadio - Welcome to the Stream! Finest Deep House, Progressive, Vocal, Tech House and more 24/7.',
    },
    certificateText: 'Ehrenmitglied beim Verein 365 FM Radio:',
    certificateAlt: 'Ehrenurkunde 365 FM Radio',
  },
  residentAdvisor: {
    eyebrow: 'Resident Advisor',
    heading: 'Mein Resident Advisor Profil',
    textBefore: 'Hier findest du alle meine Gigs, eine kurze Biografie und einige Mixes. ',
    linkLabel: 'Besuche mein Resident Advisor Profil',
  },
  spotify: {
    eyebrow: 'Spotify',
    heading: 'Meine Spotify Playlist',
    text: 'Wöchentlich aktualisierte Playlist mit den besten House Tunes!',
  },
  contact: {
    eyebrow: 'Kontakt',
    heading: 'Buch mich für dein Event!',
    text: 'Du planst eine Party oder Veranstaltung? Ich trete gerne als DJ bei dir auf.',
    ctaBooking: 'Booking & EPK',
    email: 'holger.kampffmeyer+dj@gmail.com',
  },
};

const en = {
  seo: {
    title: 'DJ Hulk - Electronic Music DJ Stuttgart',
    description: 'DJ Hulk - house, Afro house, tech house, deep house, funky house, jackin house and techno DJ from Stuttgart. Book a DJ for clubs, festivals, corporate events, street festivals and receptions. Weekly mixes on Mixcloud.',
    webPageName: 'DJ Hulk - Electronic Music DJ Stuttgart',
    localBusinessName: 'DJ Hulk - Holger Kampffmeyer',
    localBusinessDescription: 'House, Afro house and techno DJ from Stuttgart. Book a DJ for clubs, festivals, corporate events, street festivals and receptions. Also tech house, deep house, funky house, jackin house and drum and bass.',
  },
  hero: {
    eyebrow: 'House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
    title: 'DJ Hulk',
    subtitle: 'Stuttgart-based DJ for electronic music - House, Afro House, Tech House, Deep House, Funky House, Jackin House, Techno, Drum n Bass',
    ctaInfo: 'About DJ Hulk',
    ctaMixes: 'My DJ mixes',
    ctaBooking: 'Booking & EPK',
  },
  sectionNav: [
    { id: 'djing', label: 'DJing' },
    { id: 'galerie', label: 'Videos' },
    { id: 'mixes', label: 'Mixes' },
    { id: 'veranstaltungsarchiv', label: 'Events' },
    { id: 'radio', label: 'Radio' },
    { id: 'resident-advisor', label: 'RA' },
    { id: 'spotify', label: 'Spotify' },
    { id: 'kontakt', label: 'Contact' },
  ],
  seoSummary: {
    heading: 'About DJ Hulk',
    text: 'DJ Hulk is an electronic music DJ from Stuttgart specializing in house, Afro house, tech house, deep house, funky house, jackin house, techno and drum n bass. Here you will find information about gigs, mixes, festival projects and equipment rental.',
  },
  djing: {
    eyebrow: 'DJing',
    heading: 'DJ Hulk - Electronic Music DJ',
    intro: 'Under my alter ego DJ Hulk, I perform as an electronic music DJ. On Mixcloud I publish weekly DJ mixes (Weekly Sunday House Mix) featuring the best house and tech house tracks.',
    repertoire: 'My musical repertoire covers various house styles (deep, funky, jackin, Afro and Latin house) as well as drum n bass, R&B, 2000s hip-hop, reggae and 90s to 2000s Eurodance.',
    collectiveBefore: 'As a co-founder of the DJ collective ',
    collectiveAfter: ' I organize electronic music events such as the annual ',
    collectiveEnd: '.',
    venuesLead: 'I have played at special venues in ',
    venuesAfterStuttgart: ' such as ',
    venuesAfterRomy: ', ',
    venuesAfterEx: ' and ',
    venuesAfterJones: '. ',
    venuesFinal: 'My favourite sounds are house, deep house, funky house and jackin house - occasionally spiced up with Afro house, techno and drum n bass.',
    ctaWeekly: 'Weekly DJ Mixes',
    ctaAll: 'All Mixes',
    ctaFestival: 'EM3F Electronic Music Festival',
    imageAlt: 'DJ Hulk Stuttgart Tech House',
  },
  videos: {
    eyebrow: 'Videos',
    heading: 'My videos',
    text: 'Event recordings, aftermovies and party sessions on my YouTube channel.',
    cta: 'Watch all videos',
  },
  mixes: {
    eyebrow: 'Mixcloud',
    heading: 'Weekly DJ Mixes',
    text: 'Every Sunday I publish a new mix on Mixcloud - house, tech house, deep house, latin house and more. Many mixes are B2B collaborations with DJs from all over the world.',
    searchPlaceholder: 'Search by artist, title, or keyword...',
    searchAriaLabel: 'Search mixes',
    cta: 'View all mixes',
  },
  events: {
    eyebrow: 'Event archive',
    heading: 'Selected events & flyers',
    text: 'A selection of past gigs, festivals and club nights.',
    flyerAltPrefix: 'Flyer:',
    items: {
      '20-jahre-propp': {
        title: '20 Jahre Propp Friseure',
        location: 'Propp Friseursalon',
        description: 'Anniversary party and company celebration with DJ Hulk.',
      },
      'boho-vibes': {
        title: 'Boho Vibes',
        location: 'Mauritius Stuttgart Süd',
        description: 'Summer party where I performed as a DJ.',
      },
      'adp-afterhour': {
        title: 'ADP Afterhour Clubbing',
        location: 'Vector, Stuttgart',
        description: 'Afterhour / company party where I was responsible for the music as a DJ.',
      },
      'adp-evening-event': {
        title: 'ADP Evening Event 2023',
        location: 'Vector Stuttgart',
        description: 'DJ performance at a company event.',
      },
      'romys-clubnight': {
        title: "Romy's Clubnight 2023",
        location: "Romy's Club, Stuttgart",
        description: 'Club night with electronic music where I performed as a DJ and co-organizer.',
      },
      'em3f-2024': {
        title: 'EM3F Festival 2024',
        location: 'Kulturinsel Stuttgart',
        description: 'Festival with local and international DJ acts. As a DJ and co-organizer.',
      },
      'entdeckerfest-2025': {
        title: 'Entdeckerfest 2025',
        location: 'Echterdingen',
        description: 'Annual neighbourhood festival with electronic music.',
      },
      'entdeckerfest-2026': {
        title: 'Entdeckerfest 2026',
        location: 'Echterdingen',
        description: 'Annual neighbourhood festival with electronic music.',
      },
      'schmellbackyard-crosslauf-2026': {
        title: 'Schmellbackyard Crosslauf',
        location: 'Schmellbachtal, Leinfelden-Echterdingen',
        description: 'Cross run in the Schmellbachtal where I provided the sound and lighting equipment and accompanied the event musically.',
      },
      'firmenweihnachtsfeier-ostfildern-2026': {
        title: 'Company Christmas Party Ostfildern',
        location: 'Ostfildern-Nellingen',
        description: 'DJ set at the company Christmas party with Afro House, House and 90s dance for around 50 guests.',
      },
    } as Record<string, EventCopy>,
  },
  radio: {
    eyebrow: 'Radio',
    heading: 'Resident DJ at web radios',
    text: 'As a resident DJ, I regularly appear on various online radio stations. 24/7 electronic music streams with live DJ sessions on weekends.',
    radio365: {
      tagline: 'Electronic Music 24/7',
      text: '365 FM Radio - electronic music 24/7. The hottest beats and the best DJs straight from the scene.',
    },
    couchRadio: {
      tagline: 'Finest Deep House & Tech House',
      text: 'CouchRadio - Welcome to the Stream! Finest Deep House, Progressive, Vocal, Tech House and more 24/7.',
    },
    certificateText: 'Honorary member of the 365 FM Radio association:',
    certificateAlt: '365 FM Radio certificate of honour',
  },
  residentAdvisor: {
    eyebrow: 'Resident Advisor',
    heading: 'My Resident Advisor profile',
    textBefore: 'Here you will find all my gigs, a short biography and some mixes. ',
    linkLabel: 'Visit my Resident Advisor profile',
  },
  spotify: {
    eyebrow: 'Spotify',
    heading: 'My Spotify playlist',
    text: 'Playlist updated weekly with the best house tunes!',
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Book me for your event!',
    text: 'Planning a party or event? I would love to perform as your DJ.',
    ctaBooking: 'Booking & EPK',
    email: 'holger.kampffmeyer+dj@gmail.com',
  },
};

export const djPageText: Record<Locale, typeof de> = { de, en };
