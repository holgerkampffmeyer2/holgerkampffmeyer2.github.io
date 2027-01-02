/**
 * Label-Recherche über Bandcamp.
 *
 * Bandcamp hat keine öffentliche REST-API ohne API-Key. Stattdessen wird die
 * öffentliche Suchseite abgefragt und nach Track-Seiten gesucht. Auf der
 * gefundenen Track-Seite wird das Label aus dem HTML extrahiert (meist steht
 * es im Bereich "released by <Label>" oder als Link auf <label>.bandcamp.com).
 *
 * Dies ist eine Heuristik ohne Garantie auf Vollständigkeit. Ergebnisse werden
 * mit einem niedrigeren Confidence-Score (0.7) zurückgeliefert und müssen im
 * Review-Artefakt `label-research.json` gesichtet werden, bevor sie über
 * `label:apply` übernommen werden.
 *
 * Bei Netzwerkfehlern, fehlenden Treffern oder nicht parseablem HTML wird
 * `null` zurückgeliefert (graceful degradation).
 */
export const BANDCAMP_SEARCH_URL = (query) =>
  `https://bandcamp.com/search?q=${encodeURIComponent(query)}&item_type=t`;

const USER_AGENT =
  'Mozilla/5.0 (compatible; holger-kampffmeyer.de label-research/0.1; +https://holger-kampffmeyer.de)';

async function fetchHtml(fetchImpl, url) {
  const response = await fetchImpl(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' },
  });
  if (!response.ok) return null;
  return response.text();
}

/**
 * Extrahiert den Label-Namen aus einer Bandcamp-Track-Seite (HTML).
 * Sucht nach Mustern wie "released by <Label>" und nach
 * <label>.bandcamp.com-Links.
 * @param {string} html
 * @returns {string | null}
 */
function extractLabelFromBandcampPage(html) {
  // "released by <Label>" – häufig auf Bandcamp-Track-Seiten
  const releasedBy = html.match(/released by\s+([^<"'\n]+)/i);
  if (releasedBy) {
    const label = releasedBy[1].replace(/<[^>]*>/g, '').trim();
    if (label && label.length > 1) return label;
  }

  // <label>.bandcamp.com als Verweis auf das Label
  const labelLink = html.match(
    /(?:href="https:\/\/([a-z0-9-]+)\.bandcamp\.com)"[^>]*>(?:<[^>]+>)?\s*Label\s*<\/a>/i
  );
  if (labelLink) {
    return labelLink[1].replace(/-/g, ' ');
  }

  // Allgemeiner: auftretende .bandcamp.com-Domains als Label-Hinweis
  const labelDomains = [...html.matchAll(/https:\/\/([a-z0-9-]+)\.bandcamp\.com\//gi)]
    .map((m) => m[1])
    .filter((d) => d !== 'www' && d !== 'bandcamp')
    .slice(0, 3);
  if (labelDomains.length) {
    return labelDomains[0].replace(/-/g, ' ');
  }

  return null;
}

/**
 * Sucht auf Bandcamp nach einer Track-Seite für Artist + Titel und extrahiert das Label.
 * @param {{ artist?: string, title?: string }} track
 * @param {{ fetchImpl?: typeof fetch, rateLimit?: () => Promise<void> }} [options]
 * @returns {Promise<{ label: string, confidence: number, matchedName: string, source: 'bandcamp' } | null>}
 */
export async function lookupLabelBandcamp(track, options = {}) {
  const { fetchImpl = globalThis.fetch, rateLimit } = options;
  const artist = (track?.artist ?? '').trim();
  const title = (track?.title ?? '').trim();
  if (!artist || !title) return null;

  const query = `${artist} ${title}`;
  const url = BANDCAMP_SEARCH_URL(query);

  let html;
  try {
    if (rateLimit) await rateLimit();
    html = await fetchHtml(fetchImpl, url);
  } catch {
    return null;
  }
  if (!html) return null;

  // In den Suchergebnissen nach Track-Links suchen (/track/<slug> oder /album/<slug>)
  const trackLinks = [...html.matchAll(/href="([^"]*\/track\/[^"]+)"/gi)].map((m) => m[1]);
  const albumLinks = [...html.matchAll(/href="([^"]*\/album\/[^"]+)"/gi)].map((m) => m[1]);
  const candidateUrls = [...trackLinks, ...albumLinks].slice(0, 5);

  if (!candidateUrls.length) return null;

  // Erste vielversprechende Track-Seite öffnen und Label extrahieren
  for (const candidateUrl of candidateUrls) {
    const fullUrl = candidateUrl.startsWith('http')
      ? candidateUrl
      : `https://bandcamp.com${candidateUrl}`;
    let pageHtml;
    try {
      if (rateLimit) await rateLimit();
      pageHtml = await fetchHtml(fetchImpl, fullUrl);
    } catch {
      continue;
    }
    if (!pageHtml) continue;
    const label = extractLabelFromBandcampPage(pageHtml);
    if (label) {
      return {
        label,
        confidence: 0.7,
        matchedName: `${artist} - ${title}`,
        source: 'bandcamp',
      };
    }
  }

  return null;
}
