# Proposal

## Why

Die Seite ist derzeit DE-first; nur `/booking` ↔ `/en/booking` ist bilingual. Selbst dort bleiben Navigation, Footer, Skip-Link und Site-JSON-LD deutsch, und `hreflang`/`og:locale` werden manuell pro Seite gepflegt. Bevor weitere `/en`-Seiten entstehen, braucht das Projekt ein gemeinsames Locale-Fundament und einen einzigen, konsistenten DE|EN-Umschalter im Menü.

## What Changes

- Ergänzt eine minimale Astro-i18n-Konfiguration (`defaultLocale: 'de'`, `locales: ['de', 'en']`, `prefixDefaultLocale: false`, `redirectToDefaultLocale: false`). Bestehende DE-URLs bleiben unverändert; `/en/…` wird zusätzlich genutzt.
- Führt `Locale`, DE/EN-UI-Dictionaries und Helfer für `localizedPath`, `alternatesFor`, `ogLocaleFor` und `formatDate` ein.
- Macht `Layout`, `Navbar`, `Footer` und die Site-JSON-LD locale-aware; `html lang`, `canonical`, `hreflang` (`de`, `en`, `x-default`) und `og:locale` werden aus dem Fundament abgeleitet.
- Fügt `LanguageSwitcher.astro` als kleinen `DE | EN`-Link im Desktop- und Mobile-Menü ein. Der Umschalter ist ohne JavaScript nutzbar, erhält den Query-String und markiert die aktive Sprache.
- Ersetzt die manuellen Booking-Sprachlinks und hart codierten Alternates durch die gemeinsamen Helfer/Komponenten. Die bestehenden Booking-Inhaltsdateien bleiben unverändert.
- Localisiert Mix-Detailseiten: DE bleibt unter dem bestehenden `/dj/mixes/[number]`, EN wird zusätzlich unter `/en/dj/mixes/[number]` erzeugt. Titel, Description, Tags, UI-Labels, Breadcrumbs, Share-Texte und JSON-LD folgen der gewählten Sprache; Künstler-, Track- und Labelnamen bleiben als Eigenheiten unverändert.
- Stellt `/links` unter der unveränderten URL auf Englisch um: `lang="en"`, englische Texte, kein Switcher, keine `hreflang`-Alternates. Die Seite behält bewusst keine Navbar/Footer.
- Erweitert `formatDate` um einen optionalen Locale-Parameter; der Default bleibt `de-DE`.
- Ergänzt Tests für Dictionary-Parität, Helfer, Switcher-Verhalten, aktive Navigation und gebautes SEO-HTML.
- Dokumentiert das neue Locale-Modell in `docs/DESIGN.md`.

Bewusst **nicht** in diesem Change: neue `/en`-Seiten außer `/en/booking` und `/en/dj/mixes/[number]`, Übersetzung der Mix-Übersicht/des Archivs und anderer Inhalte, weitere dynamische `/en`-Routen, `/en/impressum`, Sitemap-Alternates und der Umbau auf zwei RSS-Feeds. Die Entscheidung für `rss.xml` (DE) und `rss-en.xml` (EN) ist festgehalten, wird aber in einem späteren SEO-Change umgesetzt.

## Capabilities

### New Capabilities

- `site/i18n`: Gemeinsames Locale-Modell für DE/EN inklusive URL-Zuordnung, UI-Dictionaries, Pfad-/SEO-Helfer, Sprachumschalter und lokalisierter Shared Chrome (Layout, Navigation, Footer, Site-JSON-LD).
- `dj/mix-localization`: Homogene DE/EN-Darstellung der Mix-Detailseiten inklusive lokaler Mix-Texte, UI-Labels, Breadcrumbs, Share-Texte und JSON-LD.

### Modified Capabilities

- `format-utils`: `formatDate` akzeptiert einen optionalen Locale-Parameter; ohne Parameter bleibt `de-DE` das Verhalten.

## Impact

- `astro.config.mjs`
- `src/types/i18n.ts`, `src/data/i18n/de.ts`, `src/data/i18n/en.ts`, `src/utils/locale.ts`
- `src/layouts/Layout.astro`, `src/components/Navbar.astro`, `src/components/Footer.astro`, `src/components/LanguageSwitcher.astro`, `src/data/jsonLd.ts`
- `src/components/booking/BookingPage.astro` (Nutzung der Helfer; keine inhaltliche Änderung an Booking-Daten)
- `src/pages/dj/mixes/[number].astro`, `src/pages/en/dj/mixes/[number].astro`, `src/components/dj/MixDetail.astro`, `src/utils/mix-seo.ts`, `src/utils/schema-builders.ts`
- Locale-Overlay für Mix-Texte, getrennt von `src/data/blog-posts.json`, damit Mixcloud-Fetches Übersetzungen nicht überschreiben
- `src/pages/links.astro`
- `src/utils/format.ts`
- `tests/` und `scripts/smoke-dist.mjs`
- `docs/DESIGN.md`
- Keine neuen Dependencies. Keine bestehende URL wird geändert. `/links` ändert nur die Sprache des Inhalts, nicht den Pfad.
