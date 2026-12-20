# DJ Hulk Website - Konzept, Struktur & Design

> **Quick-Start:** [AGENTS.md](../AGENTS.md)

## Technologie-Stack

- **Framework:** Astro 7.x (Static Site Generation, `output: 'static'`)
- **Styling:** Tailwind CSS 4.x + CSS Custom Properties (Theme-System)
- **Language:** TypeScript
- **Deployment:** GitHub Pages
- **Site-URL:** `https://holger-kampffmeyer.de` (gesetzt in `astro.config.mjs`)

---

## Projektstruktur

```
src/
├── components/           # UI-Komponenten
│   ├── booking/          # BookingPage + 11 Section-Komponenten
│   └── dj/               # MixDetail, TracklistTable, MixcloudWidget, BookingCTA
├── data/                 # Daten (faqs.json, mixcloud-data.json, blog-posts.json, labels.json, booking.*)
│   ├── i18n/             # DE/EN-UI-Dictionaries
│   └── mix-i18n.*        # Locale-Overlay für Mix-Texte
├── layouts/             # Layouts (Layout.astro)
├── pages/               # Routen
│   ├── index.astro      # Startseite
│   ├── djhulk-electronic-music.astro
│   ├── dj/
│   │   ├── videos.astro
│   │   ├── mixes-weekly.astro
│   │   ├── mixes/
│   │   │   └── [number].astro  # Dynamische Mix-Detailseiten (DE)
│   │   ├── mixes-blog-archive.astro
│   │   ├── labels/[label].astro
│   │   └── em3f.astro
│   ├── en/
│   │   ├── booking.astro       # Englische Buchungsseite
│   │   └── dj/mixes/[number].astro  # Englische Mix-Detailseiten
│   ├── work.astro
│   ├── links.astro       # Englisch, aber unveränderte URL
│   └── impressum.astro
├── styles/
│   ├── global.css         # Komponent-Styles, Utility-Klassen
│   ├── fonts.css          # @font-face Deklarationen
│   └── themes/
│       ├── default.css    # Standard-Theme (primary=orange, secondary=cyan)
│       ├── deep-bass.css  # Navy/Blau
│       ├── electric-night.css  # Purple/Pink/Neon
│       └── golden-hour.css     # Amber/Gold/terrakotta
├── types/               # TypeScript Typdefinitionen
└── utils/               # Hilfsfunktionen (schema-builders, mix-track-data, tracklist-renderer, share-config)
```

---

## URLs

| Pfad | Seite |
|------|-------|
| / · /en | Startseite (DE · EN) |
| /djhulk-electronic-music · /en/djhulk-electronic-music | DJ Hulk (DE · EN) |
| /dj/videos · /en/dj/videos | Videos (DE · EN) |
| /dj/mixes-weekly · /en/dj/mixes-weekly | Mixes (Übersicht, DE · EN) |
| /dj/mixes/[slug] · /en/dj/mixes/[slug] | Single Mix mit Tracklist (dynamisch, DE · EN) |
| /dj/mixes-blog-archive · /en/dj/mixes-blog-archive | Mixes Blog-Archiv (DE · EN) |
| /dj/labels · /en/dj/labels | Label-Übersicht (Suche, Filter, Pagination, DE · EN) |
| /dj/labels/[slug] · /en/dj/labels/[slug] | Label-Detailseite (dynamisch, DE · EN) |
| /dj/em3f · /en/dj/em3f | Festival Fotos (DE · EN) |
| /vermietung | Redirect-Stub (noindex) → soundundlicht-stuttgart.de |
| /work · /en/work | Work/Research (DE · EN) |
| /booking · /en/booking | Booking & EPK (DE · EN) |
| /links | Links (englisch, unveränderte URL) |
| /impressum · /en/impressum | Impressum (DE · EN, `noindex`) |

### Locale-Modell (DE/EN)

