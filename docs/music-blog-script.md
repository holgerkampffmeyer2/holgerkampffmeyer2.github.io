# Mixes with Tracklists - Dokumentation

## Übersicht

Die "Mixes with Tracklists" Seite präsentiert wöchentliche DJ-Mixes von DJ Hulk mit vollständigen Tracklists.

**Seitenstruktur:**
- `/dj/mixes-weekly` - Übersichtsseite mit neuestem Mix, Karussell und Filter nach Stimmung
- `/dj/mixes/{slug}` - Einzelne Mix-Seite mit Player und Tracklist (z.B. `/dj/mixes/dj-hulk-mix183-hypnotic-deep-tech`)
- `/dj/mixes-blog-archive` - Komprimierte Archiv-Ansicht aller Mixes

## Script: `scripts/fetch-mixcloud.mjs`

Dieses Script holt die neuesten 100 Mixes von Mixcloud und erstellt beide Daten-Dateien:
- `mixcloud-data.json` - Einfache Liste für `/dj/mixes-weekly`
- `blog-posts.json` - Vollständige Daten mit Tracklists für Music Blog

### Genre → Use-Case Mapping

Das Mapping liegt in `src/data/genre-use-case-mapping.json`:

```json
{
  "mappings": [
    {
      "genres": ["drum & bass", "dnb", "jungle", ...],
      "useCases": ["gym"]
    },
    {
      "genres": ["deep", "soulful", "funky", ...],
      "useCases": ["drive"]
    },
    {
      "genres": ["tech house", "minimal tech house", ...],
      "useCases": ["work", "gym"]
    },
    {
      "genres": ["latin house", "tribal house", ...],
      "useCases": ["party"]
    }
  ]
}
```

- Ein Genre kann mehrere Use-Cases haben (z.B. Tech House → work + gym)
- Ein Use-Case kann mehrere Genres haben

## Build-Skripte

```bash
# Development
pnpm run dev           # Development Server
pnpm run lint         # ESLint
pnpm run check        # TypeScript
pnpm test             # Vitest (Watch Mode)
pnpm test:run         # Vitest (CI Mode)
pnpm test:coverage    # Coverage-Report (v8)

# Build
pnpm run build        # Production Build (nur Astro, schnell)
pnpm run build:seo    # RSS + urllist.txt generieren
pnpm run build:full   # Fetch Mixcloud + Optimize Images + Build + SEO
pnpm run preview      # Preview Build
```

### Manuell ausführen

```bash
node scripts/fetch-mixcloud.mjs --force
pnpm run build && pnpm run build:seo
```

### Automatisch

- `pnpm run build:full` - Vollständiger Build inkl. Mixcloud (cached, 24h — für neuen Mix `--force` nötig)
- `pnpm run build` - Nur Astro Build (schnell, keine Datenfetch)

### RSS-Feed

Der RSS-Feed wird bei `pnpm run build:seo` oder `pnpm run build:full` generiert. Für den Music Blog relevante Einträge:
- **Mixes:** Die neuesten 10 Mixes werden aus `blog-posts.json` gelesen

---

## Neuen Mix hinzufügen

### Schritt 1: Dateien bereitstellen

User legt in `tracklists/` ab:
- `.txt`-Datei mit `Mix<nummer>` im Namen (Tracklist) - z.B. "Mein Mix 181 Tracklist.txt"
- `.png`/`.jpg`/`.jpeg`-Datei mit `Mix<nummer>` im Namen (Hero-Bild) - z.B. "Mix181-Cover.png"

Der Agent ermittelt `<nummer>` aus dem `Mix<nummer>`-Substring in der Datei.  
Die Schreibweise von Quelldateien ist flexibel — nur `Mix<nummer>` im Namen ist entscheidend.

### Spezialfälle: Mixes ohne Mix-Nummer

Manche Mixes (b2b, Guestmix, etc.) haben keine Mix-Nummer. Für diese gelten andere Dateinamen-Konventionen:

**Tracklist:**
- Format: `<Artist> b2B <Artist>-<YYYY-MM-DD>-tracklist.txt`
- Beispiel: `DJ Hulk b2B BigT-2026-07-11-tracklist.txt`

