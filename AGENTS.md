# Agenten-Informationen

**Projekt:** DJ & Lichttechnik Website - holger-kampffmeyer.de

## Projektübersicht
Persönliche Website von Holger Kampffmeyer – DJ, Lichttechniker und Event-Technik-Verleih.
Primäres Ziel: DJ-Buchungen, Mixcloud-Reichweite, Work-Portfolio.
Sekundäres Ziel: organischer SEO-Traffic über DJ-Mix-Seiten und Tracklists.

## Tech-Stack
- **Framework:** Astro 7.x (SSG, `output: 'static'`)
- **Styling:** Tailwind CSS 4.x + CSS Custom Properties (Theme-System)
- **Package-Manager:** pnpm
- **Node-Version:** >=22.12.0 (Astro 7.3.8; CI pinnt Node 24)
- **Tests:** Vitest (Unit)

## Schnellstart / Docs
- [Build & Deployment](docs/build.md)
- [Music Blog](docs/music-blog-script.md) — Workflow für neue Mix-Posts
- [Design & Architecture](docs/DESIGN.md)
- [Git-Workflow](docs/git.md)

## Build- & Test-Kommandos
- `pnpm run build` — Production Build (Details: [docs/build.md](docs/build.md))
- `pnpm run build:seo` — RSS + urllist.txt generieren
- `pnpm run build:full` — Fetch Mixcloud + Mix-i18n-Overlay + Fetch Social Stats + Optimize Images + Build + SEO (für Mix-Posts, **ACHTUNG:** 24h Cache, für neue Mixes `--force` nötig)
- `pnpm run mix:i18n` — DE/EN-Texte für neue Mixe in `src/data/mix-i18n.generated.json` erzeugen (läuft auch in `build:full`)
- `pnpm run og:site` — OG-Bilder für statische Seiten (DE/EN) generieren; vorhandene Dateien bleiben erhalten (`--force` überschreibt)
- `pnpm run og:mix` — OG-Bilder für Mixe (DE/EN) generieren; `--force` überschreibt vorhandene Dateien
- `pnpm run og:all` — Alle Site-/Mix-OG-Bilder mit `--force` neu erzeugen
- `pnpm run dev` — Dev server
- `pnpm run preview` — Preview build
- `pnpm run lint` — ESLint
- `pnpm run lint:fix` — ESLint mit Auto-Fix
- `pnpm run check` — TypeScript
- `pnpm test` / `pnpm test:run` — Unit-Tests (Vitest)
- `pnpm run test:e2e` — Playwright-Check lokalisierter Routen (dev/preview server muss laufen, `BASE_URL` überschreibbar)
- `pnpm run validate:html` — HTML-Validierung via validatehtml.com (manuell: erste 5 URLs aus `public/urllist.txt`; mit Pfaden wie `dist/index.html` auch lokal vor dem Push, `--all` / `--limit N` / `--fail-on-warning` möglich)
- `pnpm test:coverage` — Coverage-Report (v8, Schwellen: 70% lines/statements, 60% functions, 50% branches)
- `pnpm run label:research` — Label-Recherche (CUE-Tags + MusicBrainz) → label-research.json
- `pnpm run label:apply` — Label-Vorschläge in src/data/labels.json mergen
- `pnpm run label:urls` — Label-URLs recherchieren (MusicBrainz url-rels) → label-urls.json
- `pnpm run label:urls:apply` — Label-URLs aus label-urls.json in labels.json mergen (nur `url`-Felder)
- `pnpm run stats:fetch` — Social Stats (Instagram, Facebook, Mixcloud) abrufen → src/data/social-stats.json (läuft auch in `build` und `build:full`)
- `pnpm run epk:og` — OG-Images für Booking-Seite DE/EN generieren (1200×630, Logo + Titel-Overlay, immer neu)
- `pnpm run epk:pdf` — EPK-PDFs für DE/EN via Playwright generieren (dist muss gebaut sein)
- `pnpm run epk:zip` — Press-Kit-ZIP aus generierten Assets bauen
- `node scripts/label-url-finder.mjs` — Optionales Pattern-Fallback (Domain-Patterns + HEAD-Check) → label-url-proposals.json
- `node scripts/label-url-quality.mjs` — Quality-Check der Registry-URLs (HTML-Heuristik) → label-url-quality-report.json

## Git-Workflow
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `ci:`
- Features auf eigenen Branches entwickeln
- Vor Commit/Push: Definition of Done erfüllen
- Keine Secrets committen

