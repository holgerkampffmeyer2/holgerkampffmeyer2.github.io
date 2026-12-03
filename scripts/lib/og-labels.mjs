import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR } from './og-overlay.mjs';
import { isIndexableLabel } from '../../src/utils/label-indexability.mjs';

const LABELS_PATH = path.join(ROOT_DIR, 'src/data/labels.json');

export function readLabelRegistry() {
  return JSON.parse(fs.readFileSync(LABELS_PATH, 'utf-8'));
}

export function buildTrackLabels(registry) {
  const labels = registry?.labels ?? {};
  const tracks = registry?.tracks ?? {};
  const index = new Map();

  function normalizeTrack(track) {
    if (!track) return '';
    return String(track)
      .replace(/,\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  for (const [track, id] of Object.entries(tracks)) {
    const key = normalizeTrack(track);
    const def = id ? labels[id] : null;
    if (!key || !def) continue;
    index.set(key, { id, name: def.name, url: def.url || null });
  }

  return {
    get(track) {
      return index.get(normalizeTrack(track)) ?? null;
    },
  };
}

/** Most frequent indexable labels of a single mix, capped at `limit`. */
export function getTopLabels(tracklist, registry = readLabelRegistry(), limit = 4) {
  if (!tracklist || tracklist.length === 0) return [];
  const trackLabels = buildTrackLabels(registry);
  const counts = new Map();

  for (const track of tracklist) {
    const label = trackLabels.get(track);
    if (!label || !isIndexableLabel(label.name)) continue;
    counts.set(label.name, (counts.get(label.name) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name]) => name);
}

/** Most frequent indexable labels across all registered tracks. */
export function getTopRegistryLabels(registry = readLabelRegistry(), limit = 4) {
  const counts = new Map();

  for (const id of Object.values(registry.tracks ?? {})) {
    const name = registry.labels?.[id]?.name;
    if (!name || id === 'unreleased' || !isIndexableLabel(name)) continue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name]) => name);
}