**Hero-Image:**
- Format: `<slug>.webp` in `public/tracklists/`
- Beispiel: `dj-hulk-b2b-bigt-beach-house-july-26.webp`

**Beispiel Gastmix-Serie (Turtle Friends Mix Serie):**
- Mix liegt auf einem anderen Account (`/365fmradio/...`), nicht auf `holger-kampffmeyer`
- Wird trotzdem verarbeitet, weil `365fmradio` als Quelle in `MIXCLOUD_SOURCES` hinterlegt ist
- Dateinamen: `01 DJ Hulk - Turtle Friends Mix Sept 26 - DnB-tracklist.txt` + gleichnamige `.png`
- Zuordnung über die Mix-Nummer: `extractMixNumber` liest aus beiden Dateinamen sowie aus dem
  Mixcloud-Titel `Turtle Friends Mix Serie / DJ Hulk (26.09.2026)` die `26` (Tageszahl im Datum) —
  dadurch greift der Nummer-Match. `getMixDisplay` erkennt dagegen Datumsstempel wie `26092026`
  im Slug nicht als Mix-Nummer, damit kein `Mix#26092026` im Label steht.

**Automatische Zuordnung:**
Das Script ordnet Dateien automatisch zu wenn:
- Mix-Nummer in Tracklist-/Hero-Dateiname UND Mixcloud-Titel/Key übereinstimmt, ODER
- Fuzzy-Matching ≥ 0.5 (basiert auf Dateinamen-Ähnlichkeit), ODER
- Tracklist-Datum ±3 Tage vom Mix-Veröffentlichungsdatum liegt (Datum-basiertes Fallback)

### Schritt 2: Keine manuelle Kopie nötig

Das Script findet und ordnet Tracklist-Dateien automatisch zu:
- Es erkennt die Mix-Nummer aus dem Dateinamen
- Es passt die Tracklist automatisch dem entsprechenden Mix zu (basierend auf Veröffentlichungsdatum)
- Keine Kopie in `src/data/tracklists/` mehr notwendig

### Schritt 3: Bild konvertieren (optional - wird automatisch erledigt)

Das `fetch-mixcloud.mjs` Script konvertiert Bilder automatisch:
- Sucht nach PNG/JPG/JPEG Dateien mit `Mix<nummer>` im Namen in `tracklists/`
- Konvertiert zu WebP (1200px Breite) → `public/tracklists/Mix<nummer>.webp`
- **Manuell nur nötig wenn:** Bild bereits in `tracklists/` liegt und nicht automatisch gefunden wird

Manuelle Konvertierung (falls nötig):
```bash
node scripts/create-webp.mjs -w 1200 "tracklists/<original>.png"
cp "tracklists/<original>.webp" "public/tracklists/Mix<nummer>.webp"
```

**Warum 1200px:** Das Hero-Bild wird auf der Mix-Detailseite bis zu 896px breit angezeigt (`max-w-4xl`)
mit 320px Höhe (`lg:h-80`). 1200px liefert ausreichend Auflösung für Retina-Displays.

**Achtung:** WebP-Dateinamen dürfen KEINE Leerzeichen enthalten — das Script ersetzt Leerzeichen automatisch durch Bindestriche.

### Schritt 4: JSON + Locale-Overlay + Build

`build:full` hat einen **24h-Cache** — für einen frischen Mix auf Mixcloud muss `--force` die API-Abfrage erzwingen:

```bash
node scripts/fetch-mixcloud.mjs --force && pnpm run mix:i18n && astro build && node scripts/generate-rss.mjs && node scripts/generate-urllist.mjs
```

**Oder einfach:**
```bash
pnpm run build:full  # ACHTUNG: Nutzt Cache! Für neue Mixes: --force nötig
```

**Was passiert dabei automatisch:**
1. `fetch-mixcloud.mjs` holt neueste Mixe von Mixcloud API (erzwungen via `--force`)
2. Tracklist aus `tracklists/` wird zugeordnet (Regex auf `Mix<nummer>`)
3. Hero-Image aus `tracklists/` wird gefunden, konvertiert und nach `public/tracklists/` kopiert
4. `blog-posts.json` + `mixcloud-data.json` werden aktualisiert
5. `pnpm run mix:i18n` erzeugt DE/EN-Texte in `src/data/mix-i18n.generated.json` (außerhalb von `blog-posts.json`)
6. OG-Vorschaubilder (1200×630 JPEG) werden aus Mixcloud-Covers generiert → `public/og/mix-{slug}.jpg` (`src/utils/og-image.js`)
7. Astro baut die neue Seite `/dj/mixes/<slug>` sowie `/en/dj/mixes/<slug>`
8. RSS-Feed + `urllist.txt` werden generiert

