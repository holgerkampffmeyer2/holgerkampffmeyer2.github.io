# Code Review Action Plan

## Priorität: High 🔴

### 1. BieteSection.astro löschen (Dead Code)
- **Datei:** `src/components/BieteSection.astro`
- **Begründung:** Nirgendwo importiert oder verwendet
- **Aufwand:** 1 Min

### 2. Unused Variable in label-overview.ts fixen
- **Datei:** `src/utils/label-overview.ts:48`
- **Problem:** `const { name, ... } = def` – `name` wird nicht genutzt
- **Fix:** `name` aus Destructuring entfernen
- **Aufwand:** 1 Min

---

## Priorität: Medium 🟡

### 3. `fill` Template-Helper extrahieren (DRY)
- **Neue Datei:** `src/utils/template.ts`
- **Betroffene Stellen (6x):**
  - `src/components/pages/MixesWeeklyPage.astro:38`
  - `src/components/pages/MixesArchivePage.astro:28`
  - `src/components/pages/LabelsPage.astro:33` (Server)
  - `src/components/pages/LabelsPage.astro:749` (Client – `fillTemplate`)
  - `src/components/pages/LabelDetailPage.astro:27`
  - `src/components/pages/MixesArchivePage.astro:290` (Client – `fillTemplate`)
- **Aufwand:** ~15 Min

### 4. Mixcloud-Daten laden konsolidieren
- **Neue Datei:** `src/utils/mixcloud-data.ts`
- **Betroffene Stellen:**
  - `src/components/pages/DjInfoPage.astro:58-69`
  - `src/pages/links.astro:12-20`
- **Export:** `getLatestMix()`, `getAllMixes()`
- **Aufwand:** ~10 Min

---

## Priorität: Low 🟢

### 5. Client/Server Duplicate in LabelsPage.astro entfernen
- **Problem:** `fillTemplate` (Zeile 749) + `escapeHtml` (Zeile 752-760) duplizieren Server-Logik
- **Lösung:** Shared Utility nutzen (aus Task 3) + `define:vars` für Client-Strings
- **Aufwand:** ~10 Min

### 6. Hardcoded baseUrl in schema-builders.ts entfernen
- **Datei:** `src/utils/schema-builders.ts`
- **Problem:** `'https://holger-kampffmeyer.de'` als Default in mehreren Funktionen
- **Lösung:** Defaults entfernen, `baseUrl` als Required-Param erzwingen
- **Aufwand:** ~10 Min

### 7. TypeScript 7 Upgrade prüfen
- **Aktuell:** 5.9.3 → **Latest:** 7.0.2
- **Prüfung:** `pnpm up -i typescript` → Tests laufen lassen
- **Risiko:** Breaking Changes in TS 7 (z.B. `import`/`export` types)
- **Aufwand:** ~20 Min (inkl. Test)

---

## Ausführungsreihenfolge

1. ✅ **High Priority** (schnell, sicher)
2. ✅ **Medium Priority** (DRY, wartbar)
3. 🔄 **Low Priority** (nice to have)

---

## Qualitäts-Sicherung nach jedem Schritt

```bash
pnpm run lint && pnpm run check && pnpm test:run
```

Finaler Check vor Commit:
```bash
pnpm run lint && pnpm run check && pnpm run build && pnpm run build:seo && pnpm test:run
```