## Definition of Done
- Nach Quellcode-Änderungen: `pnpm run lint && pnpm run check && pnpm run build && pnpm run build:seo && pnpm test:run`
- Vor Push (manuell bei Bedarf, für geänderte Seiten): `pnpm run validate:html dist/<geänderte-seite>/index.html` (HTML-Check der gebauten Datei über validatehtml.com; Exit-Code 1 bei Spec-Errors, mit `--fail-on-warning` auch bei Warnungen; ohne Argumente werden die ersten 5 Live-URLs aus `public/urllist.txt` geprüft)
- Nach reinen .md Änderungen: direkt push (kein lint/check/build)
- Keine offenen TODOs im finalen Code hinterlassen
- Vor Commit: `git status` prüfen, nur beabsichtigte Dateien stagen

## Arbeitsweise
- Kleine, nachvollziehbare Änderungen bevorzugen
- Bestehende Patterns zuerst wiederverwenden, dann abstrahieren
- Bei unklaren Anforderungen lieber vorhandene Komponenten erweitern statt neue Systeme einführen

## Wichtige Regeln & Grenzen

### Immer
- Domain: `holger-kampffmeyer.de`

### Vorher fragen
- Dependencies hinzufügen
- Analytics-, Consent- oder Payment-Integrationen ändern

### Nie
- Secrets committen
- Produktive URLs hart codieren (Domain ist `holger-kampffmeyer.de`)

## Wissen & Referenzen
- `docs/` — Projekt-Doku (Build, Music Blog, Design, Git-Workflow, Security)
- `openspec/` — Feature-Specs (OpenSpec)
- `.serena/memories/` — persistentes Projektwissen (Tech-Stack, Konventionen); vor größeren Änderungen relevante Memories lesen

## OpenSpec Feature Development

This project uses OpenSpec for spec-driven development. To define and implement future features:

1. **Create a new change**:
   ```bash
   openspec new change "<feature-name>"
   ```
2. **Define artifacts**: Fill in `proposal.md`, `design.md`, `tasks.md`, and delta specs under `openspec/changes/<feature-name>/specs/`.
3. **Apply & Implement**: Implement the feature according to the specs and tasks.
4. **Archive & Sync**:
   ```bash
   openspec archive <feature-name> -y
   ```

## Workflows

### Neuen Mix-Post erstellen
Auf Zuruf "neuen Mix-Post" / "neuen Blog-Eintrag":
1. [Music-Blog-Script](docs/music-blog-script.md) lesen → Abschnitt "Neuen Mix hinzufügen"
2. **Bei b2b/Guestmix:** Abschnitt "Mixes ohne Mix-Nummer" beachten (Dateinamen-Konvention + Datum-basiertes Matching)
3. Alle Schritte ausführen

**Reihenfolge:** Bei Mix + Label-Recherche zuerst `node scripts/fetch-mixcloud.mjs --force`
(oder `build:full`) laufen lassen und erst danach `pnpm run label:research`. Die Recherche liest die
Tracklisten aus `src/data/blog-posts.json` — ohne vorherigen Fetch fehlen die Tracks des neuen Mixes.
Beide Schritte dürfen nicht parallel laufen.

**Achtung:** `/links` zeigt automatisch den neuesten Mix aus `mixcloud-data.json` als Mini-Player
(`MixcloudWidget variant="featured"` in `src/pages/links.astro`, liest `mixes[0]`). Nach dem Mixcloud-Fetch
(`fetch-mixcloud.mjs` / `build:full`) ersetzt der neue Mix dort den vorherigen — kein manuelles Update nötig.

### Labels recherchieren und pflegen
0. **Voraussetzung für neue Mixe:** `node scripts/fetch-mixcloud.mjs --force` (oder `build:full`)
   zuerst abgeschlossen haben — `label:research` liest `src/data/blog-posts.json`, nicht parallel starten.
1. `pnpm run label:research` — CUE-Tags offline-first, MusicBrainz als Fallback; Ergebnisse sichten.
2. `pnpm run label:apply --dry-run`, dann `pnpm run label:apply` — Track-Zuordnungen übernehmen.
3. URLs mit `pnpm run label:urls` recherchieren, optional `label-url-finder.mjs`;
   `pnpm run label:urls:apply --dry-run` / ohne `--dry-run` mergen. Danach
   `label-url-quality.mjs` auf die Registry anwenden (prüft bereits gesetzte URLs).
4. URL-Priorität: offizielle Label-Website → offizieller Bandcamp → Beatport-Labelseite.
   Keine geparkten Domains, For-Sale-/Maintenance-Seiten oder falschen Namensvetter verwenden.