**Automatisch auf /links:** Die Seite `/links` zeigt den neuesten Mix automatisch als Mini-Player oben
(`MixcloudWidget variant="featured"` in `src/pages/links.astro`, liest `mixes[0]` aus `mixcloud-data.json`).
Nach dem Fetch ersetzt der neue Mix dort den vorherigen — kein manuelles Update nötig.

### Schritt 5: Überprüfen

- Öffne `http://localhost:4321/dj/mixes/<slug>` (im Dev-Modus)
- Prüfe ob Tracklist korrekt angezeigt wird
- Prüfe ob Bild geladen wird
- Verifiziere JSON-LD in den Page Source

### Schritt 6: Commit + Push

Vor dem Commit die Definition of Done aus `AGENTS.md` ausführen:
`pnpm run lint && pnpm run check && pnpm run build && pnpm run build:seo && pnpm test:run`.
Danach nur die geänderten Daten-/Asset-Dateien stagen, mit konventioneller Nachricht committen
(z. B. `feat: add new mix`) und pushen.

---

## Record-Labels pflegen

Die Tracklist-Tabellen können optional eine **Label-Spalte** mit Link auf die Label-Website anzeigen.
Die Daten werden **manuell** in `src/data/labels.json` gepflegt und zur Renderzeit über den Track-String
nachgeschlagen — `tracklist` in `blog-posts.json` bleibt unverändert eine String-Liste.

**Format:**

```json
{
  "labels": {
    "toolroom": { "name": "Toolroom", "url": "https://toolroomrecords.com" },
    "defected": { "name": "Defected", "url": "https://defected.com" }
  },
  "tracks": {
    "Basement Jaxx - Fly Life": "defected",
    "Mark Knight - Man With The Red Face": "toolroom"
  }
}
```

- `labels` — Label-**ID** → `{ name, url }`. Die ID ist ein eindeutiger, frei wählbarer Schlüssel
  (Slug wie `"toolroom"` oder fortlaufende Nummer `"1"`). `name` ist der Anzeigename, `url` die Website.
- `tracks` — Track-String **exakt wie in der Tracklist** (`Artist - Title`) → Label-**ID**.
- Tracks referenzieren Labels über die **ID**, nicht über den Namen: Umbenennungen betreffen dann nur
  den `name` in `labels`, und zwei Labels mit gleichem Anzeigenamen bleiben unterscheidbar.
- Ein Label ohne `url` wird als reiner Text (ohne Link) angezeigt; existiert die referenzierte ID nicht,
  wird kein Label ausgegeben.

**Verhalten:**

- Der Abgleich ignoriert Groß-/Kleinschreibung, führende/abschließende Leerzeichen und ein
  abschließendes Komma (`normalizeTrack` in `src/utils/track-labels.js`).
- Die Label-Spalte erscheint nur, wenn für den jeweiligen Mix **mindestens ein** Track ein Label hat;
  sonst bleibt die Tabelle zweispaltig (Artist | Title). Tracks ohne Label zeigen `—`.
- Gerendert wird die Tabelle über die gemeinsame Komponente
  `src/components/dj/TracklistTable.astro` (genutzt von `/dj/mixes/{slug}` und `/dj/mixes-weekly`).
- Konsistenz prüfen: `validateLabelRegistry()` in `src/utils/track-labels.js` meldet fehlende Namen,
  ungültige URLs sowie Tracks mit fehlender oder unbekannter Label-ID.

Die Registry ist bereits mit Labels und Track-Zuordnungen gefüllt — neue Tracks bei Bedarf ergänzen.

### Labels recherchieren

