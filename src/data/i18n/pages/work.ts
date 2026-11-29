import type { Locale } from '../../../types/i18n';

interface ProjectCopy {
  description: string;
  imageAlt: string;
  features: string[];
}

const de = {
  seo: {
    title: 'Holger Kampffmeyer - Director DevOps, KI & Platform Engineering',
    description: 'Holger Kampffmeyer - Director DevOps bei Vector. Expertise in KI-Agenten-Entwicklung, Platform Engineering, Cloud-Native-Architektur und DevOps-Führung.',
  },
  schema: {
    jobTitle: 'Director DevOps - AI Agentic Development, Platform Engineering, Cloud Native',
    knowsAbout: [
      'DevOps',
      'Projektmanagement',
      'KI und agentische Softwareentwicklung',
      'Softwarearchitektur',
      'Agile',
      'Scrum',
      'Kanban',
      'Cloud',
      'Docker',
      'Kubernetes',
      'Continuous Integration',
      'Continuous Delivery',
    ],
  },
  hero: {
    title: 'Arbeit / Forschung',
    subtitle: 'Director DevOps · KI-Agenten-Entwicklung · Platform Engineering',
  },
  openSource: {
    eyebrow: 'Open Source',
    heading: 'KI-Agenten-Projekte',
    featuresHeading: 'Funktionen',
    viewOnGithub: 'Auf GitHub ansehen',
    detailsHide: 'ausblenden',
    detailsShow: 'einblenden',
    projects: {
      'ai-music-checker': {
        description: 'Forensisches Heuristik-Tool zur Abschätzung der Wahrscheinlichkeit, dass Musikdateien KI-generiert sind (MP3/WAV/FLAC/AIFF). Kombiniert technische Signalanalyse, Metadaten-Prüfung und optionale Online-Recherche.',
        imageAlt: 'AI Music Checker',
        features: [
          'Technische Signalanalyse (FFT, spektral, Dynamik, Stereo)',
          'Metadaten-Prüfung (Wasserzeichen, Tags, Cover-Herkunft)',
          'Online-Recherche (MusicBrainz, Discogs, Community DB)',
          'Heuristische Bewertung mit Urteilskategorien',
          'CLI mit JSON-Ausgabe und Stapelverarbeitung',
          'Starke Signale (Phasenkohärenz, Transienten) optional',
        ],
      },
      remotion_teaser: {
        description: 'KI-Agenten-gestütztes Tool zur Erstellung von Video-Teasern für DJ-Mixes mit Remotion. Automatisierte Teaser-Generierung mit zufälligen Vorlagen und Variationen.',
        imageAlt: 'Teaser Video Generator',
        features: [
          '5 Video-Vorlagen (cinematic-premium, neon-wave, prism-glass, cinematic-poster, mono-pulse)',
          'Zufällige Vorlagenauswahl',
          'Mehrere Varianten (1-3 pro Mix)',
          'Visuelle Effekte: Light Leaks und Starburst',
          'Audio-reaktiver Equalizer',
          'Konfigurierbarer Start-Offset',
          'Multi-Format-Ausgabe (YouTube & Instagram Reels)',
        ],
      },
      'wav-to-aac-converter': {
        description: 'KI-Agent zum Konvertieren von WAV-Musikdateien in AAC oder MP3. Das Tool unterstützt die Stapelkonvertierung, optimiert die Lautstärke (Loudness) und extrahiert Metadaten wie Titel, Interpret und Albumcover aus Online-Quellen.',
        imageAlt: 'WAV to AAC/MP3 converter',
        features: [
          'WAV-zu-MP3/M4A-Konvertierung',
          'Lautheitsnormalisierung (True Peak ≤ -0.1 dBTP)',
          'Metadaten-Extraktion (iTunes → Deezer → Bandcamp → MusicBrainz)',
          'Cover-Art (eingebettet → lokal → Deezer → MusicBrainz → Bandcamp)',
          'Unicode-Dateinamen',
          'Stapelverarbeitung mit parallelen Prozessen',
          'Konfigurierbar über config.json',
        ],
      },
      organize_mp3s: {
        description: 'KI-Agenten-Tool zum Organisieren von MP3-Dateien: extrahiert Metadaten und sortiert sie in eine strukturierte Ordnerhierarchie nach Interpret, Album und Trackinformationen.',
        imageAlt: 'organize MP3s into folders by genre',
        features: [
          'MP3/M4A-Organisation',
          'Online-Genre-Recherche (iTunes → Bandcamp → MusicBrainz)',
          'Label-Recherche',
          'Sortierung anhand von Metadaten',
          'Fuzzy-Genre-Matching (30+ Synonyme)',
          'Zuordnung von Subgenre-Hierarchien',
          'Metadaten-Anreicherung',
          'Dry-Run-Modus',
        ],
      },
      'generate-mixcloud-tracklist': {
        description: 'KI-Agenten-Tool zur Erstellung von Tracklists aus DJ-Mixes durch Umwandlung einer Rekordbox-CUE-Datei in ein für Mixcloud geeignetes Format.',
        imageAlt: 'generate-mixcloudtracklist logo',
        features: [
          'Rekordbox-CUE zu Mixcloud-Tracklist-Konvertierung',
          'Extraktion von Interpret, Titel und Zeitstempel',
          'Automatischer Jingle-Filter',
          'Stapelkonvertierung',
          'KI-gestützte Verarbeitung',
        ],
      },
    } as Record<string, ProjectCopy>,
  },
  skills: {
    eyebrow: 'Expertise',
    heading: 'Technische Fähigkeiten',
    cards: [
      {
        heading: 'KI-Agenten-Entwicklung',
        items: [
          'Claude Code & OpenCode',
          'GitHub Copilot & Cursor',
          'Multi-Agent-Systeme',
          'Autonome Workflow-Automatisierung',
          'KI-gestütztes DevOps',
        ],
      },
      {
        heading: 'Platform Engineering',
        items: [
          'Kubernetes & Docker',
          'GitOps (Github Actions, Flux)',
          'Terraform & Ansible',
          'AWS, Azure, On-Premises',
          'Self-Service-Infrastruktur',
        ],
      },
      {
        heading: 'Führung & Delivery',
        items: [
          'Teamführung',
          'Scrum & Kanban',
          'CI/CD-Pipeline-Architektur',
          'DevOps & Developer Experience',
          'Enterprise Delivery',
        ],
      },
    ],
  },
  currentRole: {
    eyebrow: 'Aktuelle Rolle',
    heading: 'Director DevOps bei Vector',
    introBefore: 'Ich arbeite als Director DevOps für ',
    introAfter: ', ein führendes Softwareunternehmen mit über 4000 Mitarbeitenden, das Tools für die Automobil- und Embedded-Software-Branche entwickelt.',
    focusLead: 'Meine aktuellen Schwerpunkte:',
    focusAreas: [
      'KI-gestützte Softwareentwicklung & Automatisierung',
      'Platform Engineering & Developer Experience',
      'Aufbau autonomer DevOps-Workflows mit KI-Agenten',
      'Führung leistungsstarker DevOps-Teams',
      'Cloud-native Architektur & GitOps',
    ],
    connectBefore: 'Vernetze dich mit mir auf ',
    connectBetween: ' oder ',
    connectAfter: '.',
  },
  publications: {
    eyebrow: 'Publikationen',
    heading: 'Forschungsarbeiten',
    paperType: 'Forschungsarbeit an einer Universität',
  },
  connect: {
    eyebrow: 'Vernetzen',
    heading: 'Lass uns vernetzen',
  },
};