- Deutsch ist Default und bleibt unter den bestehenden, unprefixten Pfaden. Englisch wird zusätzlich unter `/en/…` angeboten; bestehende URLs ändern sich nicht.
- Alle Menüziele haben ein Locale-Paar. Der `DE | EN`-Umschalter erscheint in Desktop- und Mobile-Menü auf jeder lokalisierten Seite (mit `aria-current`, `lang`/`hreflang`; Query-String bleibt per kleinem Enhancement erhalten, No-JS-Fallback navigiert direkt).
- Statische Seiten liegen als `src/components/pages/*Page.astro` mit `locale`-Prop; die Routen unter `src/pages/` und `src/pages/en/` sind dünne Wrapper. Seitentexte liegen in `src/data/i18n/pages/*.ts`; gemeinsame UI-Texte in `src/data/i18n/{de,en}.ts`.
- `Layout.astro` leitet `html lang`, Canonical, `hreflang` und `og:locale` aus dem Locale ab. `x-default` zeigt immer auf die deutsche URL. `hreflang` wird nur für echte Locale-Paare emitted.
- Mix-Detailseiten nutzen `src/data/mix-i18n.generated.json` als Locale-Overlay außerhalb des von Mixcloud neu geschriebenen `blog-posts.json`. Für neue Mixes bzw. nach einem Mix-Fetch `pnpm run mix:i18n` ausführen. Fehlt eine Locale, brechen Build/Test ab; Künstler-, Track- und Labelnamen bleiben unübersetzt.
- `/links` bleibt physisch unter `/links`, ist aber englischsprachig und hat bewusst weder Switcher noch `hreflang`-Alternates.
- Zwei RSS-Feeds (`rss.xml`, `rss-en.xml`) sind beschlossen, aber Teil eines späteren SEO-Changes.

Die Übersicht `/dj/labels` zeigt alle Registry-Labels; dünne Labels bleiben dort reiner Text und
werden nicht intern verlinkt. Label-Einzelseiten (`/dj/labels/<slug>`) sind erst ab 3 Tracks
indexierbar; dünnere Labels werden als `noindex` ausgeliefert und aus Sitemap und `urllist.txt`
ausgeschlossen.

---

## CSS-Theme-System

### Struktur

- **`fonts.css`** — Separates File für `@font-face` Deklarationen (self-hosted Josefin Sans)
- **`themes/*.css`** — Jedes Theme definiert einen `@theme {}` Block mit allen Custom Properties:
  - Farben: `--color-*` (bg, surface, primary, secondary, accent, text, border)
  - Fonts: `--font-heading`, `--font-body`
- **`global.css`** — Importiert Tailwind + Fonts + aktives Theme + alle Component-Klassen

### Theme-Wechsel

Über URL-Parameter: `?theme=deep-bass`, `?theme=electric-night`, `?theme=golden-hour`

Das Script in `Layout.astro` setzt synchron vor dem ersten Paint `data-theme` auf `<html>`.
Ein Fallback-`<style>` Block definiert die CSS-Vars für alle Alternativ-Themes.

### Browser-Dark-Mode

Die Site ist bewusst dark-only. Damit der Browser das genauso behandelt, deklariert
`html` in `global.css` `color-scheme: dark` und `Layout.astro` zusätzlich
`<meta name="color-scheme" content="dark">`. Dadurch rendert native UI (Date-Picker,
Select-Popup, Autofill, Scrollbars) dunkel, und Browser-„Forced Dark“ invertiert die
Markenfarben nicht. `background-color: var(--color-bg)` auf `html` verhindert weiße
Overscroll-/Paint-Flächen hinter dem Body; `accent-color` folgt der Theme-Primärfarbe.
Das `theme-color`-Meta wird beim `?theme=`-Wechsel passend aktualisiert.

### Farbverarbeitung

Statt hartcodierter `rgba()`-Werte wird durchgängig `color-mix()` verwendet:
```css
box-shadow: 0 0 30px color-mix(in srgb, var(--color-primary) 30%, transparent);
```
Dadurch sind alle Schatten, Glows und Overlays automatisch theme-kompatibel.

---

## Farbschema (default Theme)

