# Tasks

## 1. Locale-Fundament

- [x] 1.1 Ergänze die Astro-i18n-Konfiguration mit `defaultLocale: 'de'`, `locales: ['de', 'en']`, `prefixDefaultLocale: false` und `redirectToDefaultLocale: false`; verifiziere, dass `pnpm run check` und `pnpm run build` erfolgreich sind und bestehende DE-Pfade unverändert bleiben
- [x] 1.2 Lege `Locale`, DE/EN-UI-Dictionaries und einen Paritätstest an; verifiziere, dass beide Locales exakt dieselben Keys enthalten
- [x] 1.3 Implementiere Helfer für locale Pfade, `hreflang`-Alternates, `og:locale` und Query-String-Erhalt; verifiziere die Helfer mit Unit-Tests inklusive `?theme=…`
- [x] 1.4 Erweitere `formatDate` um einen optionalen Locale-Parameter bei unverändertem `de-DE`-Default; verifiziere die bestehenden Format-Tests und einen neuen `en`-Fall

## 2. Shared Chrome und Sprachumschalter

- [x] 2.1 Mache `Layout.astro` locale-aware und leite `html lang`, `canonical`, `hreflang` und `og:locale` aus dem Fundament ab; verifiziere die Metadaten im gebauten HTML von `/booking` und `/en/booking`
- [x] 2.2 Lokalisiere die gemeinsame LocalBusiness-/SiteNavigation-JSON-LD; verifiziere, dass die englische Seite englische Navigationstexte und die englische Canonical-URL enthält
- [x] 2.3 Mache `Navbar.astro` locale-aware und normalisiere den aktiven Pfad durch Entfernen des `/en`-Präfix; verifiziere, dass `/booking` und `/en/booking` beide „Booking“ als aktiv markieren
- [x] 2.4 Mache `Footer.astro` locale-aware; verifiziere, dass `/en/booking` einen vollständig englischen Footer rendert
- [x] 2.5 Baue `LanguageSwitcher.astro` als `DE | EN`-Links ohne JavaScript mit `aria-current`, `lang`/`hreflang` und Query-Erhalt; verifiziere Verhalten und Markup in einem HTML-Test

## 3. Booking-Migration

- [x] 3.1 Ersetze die manuellen Booking-Alternates, den Skip-Link-Text und die Hero-Sprachlinks durch die gemeinsamen Helfer bzw. den Switcher; verifiziere, dass `tests/booking-data.test.mjs` und die HTML-Metadaten-Prüfungen weiterhin bestehen

## 4. Mix-Lokalisierung

- [x] 4.1 Lege ein Locale-Overlay für Mix-Texte an, das von Mixcloud-Fetches nicht überschrieben wird; verifiziere, dass jeder veröffentlichte Mix DE- und EN-Texte besitzt und ein Simulations-Fetch die Übersetzungen erhält
- [x] 4.2 Mache `mix-seo.ts` und die Mix-Schema-Builder locale-aware inklusive `inLanguage`; verifiziere lokalisisierte Titel, Descriptions und Breadcrumbs per Unit-Test
- [x] 4.3 Erzeuge `/en/dj/mixes/[number]` mit gemeinsamem Template und geteiltem `getStaticPaths`; verifiziere identische Mix-Mengen und eindeutige Slugs in beiden Locales
- [x] 4.4 Lokalisiere `MixDetail.astro` inklusive Tracklist-Überschriften, ähnliche Mixes, Share-Texte und ARIA-Labels; verifiziere, dass Künstler-, Track- und Labelnamen in beiden Locales identisch bleiben
- [x] 4.5 Ergänze einen Homogenitätstest für Mixseiten; verifiziere, dass auf DE-Seiten kein englischer Mixcloud-Text und auf EN-Seiten kein deutscher SEO-Text erscheint

## 5. Links-Seite

- [x] 5.1 Stelle `/links` auf Englisch um bei unveränderter URL, ohne Switcher und ohne `hreflang`-Alternates; verifiziere `lang="en"`, englische Texte, Canonical `/links` und fehlende Alternates im gebauten HTML

## 6. Integration, Tests und Doku

- [x] 6.1 Ergänze einen HTML-Test für Locale-Metadaten, Switcher und aktive Navigation über beide Locales; verifiziere, dass `pnpm test:run` grün ist
- [x] 6.2 Passe `scripts/smoke-dist.mjs` an die lokalisierten Erwartungen an; verifiziere, dass der Smoke-Test nach dem Build erfolgreich durchläuft
- [x] 6.3 Dokumentiere das Locale-Modell, die `/en`-Zusatzrouten und die englischsprachige `/links`-Seite in `docs/DESIGN.md`; verifiziere, dass die Beschreibung mit den Specs übereinstimmt
- [x] 6.4 Führe die Definition of Done aus; verifiziere, dass `pnpm run lint && pnpm run check && pnpm run build && pnpm run build:seo && pnpm test:run` ohne Fehler durchläuft

## Workflow follow-up

- Archive den Change nach erfolgreicher Review und führe `openspec archive site-localization-foundation -y` aus.
- Verifiziere die archivierten Specs und den Sync in `openspec/specs/`.