const en = {
  seo: {
    title: 'Holger Kampffmeyer - Director DevOps, AI & Platform Engineering',
    description: 'Holger Kampffmeyer - Director DevOps at Vector. Expertise in AI Agentic Development, Platform Engineering, Cloud Native Architecture, and DevOps leadership.',
  },
  schema: {
    jobTitle: 'Director DevOps - AI Agentic Development, Platform Engineering, Cloud Native',
    knowsAbout: [
      'DevOps',
      'Project Management',
      'AI and Agentic Software Development',
      'Software Architecture',
      'Agile',
      'Scrum',
      'Kanban',
      'Cloud',
      'Docker',
      'Kubernetes',
      'Continuous Integration',
      'Continuous Delivery',
    ],
  },
  hero: {
    title: 'Work / Research',
    subtitle: 'Director DevOps · AI Agentic Development · Platform Engineering',
  },
  openSource: {
    eyebrow: 'Open Source',
    heading: 'AI Agent Projects',
    featuresHeading: 'Features',
    viewOnGithub: 'View on GitHub',
    detailsHide: 'hide',
    detailsShow: 'show',
    projects: {
      'ai-music-checker': {
        description: 'Forensic heuristic tool to estimate AI-generation likelihood of music files (MP3/WAV/FLAC/AIFF). Combines technical signal analysis, metadata inspection, and optional online context research.',
        imageAlt: 'AI Music Checker',
        features: [
          'Technical signal analysis (FFT, spectral, dynamics, stereo)',
          'Metadata inspection (watermarks, tags, cover provenance)',
          'Online context research (MusicBrainz, Discogs, Community DB)',
          'Heuristic scoring with verdict bands',
          'CLI with JSON output and batch processing',
          'Heavy signals (phase coherence, transients) optional',
        ],
      },
      remotion_teaser: {
        description: 'AI Agent powered tool for creating video teasers for DJ Mixes using Remotion. Automated teaser video generation with random templates and variations.',
        imageAlt: 'Teaser Video Generator',
        features: [
          '5 Video Templates (cinematic-premium, neon-wave, prism-glass, cinematic-poster, mono-pulse)',
          'Random Template Selection',
          'Multiple Variants (1-3 per mix)',
          'Visual Effects: Light Leaks and Starburst',
          'Audio-reactive Equalizer',
          'Configurable Start Offset',
          'Multi-Format Output (YouTube & Instagram Reels)',
        ],
      },
      'wav-to-aac-converter': {
        description: 'AI agent for converting WAV music files into AAC or MP3 format. The tool helps to batch convert WAV to AAC or MP3, optimizes the volume (Loudness) as well as extracting metadata such as title, artist, and album cover from online sources.',
        imageAlt: 'WAV to AAC/MP3 converter',
        features: [
          'WAV to MP3/M4A conversion',
          'Loudness normalization (True Peak ≤ -0.1 dBTP)',
          'Metadata extraction (iTunes → Deezer → Bandcamp → MusicBrainz)',
          'Cover art (embedded → local → Deezer → MusicBrainz → Bandcamp)',
          'Unicode filename handling',
          'Batch processing with parallel processes',
          'Configurable via config.json',
        ],
      },
      organize_mp3s: {
        description: 'AI agent tool for organizing MP3 files by extracting metadata and organizing them into a structured folder hierarchy based on artist, album, and track information.',
        imageAlt: 'organize MP3s into folders by genre',
        features: [
          'MP3/M4A organization',
          'Online genre lookup (iTunes → Bandcamp → MusicBrainz)',
          'Label lookup',
          'Metadata-based sorting',
          'Fuzzy genre matching (30+ synonyms)',
          'Subgenre hierarchy mapping',
          'Metadata enrichment',
          'Dry-run mode',
        ],
      },
      'generate-mixcloud-tracklist': {
        description: 'AI agent tool for generating tracklists from DJ mixes by transforming a Rekordbox CUE file into a structured format Mixcloud understands.',
        imageAlt: 'generate-mixcloudtracklist logo',
        features: [
          'Rekordbox CUE to Mixcloud tracklist conversion',
          'Artist, title, timestamp extraction',
          'Automatic Jingle filter',
          'Batch conversion',
          'AI-driven processing',
        ],
      },
    } as Record<string, ProjectCopy>,
  },
  skills: {
    eyebrow: 'Expertise',
    heading: 'Technical Skills',
    cards: [
      {
        heading: 'AI Agentic Development',
        items: [
          'Claude Code & OpenCode',
          'GitHub Copilot & Cursor',
          'Multi-Agent Systems',
          'Autonomous Workflow Automation',
          'AI-powered DevOps',
        ],
      },
      {
        heading: 'Platform Engineering',
        items: [
          'Kubernetes & Docker',
          'GitOps (Github Actions, Flux)',
          'Terraform & Ansible',
          'AWS, Azure, on Prem',
          'Self-service Infrastructure',
        ],
      },
      {
        heading: 'Leadership & Delivery',
        items: [
          'Team Leadership',
          'Scrum & Kanban',
          'CI/CD Pipeline Architecture',
          'DevOps & Developer Experience',
          'Enterprise Delivery',
        ],
      },
    ],
  },
  currentRole: {
    eyebrow: 'Current Role',
    heading: 'Director DevOps at Vector',
    introBefore: 'I work as Director DevOps for ',
    introAfter: ', a leading software company with 4000+ employees building tools for the automotive and embedded software industry.',
    focusLead: 'My current focus areas:',
    focusAreas: [
      'AI Agentic Software Development & Automation',
      'Platform Engineering & Developer Experience',
      'Building autonomous DevOps workflows with AI agents',
      'Leading high-performance DevOps teams',
      'Cloud-native architecture & GitOps',
    ],
    connectBefore: 'Connect with me on ',
    connectBetween: ' or ',
    connectAfter: '.',
  },
  publications: {
    eyebrow: 'Publications',
    heading: 'Research Papers',
    paperType: 'University Research Paper',
  },
  connect: {
    eyebrow: 'Connect',
    heading: "Let's Connect",
  },
};

export const workPageText: Record<Locale, typeof de> = { de, en };