| Variable | Farbe | Rolle |
|---|---|---|
| `--color-primary` | <span style="display:inline-block;width:12px;height:12px;background:#f97316;border-radius:2px;"></span> `#f97316` Orange | Primäre CTA (Buttons, Badges, Scrollbar) |
| `--color-primary-hover` | <span style="display:inline-block;width:12px;height:12px;background:#fb923c;border-radius:2px;"></span> `#fb923c` Helles Orange | Button-Hover, Akzente |
| `--color-secondary` | <span style="display:inline-block;width:12px;height:12px;background:#0891b2;border-radius:2px;"></span> `#0891b2` Cyan | Sekundäre Akzente (Tags, Nav-Links) |
| `--color-secondary-hover` | <span style="display:inline-block;width:12px;height:12px;background:#22d3ee;border-radius:2px;"></span> `#22d3ee` Helles Cyan | Hover-States |
| `--color-accent` | <span style="display:inline-block;width:12px;height:12px;background:#818cf8;border-radius:2px;"></span> `#818cf8` Indigo | Gradient-Partner, Secondary-Buttons |
| `--color-bg` | <span style="display:inline-block;width:12px;height:12px;background:#0a0a0f;border-radius:2px;border:1px solid #333;"></span> `#0a0a0f` Dunkel | Hintergrund |
| `--color-surface` | <span style="display:inline-block;width:12px;height:12px;background:#12121a;border-radius:2px;border:1px solid #333;"></span> `#12121a` Dunkelgrau | Karten, Sektionen |
| `--color-surface-hover` | <span style="display:inline-block;width:12px;height:12px;background:#1a1a25;border-radius:2px;border:1px solid #333;"></span> `#1a1a25` | Hover auf Cards |
| `--color-text` | <span style="display:inline-block;width:12px;height:12px;background:#f8fafc;border-radius:2px;"></span> `#f8fafc` Weiß | Text |
| `--color-text-muted` | <span style="display:inline-block;width:12px;height:12px;background:#94a3b8;border-radius:2px;"></span> `#94a3b8` Graublau | Nebenfarbe |
| `--color-border` | <span style="display:inline-block;width:12px;height:12px;background:#1e1e2e;border-radius:2px;border:1px solid #333;"></span> `#1e1e2e` | Rahmen |

### Alternativ-Themes

| Theme | Stimmung | URL |
|---|---|---|
| `deep-bass` | <span style="display:inline-block;width:12px;height:12px;background:#2563eb;border-radius:2px;"></span> Kühl, Navy/Blau, professionell | `?theme=deep-bass` |
| `electric-night` | <span style="display:inline-block;width:12px;height:12px;background:#a855f7;border-radius:2px;"></span> Neon, Purple/Pink, clubartig | `?theme=electric-night` |
| `golden-hour` | <span style="display:inline-block;width:12px;height:12px;background:#f59e0b;border-radius:2px;"></span> Warm, Amber/Gold, elegant | `?theme=golden-hour` |

### Inline-Stile

Statische Inline-`style`-Attribute werden vermieden. Alle Farben, Schatten und
Gradienten referenzieren `var(--color-*)` via Tailwind-Arbitrary-Values oder
CSS-Klassen. Dynamische Styles (Brand-Farben auf Links-Seite, Pagination)
bleiben als Ausnahme erhalten.

---

## Animation-Klassen

- `.animate-on-scroll` – Fade-In bei Scroll (IntersectionObserver)
- `.gradient-text` – Orange→Cyan Text-Gradient
- `.event-card-glow` – Hover-Glow auf Event-Karten
- `prefers-reduced-motion` in global.css unterstützt

---

## Bildkonventionen

- **Format**: WebP primär
- **Hero**: `public/img/header.webp` (1920px)
- **Tracklists**: `public/tracklists/<name>.webp` (create-webp-Default bis 1920px, ohne Hochskalierung; Mixcloud-Cover 1200px)
- **Events/Galerie**: `public/img/events/<name>.webp`
- **Batch-Konvertierung**: `node scripts/create-webp.mjs -w <px> <datei>`
- **Optimierung**: `node scripts/optimize-images.mjs` (CLI: `-w`, `-q`, `--concurrency`)

---

## Hero-Overlays

Hero-Bereiche nutzen einen mehrschichtigen Gradient:

