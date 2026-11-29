import type { Locale } from '../../../types/i18n';

export interface VideosPageText {
  seo: {
    title: string;
    description: string;
  };
  heroSubtitle: string;
  youtube: {
    heading: string;
    text: string;
    button: string;
  };
  galleryEyebrow: string;
  more: {
    heading: string;
    text: string;
    button: string;
  };
  videos: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    uploadDate: string;
  }[];
}

export const videosPageText: Record<Locale, VideosPageText> = {
  de: {
    seo: {
      title: 'Videos - DJ Hulk - YouTube Videos und Event-Aufnahmen',
      description:
        'Videos von DJ Hulk - Event-Aufnahmen, Aftermovies, Party-Sessions und Live-Mitschnitte auf YouTube. Entdecke meine besten Mixes und Event-Highlights.',
    },
    heroSubtitle: 'Event-Aufnahmen, Aftermovies und Party-Sessions',
    youtube: {
      heading: 'YouTube Kanal',
      text: 'Alle meine Videos findest du auf meinem YouTube-Kanal. Abonniere mich für neue Mixes und Event-Aufnahmen!',
      button: 'YouTube Kanal',
    },
    galleryEyebrow: 'Galerie',
    more: {
      heading: 'Noch mehr Videos?',
      text: 'Auf meinem YouTube-Kanal findest du noch mehr Event-Aufnahmen, Party-Sessions und Live-Mitschnitte.',
      button: 'Mehr Videos auf YouTube',
    },
    videos: [
      {
        id: 'jkvGFKG8Rsw',
        title: 'DJ Hulk - Tech House Mix',
        description: 'Tech House Mix von DJ Hulk - energiegeladene Beats für deine Party',
        thumbnail: '/img/videos/jkvGFKG8Rsw.webp',
        uploadDate: '2024-03-15',
      },
      {
        id: 'Yoowst71tpE',
        title: 'DJ Hulk - Deep House Vibes',
        description: 'Deep House Vibes Mix von DJ Hulk - entspannte House-Musik',
        thumbnail: '/img/videos/Yoowst71tpE.webp',
        uploadDate: '2024-02-20',
      },
      {
        id: 'HqM-zQy4sFc',
        title: 'DJ Hulk - EM3F Festival 2024 Aftermovie',
        description: 'Aftermovie vom EM3F Festival 2024 mit DJ Hulk',
        thumbnail: '/img/videos/djhulktomate.webp',
        uploadDate: '2024-08-01',
      },
      {
        id: 'dvJtZv6AMd4',
        title: 'DJ Hulk - Drum n Bass Session',
        description: 'Drum n Bass Session von DJ Hulk - intensive Bass-Musik',
        thumbnail: '/img/videos/IMG_5641.webp',
        uploadDate: '2024-01-10',
      },
      {
        id: 'bXlv5JCuM-8',
        title: 'DJ Hulk - Drum n Bass Session 2',
        description: 'Zweite Drum n Bass Session von DJ Hulk',
        thumbnail: '/img/videos/IMG_5639.webp',
        uploadDate: '2024-01-12',
      },
      {
        id: 'jI5PGVIE3fY',
        title: 'DJ Hulk at Outdoor Birthday Party',
        description: 'DJ Hulk Liveauftritt bei Outdoor Geburtstagsparty',
        thumbnail: '/img/videos/video1.webp',
        uploadDate: '2023-09-25',
      },
      {
        id: '4ahbk2bEzno',
        title: 'DJ Hulk at Outdoor Birthday Party 2',
        description: 'DJ Hulk Liveauftritt bei Outdoor Geburtstagsparty - Teil 2',
        thumbnail: '/img/videos/video2.webp',
        uploadDate: '2023-09-26',
      },
      {
        id: 'gCHxs99R0Gg',
        title: 'Birthday Party - LD Systems Maui 28 G3',
        description: 'Geburtstagsparty mit LD Systems Maui 28 G3 Soundanlage',
        thumbnail: '/img/videos/video3.webp',
        uploadDate: '2023-08-15',
      },
    ],
  },
  en: {
    seo: {
      title: 'Videos - DJ Hulk - YouTube videos and event recordings',
      description:
        'Videos by DJ Hulk - event recordings, aftermovies, party sessions and live sets on YouTube. Discover my best mixes and event highlights.',
    },
    heroSubtitle: 'Event recordings, aftermovies and party sessions',
    youtube: {
      heading: 'YouTube channel',
      text: 'You can find all my videos on my YouTube channel. Subscribe for new mixes and event recordings!',
      button: 'YouTube channel',
    },
    galleryEyebrow: 'Gallery',
    more: {
      heading: 'More videos?',
      text: 'You will find more event recordings, party sessions and live sets on my YouTube channel.',
      button: 'More videos on YouTube',
    },
    videos: [
      {
        id: 'jkvGFKG8Rsw',
        title: 'DJ Hulk - Tech House Mix',
        description: 'Tech house mix by DJ Hulk - energetic beats for your party',
        thumbnail: '/img/videos/jkvGFKG8Rsw.webp',
        uploadDate: '2024-03-15',
      },
      {
        id: 'Yoowst71tpE',
        title: 'DJ Hulk - Deep House Vibes',
        description: 'Deep house vibes mix by DJ Hulk - relaxed house music',
        thumbnail: '/img/videos/Yoowst71tpE.webp',
        uploadDate: '2024-02-20',
      },
      {
        id: 'HqM-zQy4sFc',
        title: 'DJ Hulk - EM3F Festival 2024 Aftermovie',
        description: 'Aftermovie from EM3F Festival 2024 with DJ Hulk',
        thumbnail: '/img/videos/djhulktomate.webp',
        uploadDate: '2024-08-01',
      },
      {
        id: 'dvJtZv6AMd4',
        title: 'DJ Hulk - Drum n Bass Session',
        description: 'Drum n bass session by DJ Hulk - intense bass music',
        thumbnail: '/img/videos/IMG_5641.webp',
        uploadDate: '2024-01-10',
      },
      {
        id: 'bXlv5JCuM-8',
        title: 'DJ Hulk - Drum n Bass Session 2',
        description: 'Second drum n bass session by DJ Hulk',
        thumbnail: '/img/videos/IMG_5639.webp',
        uploadDate: '2024-01-12',
      },
      {
        id: 'jI5PGVIE3fY',
        title: 'DJ Hulk at Outdoor Birthday Party',
        description: 'DJ Hulk live performance at an outdoor birthday party',
        thumbnail: '/img/videos/video1.webp',
        uploadDate: '2023-09-25',
      },
      {
        id: '4ahbk2bEzno',
        title: 'DJ Hulk at Outdoor Birthday Party 2',
        description: 'DJ Hulk live performance at an outdoor birthday party - part 2',
        thumbnail: '/img/videos/video2.webp',
        uploadDate: '2023-09-26',
      },
      {
        id: 'gCHxs99R0Gg',
        title: 'Birthday Party - LD Systems Maui 28 G3',
        description: 'Birthday party with LD Systems Maui 28 G3 sound system',
        thumbnail: '/img/videos/video3.webp',
        uploadDate: '2023-08-15',
      },
    ],
  },
};