Statt alle Tracks manuell zu pflegen, gibt es ein zweistufiges Werkzeug. Es liest die
Rekordbox-CUEs aus einem Verzeichnis, das **nicht** im Repo liegt, und ermittelt die Labels
offline aus den Quelldatei-Tags (bevorzugt `label`/`organization`/`publisher`-Tag, sonst
`[Label]` in Titel/Dateiname, Album-Klammer oder Promo-`comment`) sowie online über die
MusicBrainz-API als Fallback. (Die iTunes-Search-API liefert kein `label`-Feld; Beatport ist
per Cloudflare/OAuth geblockt.)

```bash
# 1. Recherche (offline-first, CUE-Pfad per CLI oder Umgebungsvariable)
LABEL_CUE_DIR="/mnt/c/Users/holge/Music/rekordbox/Recording/DJ Hulk" pnpm run label:research
# optional: --offline (nur CUE-Tags), --limit N,
#           --match-threshold 0.82, --lookup-threshold 0.8

# 2. Vorschläge sichten (label-research.json + label-research-report.md), dann übernehmen
pnpm run label:apply --dry-run   # nur Zusammenfassung
pnpm run label:apply             # schreibt src/data/labels.json
```

- Ergebnis der Recherche ist `label-research.json` (+ Report). `src/data/labels.json` wird dabei
  **nicht** verändert; die Artefakte sind gitignored.
- `label:apply` dedupliziert Label-Namen (Groß-/Kleinschreibung) und vergibt Slug-IDs. `url` bleibt
  zunächst leer und kann anschließend in `labels.json` ergänzt werden (`--overwrite` überschreibt
  bereits gesetzte Track-Zuordnungen; `--in`/`--registry` überschreiben die Pfade).
- Nach dem Übernehmen `pnpm run build` ausführen; die Label-Spalte erscheint pro Mix automatisch.

**CLI-Flags & Caches**

| Flag | Bedeutung |
|---|---|
| `--cue-dir <pfad>` | CUE-Verzeichnis (alternativ `LABEL_CUE_DIR` / `DJ_CUE_DIR`) |
| `--offline` | nur CUE-Tags, keine MusicBrainz-Abfrage |
| `--limit N` | maximal N eindeutige Tracks verarbeiten |
| `--match-threshold 0.82` | Mindest-Score für Offline-Zuordnung |
| `--lookup-threshold 0.8` | Mindest-Score für Online-Zuordnung |
| `--data` / `--out` / `--report` | alternative Pfade für Eingabe und Artefakte |

Caches: `.label-tag-cache.json` (ffprobe-Tags der Quelldateien) und `.label-lookup-cache.json`
(MusicBrainz-Antworten). Beide sind gitignored.

**Wie der Abgleich funktioniert**

- Jeder Track-String aus `blog-posts.json` wird gegen alle CUE-Einträge (`PERFORMER - TITLE`) verglichen.
- `trackVariants` bildet Varianten (voll, ohne Klammer-Qualifier, Titelanteil nach dem ersten ` - `),
  damit `(Extended Mix)` vs. `(Original)` und vertauschte `Titel - Artist`-Reihenfolgen zusammenfinden.
- `similarity` kombiniert Bigram- und Token-Dice; enthält der kürzere String den längeren, gilt 0.9.
- Der höchste Score ≥ `--match-threshold` gewinnt; der veröffentlichte Track-String bleibt Schlüssel.
- Online: MusicBrainz-Recording-Suche (max. 5 Treffer); der beste Treffer wird über
  `Titel*0.9 ± Artist-Bonus` bewertet (`-0.25` ohne Artist-Überlappung), danach wird das erste Label
  aus `release?inc=labels` gelesen. Übernommen ab `--lookup-threshold`, rate-limitiert
  (~1 Request/Sekunde) und mit aussagekräftigem User-Agent.
- Nicht-Musik-Einträge (Jingles/Sweeper) werden vorher aussortiert.

**Label-Bereinigung (`cleanLabel`/`cleanBracketLabel`)**

- Verwirft Promo-/Hosting-Dienste (Inflyte, LabelEngine, PromoCloud …), generische Platzhalter
  (`white label`, `unknown`, `self-released` …), URLs sowie zu kurze/lange Werte.
- Klammer-Labels werden zusätzlich verworfen, wenn sie Mix-Qualifier (`extended`, `remix` …),
  Genre-Begriffe (`house`, `techno` …), Ländercodes oder reine Zahlen sind.
