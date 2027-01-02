/**
 * Label-Recherche über Beatport.
 *
 * Hinweis: Beatport blockt automatisierte Anfragen per Cloudflare (HTTP 403).
 * Dieser Schritt wird daher als "best effort" ausgeführt: Bei 403/Timeout/
 * Netzwerkfehlern wird `null` zurückgeliefert und die Recherche fährt mit der
 * nächsten Quelle fort. Ein erfolgreicher Treffer wird mit Confidence 0.7
 * zurückgeliefert und muss im Review-Artefakt gesichtet werden.
 *
 * Da keine öffentliche Beatport-API ohne OAuth verfügbar ist, wird die öffentliche
 * Suchseite abgefragt und nach Label-Informationen im HTML gesucht.
 */
export const BEATPORT_SEARCH_URL = (query) =>
  `https://www.beatport.com/search?q=${encodeURIComponent(query)}`;

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

async function fetchHtml(fetchImpl, url) {
  const response = await fetchImpl(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'de-DE,de;q=0.9,en;q=0.8',
    },
  });
  if (!response.ok) return null;
  return response.text();
}

/**
 * Extrahiert den Label-Namen aus einer Beatport-Track-Seite (HTML).
 * Sucht nach Label-Links und dem "Label"-Feld.
 * @param {string} html
 * @returns {string | null}
 */
function extractLabelFromBeatportPage(html) {
  // Beatport zeigt das Label oft als Link auf /label/<name>/
  const labelLink = html.match(/href="[^"]*\/label\/([^\/"]+)\/?[^"]*"/i);
  if (labelLink) {
    const label = labelLink[1]
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    if (label && label.length > 1) return label;
  }

  // Alternativ: "Label: <Name>" Textmuster
  const labelText = html.match(/label[:\s]+([^<"'\n]{2,60})/i);
  if (labelText) {
    const label = labelText[1].trim();
    if (label && label.length > 1) return label;
  }

  return null;
}

/**
 * Sucht auf Beatport nach Artist + Titel und extrahiert das Label.
 * @param {{ artist?: string, title?: string }} track
 * @param {{ fetchImpl?: typeof fetch, rateLimit?: () => Promise<void> }} [options]
 * @returns {Promise<{ label: string, confidence: number, matchedName: string, source: 'beatport' } | null>}
 */
export async function lookupLabelBeatport(track, options = {}) {
  const { fetchImpl = globalThis.fetch, rateLimit } = options;
  const artist = (track?.artist ?? '').trim();
  const title = (track?.title ?? '').trim();
  if (!artist || !title) return null;

  const query = `${artist} ${title}`;
  const url = BEATPORT_SEARCH_URL(query);

  let html;
  try {
    if (rateLimit) await rateLimit();
    html = await fetchHtml(fetchImpl, url);
  } catch {
    return null;
  }
  if (!html) return null;

  // Auf der Suchergebnisseite nach Track-Links suchen (/track/<id>/<slug>)
  const trackLinks = [...html.matchAll(/href="([^"]*\/track\/\d+\/[^"]+)"/gi)].map(
    (m) => m[1]
  );
  const candidateUrls = trackLinks.slice(0, 5);

  if (!candidateUrls.length) return null;

  // Erste vielversprechende Track-Seite öffnen und Label extrahieren
  for (const candidateUrl of candidateUrls) {
    const fullUrl = candidateUrl.startsWith('http')
      ? candidateUrl
      : `https://www.beatport.com${candidateUrl}`;
    let pageHtml;
    try {
      if (rateLimit) await rateLimit();
      pageHtml = await fetchHtml(fetchImpl, fullUrl);
    } catch {
      continue;
    }
    if (!pageHtml) continue;
    const label = extractLabelFromBeatportPage(pageHtml);
    if (label) {
      return {
        label,
        confidence: 0.7,
        matchedName: `${artist} - ${title}`,
        source: 'beatport',
      };
    }
  }

  return null;
}
