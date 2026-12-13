/**
 * Shared utilities for loading Mixcloud data.
 * Avoids duplicate loading logic in DjInfoPage and links.astro.
 */

interface MixcloudMix {
  title: string;
  key: string;
  url: string;
  created_time: string;
  src: string;
  description?: string | null;
  [key: string]: any;
}

interface MixcloudData {
  mixes: MixcloudMix[];
  lastUpdated?: string;
}

/** Loads and parses mixcloud-data.json with error handling. */
export async function loadMixcloudData(): Promise<MixcloudData> {
  try {
    const imported = await import('../data/mixcloud-data.json');
    if (imported && imported.default && Array.isArray(imported.default.mixes)) {
      return imported.default;
    }
    throw new Error('mixcloud-data.json has invalid structure: missing default.mixes array');
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error(`Failed to load mixcloud-data.json: ${msg}`);
    return { mixes: [] };
  }
}

/** Returns the latest mix (first in array) or null. */
export async function getLatestMix(): Promise<MixcloudMix | null> {
  const data = await loadMixcloudData();
  return data.mixes && data.mixes.length > 0 ? data.mixes[0] : null;
}

/** Returns all mixes. */
export async function getAllMixes(): Promise<MixcloudMix[]> {
  const data = await loadMixcloudData();
  return data.mixes || [];
}