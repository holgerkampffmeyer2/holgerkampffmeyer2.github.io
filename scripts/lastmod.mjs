import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, '..');
const CACHE_PATH = path.join(ROOT_DIR, '.lastmod-cache.json');
const BLOG_DATA_PATH = path.join(ROOT_DIR, 'src/data/blog-posts.json');

let cache = null;

function collectSourceFiles() {
  const files = new Set();
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.add(full.slice(ROOT_DIR.length + 1));
    }
  }
  walk(path.join(ROOT_DIR, 'src/pages'));
  return [...files];
}

function gitDatesForFiles(files) {
  return new Promise((resolve) => {
    if (files.length === 0) {
      resolve(new Map());
      return;
    }

    execFile(
      'git',
      ['log', '--format=%x1e%cI', '--name-only', '--', ...files],
      { cwd: ROOT_DIR, maxBuffer: 16 * 1024 * 1024 },
      (err, stdout) => {
        const dates = new Map();
        if (!err) {
          let commitDate = null;
          for (const line of stdout.split('\n')) {
            const value = line.trim();
            if (!value) continue;
            if (value.startsWith('\x1e')) {
              commitDate = value.slice(1);
              continue;
            }
            if (commitDate && !dates.has(value)) dates.set(value, commitDate);
          }
        }
        resolve(dates);
      }
    );
  });
}

async function buildCache() {
  const files = collectSourceFiles();
  const gitDates = await gitDatesForFiles(files);
  const result = {};

  for (const file of files) {
    const date = gitDates.get(file) || (() => {
      const stat = fs.statSync(path.join(ROOT_DIR, file), { throwIfNoEntry: false });
      return stat ? stat.mtime.toISOString() : null;
    })();
    if (date) result[file] = date.slice(0, 10);
  }

  return result;
}

async function writeCache(data) {
  await fs.promises.mkdir(path.dirname(CACHE_PATH), { recursive: true });
  await fs.promises.writeFile(CACHE_PATH, JSON.stringify(data, null, 2));
}

function getLastModifiedCache(pathOverride) {
  const cachePath = pathOverride || CACHE_PATH;
  if (!pathOverride && cache) return cache;
  if (fs.existsSync(cachePath)) {
    try {
      const data = JSON.parse(fs.readFileSync(cachePath, 'utf-8'));
      if (!pathOverride) cache = data;
      return data;
    } catch {
      // corrupt — treated as missing
    }
  }
  return null;
}

function lastModifiedFor(srcFiles, mapOverride) {
  const map = mapOverride || getLastModifiedCache() || {};
  let latest = null;
  for (const file of srcFiles) {
    const date = map[file];
    if (date && (!latest || date > latest)) latest = date;
  }
  return latest;
}

function resolveSourceFiles(pagePath) {
  const trim = pagePath.replace(/^\/|\/$/g, '');
  if (!trim) return ['src/pages/index.astro'];
  if (trim.startsWith('dj/mixes/')) return null;
  if (trim === 'dj/labels') return ['src/pages/dj/labels/index.astro'];
  if (trim.startsWith('dj/labels/')) return ['src/pages/dj/labels/[label].astro'];
  return [`src/pages/${trim}.astro`];
}

function getMixDate(slug) {
  try {
    const data = JSON.parse(fs.readFileSync(BLOG_DATA_PATH, 'utf-8'));
    const post = (data.posts || []).find(p => p.slug === slug);
    if (post && post.created_time) return post.created_time.split('T')[0];
  } catch {
    // ignore
  }
  return null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const data = await buildCache();
  await writeCache(data);
  console.log(`✅ lastmod cache written to .lastmod-cache.json with ${Object.keys(data).length} files`);
}

export { buildCache, getLastModifiedCache, getMixDate, lastModifiedFor, resolveSourceFiles, writeCache };
