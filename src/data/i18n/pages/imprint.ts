import type { Locale } from '../../../types/i18n';

export interface ImprintPageText {
  seo: {
    title: string;
    description: string;
  };
  heroSubtitle: string;
  legal: {
    noticeHeading: string;
    name: string;
    service: string;
    street: string;
    city: string;
    contactHeading: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    vatHeading: string;
    vatText: string;
    euDisputeHeading: string;
    euDisputeBefore: string;
    euDisputeUrl: string;
    consumerDisputeHeading: string;
    consumerDisputeText: string;
  };
  location: {
    heading: string;
    text: string;
    iframeTitle: string;
  };
  privacy: {
    heading: string;
    overview: {
      heading: string;
      blocks: { heading: string; text: string }[];
    };
    hosting: {
      heading: string;
      paragraphs: string[];
    };
    general: {
      heading: string;
      introBlocks: { heading: string; paragraphs: string[] }[];
      controller: {
        heading: string;
        intro: string;
        addressLines: string[];
        contactLines: string[];
      };
      blocks: { heading: string; text: string }[];
    };
    plugins: {
      heading: string;
      blocks: { heading: string; paragraphs: string[] }[];
    };
    source: {
      label: string;
      name: string;
      url: string;
    };
  };
}

export const imprintPageText: Record<Locale, ImprintPageText> = {
  de: {
    seo: {
      title: 'Impressum und Datenschutzerklärung - DJ Hulk Holger Kampffmeyer',
      description:
        'Impressum und Datenschutzerklärung von DJ Hulk - Holger Kampffmeyer. Informationen zum Verantwortlichen und zum Umgang mit personenbezogenen Daten gemäß DSGVO.',
    },
    heroSubtitle: 'Datenschutzerklärung - Holger Kampffmeyer DJ Dienstleistungen',
    legal: {
      noticeHeading: 'Angaben gemäß § 5 TMG',
      name: 'Holger Kampffmeyer',
      service: 'DJ Dienstleistungen',
      street: 'Magellanstraße 4',
      city: '70771 Leinfelden-Echterdingen',
      contactHeading: 'Kontakt',
      phoneLabel: 'Telefon:',
      phone: '01711467491',
      emailLabel: 'E-Mail:',
      email: 'holger.kampffmeyer+dj@gmail.com',
      vatHeading: 'Umsatzsteuer-ID',
      vatText: 'Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE362410581',
      euDisputeHeading: 'EU-Streitschlichtung',
      euDisputeBefore: 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: ',
      euDisputeUrl: 'https://ec.europa.eu/consumers/odr/',
      consumerDisputeHeading: 'Verbraucherstreitbeilegung',
      consumerDisputeText:
        'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    },
    location: {
      heading: 'Standort',
      text: 'Hier finden Sie uns in Leinfelden-Echterdingen:',
      iframeTitle: 'Google Maps - Holger Kampffmeyer DJ Dienstleistungen',
    },
    privacy: {
      heading: 'Datenschutz\u00ADerklärung',
      overview: {
        heading: '1. Datenschutz auf einen Blick',
        blocks: [
          {
            heading: 'Allgemeine Hinweise',
            text: 'Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.',
          },
          {
            heading: 'Wer ist verantwortlich für die Datenerfassung auf dieser Website?',
            text: 'Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.',
          },
          {
            heading: 'Wie erfassen wir Ihre Daten?',
            text: 'Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).',
          },
          {
            heading: 'Wofür nutzen wir Ihre Daten?',
            text: 'Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten.',
          },
          {
            heading: 'Welche Rechte haben Sie bezüglich Ihrer Daten?',
            text: 'Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.',
          },
        ],
      },
      hosting: {
        heading: '2. Hosting',
        paragraphs: [
          'Wir setzen für die Zurverfügungstellung unserer Website den Hoster GitHub Pages ein (Dienstanbieter: GitHub Inc., 88 Colin P. Kelly Jr St, San Francisco, CA 94107, USA).',
          'Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v.a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.',
          'Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).',
          'Unser Hoster wird Ihre Daten nur insoweit verarbeiten, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und unsere Weisungen in Bezug auf diese Daten befolgen.',
        ],
      },
      general: {
        heading: '3. Allgemeine Hinweise und Pflichtinformationen',
        introBlocks: [
          {
            heading: 'Datenschutz',
            paragraphs: [
              'Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.',
              'Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können.',
            ],
          },
        ],
        controller: {
          heading: 'Hinweis zur verantwortlichen Stelle',
          intro: 'Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:',
          addressLines: ['Holger Kampffmeyer', 'Magellanstraße 4', '70771 Leinfelden-Echterdingen'],
          contactLines: ['Telefon: 01711467491', 'E-Mail: holger.kampffmeyer+dj@gmail.com'],
        },
        blocks: [
          {
            heading: 'Speicherdauer',
            text: 'Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt.',
          },
          {
            heading: 'Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung',
            text: 'Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO.',
          },
          {
            heading: 'Widerruf Ihrer Einwilligung zur Datenverarbeitung',
            text: 'Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen.',
          },
          {
            heading: 'Widerspruchsrecht gegen die Datenerhebung (Art. 21 DSGVO)',
            text: 'WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN.',
          },
          {
            heading: 'Beschwerderecht bei der zuständigen Aufsichtsbehörde',
            text: 'Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu.',
          },
          {
            heading: 'Recht auf Datenübertragbarkeit',
            text: 'Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.',
          },
          {
            heading: 'Auskunft, Berichtigung und Löschung',
            text: 'Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten.',
          },
          {
            heading: 'Recht auf Einschränkung der Verarbeitung',
            text: 'Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.',
          },
        ],
      },
      plugins: {
        heading: '4. Plugins und Tools',
        blocks: [
          {
            heading: 'Google Fonts',
            paragraphs: [
              'Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Google Fonts, die von Google bereitgestellt werden.',
            ],
          },
          {
            heading: 'Spotify',
            paragraphs: [
              'Auf dieser Website sind Funktionen des Musik-Dienstes Spotify eingebunden. Anbieter ist die Spotify AB, Birger Jarlsgatan 61, 113 56 Stockholm in Schweden.',
              'Weitere Informationen hierzu finden Sie in der Datenschutzerklärung von Spotify.',
            ],
          },
          {
            heading: 'Mixcloud',
            paragraphs: [
              'Auf dieser Website sind Funktionen des Musik-Dienstes Mixcloud eingebunden. Anbieter ist die Mixcloud Ltd, 5-7 York Street, London, NW8 6NE, Vereinigtes Königreich.',
            ],
          },
          {
            heading: 'YouTube',
            paragraphs: [
              'Auf dieser Website sind Funktionen des Videodienstes YouTube eingebunden. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.',
            ],
          },
          {
            heading: 'Google Maps',
            paragraphs: [
              'Auf dieser Website sind Funktionen des Kartendienstes Google Maps eingebunden. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.',
            ],
          },
        ],
      },
      source: {
        label: 'Quelle',
        name: 'e-recht24.de',
        url: 'https://www.e-recht24.de',
      },
    },
  },
  en: {
    seo: {
      title: 'Imprint and privacy policy - DJ Hulk Holger Kampffmeyer',
      description:
        'Imprint and privacy policy of DJ Hulk - Holger Kampffmeyer. Information about the responsible party and the handling of personal data in accordance with the GDPR.',
    },
    heroSubtitle: 'Privacy policy - Holger Kampffmeyer DJ Dienstleistungen',
    legal: {
      noticeHeading: 'Information pursuant to § 5 TMG',
      name: 'Holger Kampffmeyer',
      service: 'DJ Dienstleistungen',
      street: 'Magellanstraße 4',
      city: '70771 Leinfelden-Echterdingen',
      contactHeading: 'Contact',
      phoneLabel: 'Phone:',
      phone: '01711467491',
      emailLabel: 'E-mail:',
      email: 'holger.kampffmeyer+dj@gmail.com',
      vatHeading: 'VAT ID',
      vatText: 'VAT identification number pursuant to § 27 a Umsatzsteuergesetz: DE362410581',
      euDisputeHeading: 'EU online dispute resolution',
      euDisputeBefore: 'The European Commission provides a platform for online dispute resolution (ODR): ',
      euDisputeUrl: 'https://ec.europa.eu/consumers/odr/',
      consumerDisputeHeading: 'Consumer dispute resolution',
      consumerDisputeText:
        'We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
    },
    location: {
      heading: 'Location',
      text: 'Find us here in Leinfelden-Echterdingen:',
      iframeTitle: 'Google Maps - Holger Kampffmeyer DJ Dienstleistungen',
    },
    privacy: {
      heading: 'Privacy policy',
      overview: {
        heading: '1. Privacy at a glance',
        blocks: [
          {
            heading: 'General information',
            text: 'The following information provides a simple overview of what happens to your personal data when you visit this website. Personal data is any data with which you can be personally identified. Detailed information on the topic of data protection can be found in our privacy policy listed below this text.',
          },
          {
            heading: 'Who is responsible for data collection on this website?',
            text: 'Data processing on this website is carried out by the website operator. You can find their contact details in the section “Notice about the responsible party” in this privacy policy.',
          },
          {
            heading: 'How do we collect your data?',
            text: 'Your data is collected partly when you provide it to us. Other data is collected automatically or with your consent when you visit the website by our IT systems. This is mainly technical data (e.g. internet browser, operating system or time of page access).',
          },
          {
            heading: 'What do we use your data for?',
            text: 'Some of the data is collected to ensure the website is provided without errors.',
          },
          {
            heading: 'What rights do you have regarding your data?',
            text: 'You have the right at any time to obtain information about the origin, recipients and purpose of your stored personal data free of charge. You also have the right to request correction or deletion of this data. If you have given consent to data processing, you can revoke this consent at any time for the future. Furthermore, you have the right to request restriction of processing of your personal data under certain circumstances. In addition, you have the right to lodge a complaint with the competent supervisory authority.',
          },
        ],
      },
      hosting: {
        heading: '2. Hosting',
        paragraphs: [
          'We use the hosting provider GitHub Pages to provide our website (service provider: GitHub Inc., 88 Colin P. Kelly Jr St, San Francisco, CA 94107, USA).',
          'This website is hosted externally. The personal data collected on this website is stored on the hosting provider\'s servers. This may include, in particular, IP addresses, contact requests, meta and communication data, contract data, contact details, names, website accesses and other data generated via a website.',
          'The external hosting is carried out for the purpose of fulfilling contracts with our potential and existing customers (Art. 6(1)(b) GDPR) and in the interest of a secure, fast and efficient provision of our online offering by a professional provider (Art. 6(1)(f) GDPR).',
          'Our hosting provider will only process your data to the extent necessary to fulfil its service obligations and will follow our instructions with regard to this data.',
        ],
      },
      general: {
        heading: '3. General information and mandatory disclosures',
        introBlocks: [
          {
            heading: 'Data protection',
            paragraphs: [
              'The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with statutory data protection regulations and this privacy policy.',
              'When you use this website, various personal data is collected. Personal data is data with which you can be personally identified.',
            ],
          },
        ],
        controller: {
          heading: 'Notice about the responsible party',
          intro: 'The responsible party for data processing on this website is:',
          addressLines: ['Holger Kampffmeyer', 'Magellanstraße 4', '70771 Leinfelden-Echterdingen'],
          contactLines: ['Phone: 01711467491', 'E-mail: holger.kampffmeyer+dj@gmail.com'],
        },
        blocks: [
          {
            heading: 'Storage period',
            text: 'Unless a more specific storage period is mentioned in this privacy policy, your personal data remains with us until the purpose for data processing no longer applies.',
          },
          {
            heading: 'General information about the legal bases for data processing',
            text: 'If you have consented to data processing, we process your personal data on the basis of Art. 6(1)(a) GDPR or Art. 9(2)(a) GDPR. If your data is required to fulfil a contract or to carry out pre-contractual measures, we process your data on the basis of Art. 6(1)(b) GDPR.',
          },
          {
            heading: 'Withdrawal of your consent to data processing',
            text: 'Many data processing operations are only possible with your express consent. You can revoke consent already given at any time.',
          },
          {
            heading: 'Right to object to the collection of data (Art. 21 GDPR)',
            text: 'IF DATA PROCESSING IS BASED ON ART. 6(1)(E) OR (F) GDPR, YOU HAVE THE RIGHT AT ANY TIME, FOR REASONS ARISING FROM YOUR PARTICULAR SITUATION, TO OBJECT TO THE PROCESSING OF YOUR PERSONAL DATA.',
          },
          {
            heading: 'Right to lodge a complaint with the competent supervisory authority',
            text: 'In the event of violations of the GDPR, data subjects have the right to lodge a complaint with a supervisory authority.',
          },
          {
            heading: 'Right to data portability',
            text: 'You have the right to receive data that we process automatically on the basis of your consent or in fulfilment of a contract, handed over to yourself or to a third party in a common, machine-readable format.',
          },
          {
            heading: 'Information, correction and deletion',
            text: 'Within the framework of applicable statutory provisions, you have the right to obtain information about your stored personal data free of charge at any time.',
          },
          {
            heading: 'Right to restriction of processing',
            text: 'You have the right to request restriction of processing of your personal data.',
          },
        ],
      },
      plugins: {
        heading: '4. Plugins and tools',
        blocks: [
          {
            heading: 'Google Fonts',
            paragraphs: [
              'This site uses so-called Google Fonts provided by Google for the uniform display of fonts.',
            ],
          },
          {
            heading: 'Spotify',
            paragraphs: [
              'Functions of the music service Spotify are integrated into this website. The provider is Spotify AB, Birger Jarlsgatan 61, 113 56 Stockholm, Sweden.',
              'Further information can be found in Spotify\'s privacy policy.',
            ],
          },
          {
            heading: 'Mixcloud',
            paragraphs: [
              'Functions of the music service Mixcloud are integrated into this website. The provider is Mixcloud Ltd, 5-7 York Street, London, NW8 6NE, United Kingdom.',
            ],
          },
          {
            heading: 'YouTube',
            paragraphs: [
              'Functions of the video service YouTube are integrated into this website. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.',
            ],
          },
          {
            heading: 'Google Maps',
            paragraphs: [
              'Functions of the map service Google Maps are integrated into this website. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland.',
            ],
          },
        ],
      },
      source: {
        label: 'Source',
        name: 'e-recht24.de',
        url: 'https://www.e-recht24.de',
      },
    },
  },
};
