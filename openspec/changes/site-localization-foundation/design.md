# Design

## Context

Die Website ist statisch (Astro, `output: 'static'`) und derzeit DE-first. `/booking` und `/en/booking` existieren bereits, teilen sich aber Navigation, Footer und Site-JSON-LD mit dem deutschen Original. `Layout.astro` kennt zwar `lang`, `ogLocale`, `alternates` und `skipLinkLabel`, diese Werte werden aber nur von Booking manuell gesetzt. Mix-Detailseiten nutzen englische Mixcloud-Texte zusammen mit deutschen SEO-/UI-Texten und sind damit sprachlich gemischt. Siehe `proposal.md` für die Motivation und die neuen Specs für das Verhalten.

## Goals / Non-Goals

**Goals:**

- Ein gemeinsames Locale-Modell, das DE unter unveränderten Pfaden und EN unter `/en` abbildet.
- Lokalisierte Shared Chrome: Layout, Navigation, Footer, ARIA-Texte und Site-JSON-LD.
- Ein einziger, konsistenter `DE | EN`-Umschalter im Menü, der auch den Booking-Hero ersetzt.
- Homogene Mix-Detailseiten in der gewählten Sprache, ohne Durchmischung von Mixcloud-Englisch und deutschem SEO-Text.
- Lokalisierte Metadaten (`html lang`, `canonical`, `hreflang`, `og:locale`, `inLanguage`) aus einer Quelle.
- Locale-fähige Datumsformatierung mit `de-DE` als Default.

**Non-Goals:**

- Keine Änderung bestehender DE-URLs und keine `301`-Migrationskette.
- Keine neuen `/en`-Seiten außer `/en/booking` und `/en/dj/mixes/[number]`.
- Keine Lokalisierung der Mix-Übersicht, des Archivs, der Label-Seiten, der Startseite oder des Impressums.
- Kein `/en/impressum`; Impressum bleibt `noindex` und deutsch.
- Keine Sitemap-Alternates in diesem Change.
- Kein Umbau auf zwei RSS-Feeds in diesem Change; die Entscheidung ist nur festgehalten.

## Decisions

### 1. Additive `/en`-Routen statt vollständiger Astro-i18n-Umstellung

Astro wird um `i18n` mit `defaultLocale: 'de'`, `locales: ['de', 'en']`, `prefixDefaultLocale: false` und `redirectToDefaultLocale: false` ergänzt. Die Seite behält damit die bestehende Datei-/URL-Struktur für Deutsch und ergänzt englische Wrapper unter `src/pages/en/…`.

**Alternativen:**

- `prefixDefaultLocale: true` wurde verworfen, weil es alle bestehenden URLs verändern und Redirects erzwingen würde.
- Reine clientseitige Sprachwahl wurde verworfen, weil statische SEO-Metadaten und No-JS-Nutzung verloren gehen würden.

### 2. Gemeinsame Helfer statt manueller Metadaten pro Seite

Ein zentrales Locale-Modell liefert Pfad-, Alternates- und OG-Locale-Werte. `Layout.astro` leitet daraus `html lang`, `canonical`, `hreflang` und `og:locale` ab. Die bisherigen hart codierten Booking-Alternates werden durch diese Helfer ersetzt.

**Alternative:** Metadaten weiter pro Seite pflegen. Das wurde verworfen, weil es bei jedem neuen `/en`-Paar zu Drift führt.

### 3. Dictionaries für UI, getrennte Daten für Fachtexte

Shared UI-Texte liegen in DE/EN-Dictionaries. Booking-Inhalte bleiben in ihren bestehenden `booking.de.ts` / `booking.en.ts`. Mix-Texte bekommen ein eigenes Locale-Overlay, das nicht in `blog-posts.json` liegt.

**Alternative:** Übersetzungsfelder direkt in `blog-posts.json`. Das wurde verworfen, weil `fetch-mixcloud.mjs` diese Datei regelmäßig neu schreibt und Übersetzungen damit verloren gehen würden.

### 4. URL-basierter DE|EN-Umschalter ohne JavaScript

`LanguageSwitcher.astro` rendert zwei normale Links. Die aktive Sprache erhält `aria-current="page"`; der alternative Link trägt `lang` und `hreflang`. Der Query-String, insbesondere `?theme=…`, wird übernommen.