5. Beatport blockt Skripte per Cloudflare (HTTP 403); Labelseiten über Suchtreffer/Seitentitel
   verifizieren. Bandcamp-Warnungen von `label-url-quality` sind oft False Positives.
6. Edit-/Bootleg-Tracks ohne Label als `unreleased` führen; bestehende URLs nur mit `--overwrite` ändern.
7. `src/data/unreleased-candidates.json` bei jeder Recherche mitprüfen: `pending`-Kandidaten offline/online nachrecherchieren, bei einem Fund das Label in `src/data/labels.json` setzen und den Kandidaten als `released` markieren; neue unreleased/Edit-/Private-Remix-Tracks ergänzen.
8. Details: [Music-Blog-Script](docs/music-blog-script.md#labels-recherchieren) und [Unreleased-Kandidaten](docs/music-blog-script.md#unreleased-kandidaten-wiederholt-pruefen).

### Booking / EPK-Seite pflegen
1. Inhalte in `src/data/booking.de.ts` / `src/data/booking.en.ts` anpassen (Typen in `booking.types.ts`, Barrel `booking.ts`).
2. Falls neue Pressefotos: `node scripts/import-booking-images.mjs` ausführen, dann `pnpm run epk:og` für OG-Images.
3. `pnpm run stats:fetch` für aktuelle Follower-Zahlen (läuft bereits in `build`/`build:full`; manuell nur bei Bedarf).
4. `pnpm run build && pnpm run epk:pdf` — EPK-PDFs neu generieren (committen).
5. `pnpm run epk:zip` — Press-Kit-ZIP neu bauen (committen).
6. `pnpm run build:seo` für Sitemap/RSS/urllist.

## Wartungsskripte
- `node scripts/update-image-refs.mjs` — Ersetzt JPEG/PNG-Bildreferenzen durch WebP-Versionen (falls verfügbar) in allen .astro, .html, .css und .mjs Dateien
- `node scripts/fetch-mixcloud.mjs --force` — Erzwingt frischen Mixcloud-Fetch (24h Cache umgehen)
- `node scripts/fetch-social-stats.mjs` — Holt Follower-Zahlen von Instagram, Facebook, Mixcloud (Buildzeit, Cache-fallback)
- `node scripts/optimize-images.mjs` — Optimiert alle Bilder im Projekt
- `node scripts/create-webp.mjs -w 1200 <datei>` — Konvertiert Einzelbild zu WebP
- `node scripts/download-instagram.cjs <url>` — Lädt Bild von Instagram-Post-URL herunter (nutzt Playwright)
- `node scripts/import-booking-images.mjs` — Konvertiert Booking-Pressefotos zu WebP (Display) und JPG (Press)
- `node scripts/generate-booking-og.mjs` — Generiert OG-Images für Booking-Seite (1200×630)
- `node scripts/generate-epk-pdf.mjs` — Generiert EPK-PDFs für DE/EN via Playwright (braucht `dist/`)
- `node scripts/generate-press-kit-zip.mjs` — Baut das Press-Kit-ZIP aus den generierten Assets
- `node scripts/smoke-dist.mjs` — Smoke-Test des gebauten `dist/`-Artefakts (CI)

## IndexNow
- `pnpm run indexnow-submit` — Sendet alle URLs aus `public/urllist.txt` an die IndexNow API (Bing). Wird nach `build:seo` ausgeführt.

## Bereichsspezifische Hinweise
- **`dj/mixes/[number].astro`**: AudioObject + BreadcrumbList + BlogPosting Schema (Mix-Detailseite)
- **`dj/mixes-weekly.astro`**: BlogPosting + MusicPlaylist + AudioObject Schema (Mixes-Übersicht)
- **`dj/mixes-blog-archive.astro`**: Blog-Archiv mit CollectionPage + Blog + MusicAlbum + BreadcrumbList (über `src/utils/schema-builders.ts`)
- **`/vermietung`**: Kein FAQPage Schema – `noindex`-Redirect-Stub (Astro `redirects`) zu soundundlicht-stuttgart.de; echter 301 extern am Host/CDN nötig
- **`djhulk-electronic-music.astro`**: Person + MusicGroup Schema
- **`dj/videos.astro`**: VideoObject Schema (ohne duration, mit publisher)
- **`booking.astro` / `en/booking.astro`**: Service + BreadcrumbList + FAQPage + LocalBusiness Schema. Hero mit LCP-Bild, SectionNav, SocialStats (Count-Up), PressPhotoGrid (Download), ShareButtons (Native + Copy), Print-to-PDF Button.