- `source` in den Vorschlägen: `publisher`/`tag` (Datei-Tag), `title`/`album` (Klammer),
  `comment` (Promo), `musicbrainz` (online).

<a id="unreleased-kandidaten-wiederholt-pruefen"></a>
### Unreleased-Kandidaten wiederholt prüfen

Promos, Edits und Private Remixes sind zum Zeitpunkt eines Mixes oft noch nicht veröffentlicht und erscheinen später bei einem Label. Damit solche Tracks nicht dauerhaft als `Unreleased` in der Registry hängen, werden sie in `src/data/unreleased-candidates.json` (im Repo getrackt) gesammelt.

Bei **jeder** späteren Label-Recherche (nach dem Mixcloud-Fetch!):

1. Datei laden und alle Einträge mit `status: "pending"` erneut prüfen — offline aus CUE-Tags, via MusicBrainz und bei Bedarf per Web-Suche (Artist + Titel + exakte Version).
2. Nur zuordnen, wenn Artist, Titel **und Version/Remix** exakt übereinstimmen. Ähnliche Titel anderer Remixes sind keine Belege: `DANGER DANGER (Mat Frank Private Remix)` ist nicht derselbe Track wie ein anderer `DANGER`-Remix, und `Deep Fear (Push It Up)` nicht wie `Deep Fear (Phobia Radio Edit)` von Netswork International.
3. Bei einem Fund: Label-ID in `src/data/labels.json` setzen, Kandidat auf `status: "released"` setzen und `label`, `releasedAt` sowie `lastChecked` ergänzen.
4. Ohne Fund: nur `lastChecked` aktualisieren, `status` bleibt `pending`.
5. Neue Kandidaten ergänzen, sobald ein Track als `unreleased` geführt wird oder Marker wie `EDIT`, `BOOTLEG`, `PRIVATE`, `REFIX` oder `REWORK` im Titel trägt.

Die Datei enthält nur offene und kürzlich aufgelöste Fälle und bleibt versioniert, damit der Abgleich mixübergreifend funktioniert.

### Label-URLs recherchieren & pflegen

Für Labels ohne Website gibt es einen separaten Schritt:

```bash
# 1. URLs über MusicBrainz recherchieren (kanonisch)
pnpm run label:urls
# → label-urls.json + label-urls-report.md

# 2. Optional: Pattern-Fallback für Labels ohne MusicBrainz-Treffer
node scripts/label-url-finder.mjs
# → label-url-proposals.json + label-url-proposals-report.md

# 3. Optional: Quality-Check (HTML-Content prüfen, Domain-Parking filtern)
node scripts/label-url-quality.mjs
# → label-url-quality-report.json/.md

# 4. Vorschläge prüfen/korrigieren (Artefakt editieren), dann übernehmen
pnpm run label:urls:apply --dry-run
pnpm run label:urls:apply
# gleichwertig für das Finder-Artefakt:
node scripts/label-apply.mjs --urls label-url-proposals.json [--overwrite] [--dry-run]
```

- `pnpm run label:urls` fragt die MusicBrainz-Label-Entity ab (`inc=url-rels`, rate-limitiert, gecached);
  `--force` recherchiert auch Labels, die bereits eine URL haben
- `label-url-finder.mjs` ist das optionale Fallback: heuristische Domain-Patterns + HEAD-Check
  (abfragt kein MusicBrainz) für Labels, die MusicBrainz nicht liefern konnte
- `label-url-quality.mjs` prüft die **bereits in `labels.json` gesetzten** URLs auf Musik-Keywords
  und filtert Domain-Parking/Verkauf (also nach dem Apply laufen lassen)
- Review-Artefakte (`label-urls.json`, `label-url-proposals.json`, Reports) sind gitignored
- `label:urls:apply` (= `label-apply.mjs --urls`) merged **nur** die `url`-Felder,
  Track-Zuordnungen bleiben unberührt; bestehende URLs nur mit `--overwrite`
- MusicBrainz-URL-Priorität (erster Treffer gewinnt): offizielle Homepage → Bandcamp → Beatport →
  SoundCloud → Discogs als Fallback. Keine geparkten Domains, For-Sale-/Maintenance-Seiten oder
  falschen Namensvetter verwenden.
