# Build & Deployment

Commands in [AGENTS.md](../AGENTS.md). Details siehe unten.

## Build-Prozess

### build (Standard)
1. `node scripts/fetch-social-stats.mjs` → Follower-Zahlen aktualisieren → `src/data/social-stats.json`; bei erfolgreichem Abruf wird auch `updatedAt` auf das Build-Datum gesetzt
2. `node scripts/generate-site-og.mjs` → gebrandete OG-Bilder (1200×630 JPEG, Logo + lokaler Titel) für statische Seiten inkl. Booking
3. `node scripts/generate-mix-og.mjs` → OG-Bilder (1200×630 JPEG) für Mix-Seiten, DE/EN
4. `astro build` → statische Seite in `dist/` (inkl. Sitemap via @astrojs/sitemap)

### build:full (für neue Mix-Posts)
1. `node scripts/fetch-mixcloud.mjs` → Mixcloud-Daten abrufen (parallelisiert) → `src/data/`
2. `pnpm run mix:i18n` → DE/EN-Overlay für alle Mix-Posts
3. `node scripts/fetch-social-stats.mjs` → Follower-Zahlen aktualisieren
4. `node scripts/optimize-images.mjs` → Bilder optimieren
5. `node scripts/generate-site-og.mjs` → OG-Bilder für statische Seiten (DE/EN)
6. `node scripts/generate-mix-og.mjs` → OG-Bilder für Mixe (DE/EN)
7. `node scripts/lastmod.mjs` → letzte Git-Änderungsdaten sammeln → `.lastmod-cache.json` (Sitemap-`lastmod`)
8. `astro build` → statische Seite in `dist/` (inkl. Sitemap via @astrojs/sitemap)
9. `node scripts/generate-rss.mjs` → RSS-Feed → `public/rss.xml` + `dist/rss.xml`
10. `node scripts/generate-urllist.mjs` → `public/urllist.txt` + `dist/urllist.txt`

### build:seo (nach Code-Änderungen)
1. `node scripts/lastmod.mjs` → `.lastmod-cache.json` aktualisieren
2. `node scripts/generate-rss.mjs` → RSS-Feed aktualisieren
3. `node scripts/generate-urllist.mjs` → urllist.txt generieren

`build:seo` arbeitet lokal (`dist/`, `src/data/blog-posts.json`, Git-Historie) und benötigt keinen Push. Neue Mix-URLs stehen dadurch schon vor dem Deploy in RSS/urllist; `pnpm run indexnow-submit` erst nach Push und Deployment ausführen, sonst werden noch nicht erreichbare URLs gemeldet.

### Test
- `pnpm test` / `pnpm test:run` — Unit-Tests (Vitest)
- `isolate: false` in `vitest.config.ts` wiederverwendet Worker über Dateien hinweg; nur geeignet, solange Tests keine globalen Seiteneffekte hinterlassen
- `pnpm test:coverage` — Coverage-Report (v8, Schwellen: 70% lines/statements, 60% functions, 50% branches)

## Paketmanager
- Version ist in `package.json` als `packageManager` gepinnt (`pnpm@12.4.2`) und gilt für lokal und CI gleichermaßen.
- Corepack installiert die gepinnte Version beim ersten Aufruf. Ein Workflow braucht dafür nur `corepack enable` — kein `corepack prepare` mit eigener Versionsangabe.
- **Major-Wechsel:** `node_modules` einmalig mit `rm -rf node_modules && pnpm install` neu aufbauen. Sonst verlangt pnpm einen Purge, der ohne TTY abbricht (`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`).

## Caching
- Mixcloud-Script: 24h Cache (`node_modules/.mixcloud-fetch`), Details-Requests parallelisiert
- **Wichtig:** Für neue Mixes auf Mixcloud muss `--force` verwendet werden: `node scripts/fetch-mixcloud.mjs --force`
- Social-Stats haben keinen lokalen Cache: Bei Fehlschlägen bleiben die letzten Werte und das letzte Datum erhalten; der Build bricht deshalb nicht ab
- `pnpm run build` aktualisiert Social Stats, Site-/Mix-OG-Bilder und die Seite; `build:seo` ergänzt RSS/urllist
- OG-Generatoren überspringen vorhandene Dateien; mit `pnpm run og:all` (intern `--force`) werden alle Site-/Mix-Bilder neu geschrieben. `pnpm run epk:og` erzeugt die beiden Booking-Varianten immer neu.
- Für frische Mix-Daten + SEO: `pnpm run build:full`

## CI (GitHub Actions)

### deploy.yml (main branch)
- **4 parallele Jobs (alle blockierend):** `build` + `check` + `lint` + `test` → `deploy`
- `paths-ignore`: `*.md`, `docs/**`, `README*` → docs-only pushes lösen keinen Deploy aus
- `concurrency.cancel-in-progress: true` für main branch

### weekly-mixcloud.yml (wöchentlich, Sonntag 10:00)
- Parallele Jobs: `build` + `check` + `lint` + `test` → `deploy`
- Kein redundanter zweiter Build
- Smoke-Test + Unit-Tests integriert
- `concurrency.cancel-in-progress: true`

## Output
- `dist/` - statische HTML-Dateien
- `dist/sitemap-index.xml` + `dist/sitemap-0.xml` - generiert von @astrojs/sitemap während Build
- `dist/rss.xml` - RSS-Feed
- `dist/urllist.txt` - URL-Liste für IndexNow (via `pnpm run indexnow-submit`)
- `public/urllist.txt` - Kopie für nächsten Build
- `public/og/` - Open Graph Bilder für Mix-Seiten