**Alternative:** `<select>` mit Client-JS und Cookie/LocalStorage. Das wurde verworfen, weil es für eine statische Seite unnötig ist und No-JS sowie Shareability verschlechtert.

### 5. Aktive Navigation über sprachbereinigte Pfade

Die Navigation vergleicht nicht mehr rohe Pfade, sondern entfernt den `/en`-Präfix vor dem Vergleich. Damit markiert `/en/booking` ebenfalls „Booking“ als aktiv und spätere `/en`-Paare brauchen keine Sonderfälle.

### 6. Mix-Detailseiten als locale Paare mit gemeinsamen Static Paths

`src/pages/dj/mixes/[number].astro` bleibt der deutsche Einstieg. `src/pages/en/dj/mixes/[number].astro` wird zusätzlich erzeugt. Beide nutzen dieselbe `getStaticPaths`-Quelle und dieselbe Seitenvorlage, sodass die Mix-Menge identisch bleibt.

Für jeden Mix werden Titel, Description und Tags pro Locale bereitgestellt. Künstler-, Track- und Labelnamen bleiben als Eigennamen unübersetzt. Fehlt eine Locale, schlägt der Build-/Testlauf fehl statt still die andere Sprache zu zeigen.

**Alternative:** Nur UI-Labels übersetzen und die englischen Mixcloud-Texte beibehalten. Das wurde verworfen, weil die Mixseiten dann weiterhin sprachlich gemischt wären.

### 7. `/links` bleibt physisch unter `/links`, wird aber englisch

Die Seite behält ihre URL, rendert `lang="en"`, englische Texte, `og:locale="en_US"` und keinen Switcher. Sie hat weiterhin keine Navbar/Footer und keine `hreflang`-Alternates. Andere Seiten dürfen den Link mit `lang="en"` auszeichnen.

### 8. Datumsformatierung mit optionalem Locale

`formatDate` erhält einen optionalen Locale-Parameter. Ohne Parameter bleibt `de-DE` und damit `TT.MM.JJJJ` erhalten. Für Englisch wird `en-US` verwendet.

## Risks / Trade-offs

- **[Mixcloud-Fetch überschreibt Übersetzungen]** → Locale-Overlay getrennt von `blog-posts.json` halten und einen Test auf Persistenz nach Fetch ergänzen.
- **[Englischer Quelltext sickert in DE-Seiten]** → Pflichtfelder für beide Locales; fehlende Übersetzung führt zu Build-/Testfehler statt Fallback.
- **[Kanonische Konflikte durch doppelte Pfade]** → Canonical und Alternates ausschließlich aus dem Locale-Helfer erzeugen; HTML-Tests für beide Locales.
- **[Aktive Navigation regressionsanfällig]** → Pfadnormalisierung mit Tests für `/booking` und `/en/booking`.
- **[Dynamische Mix-Routen driften auseinander]** → `getStaticPaths` teilen und Paritätstest ergänzen.
- **[Smoke-Test enthält deutsche Literale]** → Erwartungen locale-bewusst machen, statt sie global abzuschalten.
- **[Sitemap zeigt noch keine Alternates]** → Bewusst akzeptiert; wird im späteren SEO-Change nachgeholt.
- **[Zwei RSS-Feeds noch nicht umgesetzt]** → Entscheidung ist dokumentiert, aber nicht Teil dieses Slices.

## Migration Plan

1. Astro-i18n-Konfiguration ergänzen; bestehende Routen bleiben unverändert.
2. Locale-Typen, Dictionaries und Helfer anlegen.
3. `Layout`, `Navbar`, `Footer` und Site-JSON-LD locale-aware machen.
4. `LanguageSwitcher.astro` bauen und in Menü sowie Booking-Hero einhängen.
5. Booking auf gemeinsame Helfer umstellen.
6. Mix-Locale-Overlay anlegen, `mix-seo.ts`/Schema lokalisieren und `/en/dj/mixes/[number]` erzeugen.
7. `/links` auf Englisch umstellen.
8. `formatDate` um optionalen Locale-Parameter erweitern.
9. Tests, Doku und Definition of Done ausführen.

Da alle Änderungen additiv sind, gibt es keine URL-Migration. Rollback entspricht dem Zurücksetzen des Commits; die `/en`-Ausgaben verschwinden dann wieder.
