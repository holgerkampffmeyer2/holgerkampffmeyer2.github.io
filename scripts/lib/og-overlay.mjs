import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const OG_DIR = path.join(ROOT_DIR, 'public/og');
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const LOGO_PATH = path.join(ROOT_DIR, 'public/img/djhulk_logo.webp');

function escapeXml(str) {
  const amp = String.fromCharCode(38);
  const entities = {
    '&': amp + 'amp;',
    '<': amp + 'lt;',
    '>': amp + 'gt;',
    '"': amp + 'quot;',
    "'": amp + 'apos;',
  };
  return String(str).replace(/[&<>"']/g, (c) => entities[c]);
}

export function wrapText(text, maxChars = 32, maxLines = 2) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    if (lines.length === maxLines) break;
  }

  if (lines.length < maxLines && current) lines.push(current);

  if (lines.length === maxLines) {
    const consumed = lines.join(' ').length;
    if (consumed < String(text || '').length) {
      let last = lines[maxLines - 1];
      last = last.length > maxChars - 1 ? `${last.slice(0, maxChars - 1)}…` : `${last}…`;
      lines[maxLines - 1] = last;
    }
  }

  return lines.length ? lines : [''];
}

/** Keep the branding in the logo instead of repeating it in the title. */
export function overlayTitle(title) {
  return String(title || '')
    .replace(/\s*[|–—-]\s*DJ Hulk\s*$/i, '')
    .replace(/^DJ Hulk\s*[-–—|]\s*/i, '')
    .trim();
}

function buildOverlay({ eyebrow, kicker, title, subtitle, details, detailHeader, url }) {
  const titleLines = wrapText(title);
  const titleLineHeight = 66;
  const lastTitleY = 262 + (titleLines.length - 1) * titleLineHeight;
  const subtitleY = lastTitleY + 48;
  const detailHeaderY = subtitleY + 38;
  const detailsY = detailHeaderY + 30;

  const titleHtml = titleLines
    .map(
      (line, index) =>
        `<text x="64" y="${262 + index * titleLineHeight}" fill="#ffffff" font-family="DejaVu Sans, sans-serif" font-size="58" font-weight="700" letter-spacing="-1">${escapeXml(line)}</text>`,
    )
    .join('\n    ');

  const detailsHtml = details.length
    ? `
    <text x="64" y="${detailHeaderY}" fill="#a1a1aa" font-family="DejaVu Sans, sans-serif" font-size="17" font-weight="600" letter-spacing="2">${escapeXml(detailHeader)}</text>
    ${details
      .map(
        (detail, index) =>
          `<text x="64" y="${detailsY + index * 28}" fill="#22d3ee" font-family="DejaVu Sans, sans-serif" font-size="18" font-weight="600">• ${escapeXml(detail)}</text>`,
      )
      .join('\n    ')}`
    : '';

  return `
  <svg width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dark" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#05050f" stop-opacity="0.96"/>
        <stop offset="55%" stop-color="#05050f" stop-opacity="0.76"/>
        <stop offset="100%" stop-color="#05050f" stop-opacity="0.12"/>
      </linearGradient>
      <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05050f" stop-opacity="0"/>
        <stop offset="100%" stop-color="#05050f" stop-opacity="0.82"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#22d3ee"/>
      </linearGradient>
    </defs>
    <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#dark)"/>
    <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#bottom)"/>
    <rect x="0" y="0" width="10" height="${OG_HEIGHT}" fill="url(#accent)"/>
    <text x="240" y="104" fill="#f97316" font-family="DejaVu Sans, sans-serif" font-size="23" font-weight="700" letter-spacing="5">${escapeXml(eyebrow)}</text>
    <text x="240" y="140" fill="#d4d4d8" font-family="DejaVu Sans, sans-serif" font-size="18" font-weight="500" letter-spacing="2">${escapeXml(kicker)}</text>
    ${titleHtml}
    <text x="64" y="${subtitleY}" fill="#22d3ee" font-family="DejaVu Sans, sans-serif" font-size="23" font-weight="600" letter-spacing="2">${escapeXml(subtitle)}</text>
    ${detailsHtml}
    <line x1="64" y1="558" x2="600" y2="558" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
    <text x="64" y="592" fill="#f97316" font-family="DejaVu Sans, sans-serif" font-size="21" font-weight="700">${escapeXml(url)}</text>
  </svg>`;
}

function resolvePath(value, base) {
  return path.isAbsolute(value) ? value : path.join(base, value);
}

/**
 * Renders a 1200x630 social preview: real DJ Hulk logo + text overlay on top
 * of the actual page image. Existing files are kept unless `force` is set.
 *
 * @returns {Promise<boolean>} true when a file was written
 */
export async function renderOgImage({
  source,
  output,
  force = false,
  eyebrow = 'DJ HULK · STUTTGART',
  kicker = 'HOUSE · TECH HOUSE · DRUM & BASS',
  title,
  subtitle = '',
  details = [],
  detailHeader = '',
  url = 'holger-kampffmeyer.de',
  logoWidth = 150,
}) {
  const sourcePath = resolvePath(source, ROOT_DIR);
  const outputPath = resolvePath(output, ROOT_DIR);
  if (fs.existsSync(outputPath) && !force) {
    console.log(`• ${path.relative(ROOT_DIR, outputPath)} (exists)`);
    return false;
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const logo = await sharp(LOGO_PATH)
    .trim()
    .resize({ width: logoWidth })
    .png()
    .toBuffer();
  const overlay = buildOverlay({
    eyebrow,
    kicker,
    title: overlayTitle(title),
    subtitle,
    details,
    detailHeader,
    url,
  });

  await sharp(sourcePath)
    .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
    .composite([
      { input: Buffer.from(overlay), top: 0, left: 0 },
      { input: logo, top: 52, left: 64 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outputPath);

  const meta = await sharp(outputPath).metadata();
  console.log(`✓ ${path.relative(ROOT_DIR, outputPath)} (${meta.width}×${meta.height})`);
  return true;
}