- Beatport blockt Skripte per Cloudflare (HTTP 403). Labelseiten über Suchtreffer/Seitentitel
  verifizieren; ein 403 im Quality-Report bedeutet nicht automatisch einen toten Link.
- Edit-/Bootleg-Tracks ohne Label als `unreleased` führen.

---

## SEO-Optimierung

Jede Mix-Seite erhält automatisch:

**Title:** `Mix#176 - Latin House / Tech House by DJ Hulk | DJ Hulk` (max 70 Zeichen, ellipsis)

**Description:** Erste 160 Zeichen der Mix-Beschreibung (Fallback: Generische Beschreibung)

**JSON-LD (Structured Data):**
- `AudioObject` - Mix-Details (Titel, Beschreibung, Dauer, Datum, Genre, Producer) — **Dauer in ISO 8601 (PTnMnS)**
- `BlogPosting` - Mix als Blog-Post (Headline, Description, DatePublished, Author)
- `BreadcrumbList` - Navigation (Home → DJ Hulk → Weekly DJ Mixes → Mix-Titel)
- `Person` - DJ Hulk als Produzent

**Open Graph:**
- `og:title` - DJ Hulk - Mix-Titel
- `og:type` - music.playlist
- `og:image` - 1200×630 JPEG mit Logo + lokalem Mix-Titel aus `public/og/mix-{slug}-de.jpg` bzw. `-en.jpg`
- `twitter:player` - Mixcloud Player URL

**Canonical URL:** `https://holger-kampffmeyer.de/dj/mixes/{slug}`

**Sitemap:** Priorität 0.8, changefreq: WEEKLY

---

## Seiten-Struktur

### /dj/mixes-weekly (Übersicht)
- Neuester Mix (vollständig mit Player + Tracklist)
- Filter-Kategorien → verlinken auf `/dj/mixes-blog-archive?useCase=gym|drive|work|party`
- Suchfunktion (Client-seitig) für Mixes nach Artist, Titel oder Keyword
- Karussell mit allen Mixes → verlinkt auf `/dj/mixes/{slug}`
- Button "Mix Archive" → `/dj/mixes-blog-archive`
- Button "Full Mixcloud Library" → `/dj/mixes-blog-archive`
- Externe Links: Mixcloud, SoundCloud
- Spotify Playlist Embed

### /dj/mixes/{slug} (Einzelne Mix-Seite)
- Titel + Datum (orange Badge) + "Latest" Badge (wenn neuester)
- Genre Tags
- Use-Case Icons (Gym, Drive, Work, Party)
- Mixcloud Player (Tracklist ausgeblendet)
- Tracklist-Tabelle (Artist | Title | optional Label)
- Prev/Next Navigation zwischen Mixes → `/dj/mixes/{prevPost.slug}` / `/dj/mixes/{nextPost.slug}`
- Button "Back to Weekly DJ Mixes" → `/dj/mixes-weekly`
- Button "View Archive" → `/dj/mixes-blog-archive`
- **SEO:** AudioObject + BreadcrumbList + BlogPosting Schema, Open Graph Tags (og:type=music.playlist)

### /dj/mixes-blog-archive (Archiv)
- Kompakte Listenansicht
- Filter-Buttons (All, Gym, Drive, Work, Party) → `/dj/mixes-blog-archive?useCase=...`
- Pagination (12 Mixes pro Seite, `ITEMS_PER_PAGE` in `src/pages/dj/mixes-blog-archive.astro`)
- Titel, Datum, Tags pro Eintrag → verlinkt auf `/dj/mixes/{slug}`
- Button "Back to Weekly DJ Mixes" → `/dj/mixes-weekly`

---

## Troubleshooting

- **Keine Tracklist gefunden**: Prüfe ob Dateiname "Mix{nummer}" enthält und "tracklist" im Namen ist
- **Kein Hero-Image**: Prüfe ob WebP-Datei in `public/tracklists/` existiert
- **Falsche Use-Cases**: Tag nicht im Mapping → ergänze in `src/data/genre-use-case-mapping.json`
- **Seite nicht generiert**: Prüfe ob `hasTracklist: true` in blog-posts.json