1. **Linearer Gradient** von oben links (dunkel für Textlesbarkeit) → transparent
2. **Radialer Glow** in der linken unteren Ecke (`--color-primary` = orange)
3. **Radialer Glow** in der rechten oberen Ecke (`--color-secondary` = cyan)
4. **Kein Base-Layer** — das Hintergrundbild bleibt weitgehend sichtbar

Zwei Varianten: `.hero-overlay` (default) und `.hero-overlay-secondary`
(tauscht primary/secondary Glow-Positionen).

---

## Barrierefreiheit

- `prefers-reduced-motion` bei allen Animationen
- Bilder mit alt-Text
- Farben nicht als einziges Mittel zur Informationsvermittlung

---

## Build-Skripte

```bash
pnpm run dev           # Development Server
pnpm run lint         # ESLint
pnpm run check        # TypeScript
pnpm run build        # Production Build (nur Astro, schnell)
pnpm run build:seo    # RSS + urllist.txt generieren
pnpm run build:full   # Fetch Mixcloud + Optimize Images + Build + SEO
pnpm run preview      # Preview Build
pnpm test             # Vitest (Watch Mode)
pnpm test:run         # Vitest (CI Mode)
pnpm test:coverage    # Coverage-Report (v8)
```
## Wartungsskripte

- `node scripts/update-image-refs.mjs` — Ersetzt JPEG/PNG-Bildreferenzen durch WebP-Versionen (falls verfügbar) in allen .astro, .html, .css und .mjs Dateien
- `node scripts/fetch-mixcloud.mjs [--force]` — Erzwingt frischen Mixcloud-Fetch (24h Cache umgehen)
- `node scripts/optimize-images.mjs` — Optimiert alle Bilder im Projekt (CLI: `-w`, `-q`, `--concurrency`, `--dir`)
- `node scripts/create-webp.mjs -w 1200 <datei>` — Konvertiert Einzelbild zu WebP
- `node scripts/download-instagram.cjs <url>` — Lädt Bild von Instagram-Post-URL herunter (nutzt Playwright)
- `node scripts/lastmod.mjs` — Aktualisiert lastmod-Cache für Sitemap
- `node scripts/generate-rss.mjs` — Generiert RSS-Feed
- `node scripts/generate-urllist.mjs` — Generiert urllist.txt
- `node scripts/indexnow-submit.mjs` — Sendet URLs an IndexNow API (Bing)
- `pnpm run label:research` — Label-Recherche (CUE-Tags + MusicBrainz) → label-research.json
- `pnpm run label:apply` — Label-Vorschläge in src/data/labels.json mergen
- `pnpm run label:urls` — Label-URLs recherchieren (MusicBrainz url-rels) → label-urls.json
- `pnpm run label:urls:apply` — Label-URLs in labels.json mergen

---

## SEO

- **JSON-LD:** LocalBusiness, Person, WebPage, VideoObject (Videos, ohne duration, mit publisher), BlogPosting + MusicPlaylist + AudioObject + BreadcrumbList (Mix-Seiten), CollectionPage + Blog + MusicAlbum (Mix-Archiv); Builder in `src/utils/schema-builders.ts`
- **Open Graph Tags:** inkl. spezielle Tags für Mix-Seiten (og:title, og:type=music.playlist, og:image 1200×630); alle Previews sind gebrandete JPEGs mit echtem DJ-Hulk-Logo + lokalem Titel-Overlay (`src/utils/og-image.js`, `scripts/lib/og-overlay.mjs`)
- **Sitemap:** Automatisch generiert via @astrojs/sitemap mit Prioritäten (Mix-Seiten: 0.8, Startseite: 1.0)
- **RSS Feed:** Generiert aus blog-posts.json (neueste 10 Mixes)
- **urllist.txt:** Für IndexNow API (Bing)
- **llms.txt:** Kuratierte, maschinenlesbare Übersicht unter `/llms.txt`; alle Seiten verlinken sie per `<link rel="describedby">` im Head. Preisangaben zur Vermietung liegen nur auf `soundundlicht-stuttgart.de`, um Drift zu vermeiden.
- **robots.txt:** Erweitert für AI-Crawler; `LLMs.txt:` ist kein gültiges robots-Feld und wird nicht verwendet
