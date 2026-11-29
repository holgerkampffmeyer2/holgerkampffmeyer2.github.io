// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import { getMixDate, lastModifiedFor, resolveSourceFiles } from './scripts/lastmod.mjs';
import { getThinLabelSlugs } from './src/utils/label-indexability.mjs';

const thinLabelPaths = new Set(getThinLabelSlugs().map((slug) => `/dj/labels/${slug}`));

export default defineConfig({
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        webp: { effort: 6 },
        avif: { effort: 4 },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  site: 'https://holger-kampffmeyer.de',
  base: '/',
  output: 'static',
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [sitemap({
    filter(page) {
      const path = new URL(page).pathname.replace(/\/$/, '');
      return !thinLabelPaths.has(path);
    },
    serialize(item) {
      const url = new URL(item.url);
      const path = decodeURIComponent(url.pathname);
      const trim = path.replace(/^\/|\/$/g, '');
      const lastmod = trim.startsWith('dj/mixes/')
        ? getMixDate(trim.slice('dj/mixes/'.length))
        : lastModifiedFor(resolveSourceFiles(path));
      const out = { ...item, lastmod: lastmod || new Date(0).toISOString(), priority: 0.5, changefreq: ChangeFreqEnum.MONTHLY };
      if (path === '/') { out.priority = 1.0; out.changefreq = ChangeFreqEnum.WEEKLY; }
      else if (path.startsWith('/dj/mixes') && path !== '/dj/mixes-blog-archive') { out.priority = 0.8; out.changefreq = ChangeFreqEnum.WEEKLY; }
      else if (path === '/djhulk-electronic-music') { out.priority = 0.8; out.changefreq = ChangeFreqEnum.WEEKLY; }
      else if (path === '/booking' || path === '/en/booking') { out.priority = 0.9; out.changefreq = ChangeFreqEnum.WEEKLY; }
      else if (path === '/work' || path === '/dj/videos' || path === '/dj/em3f') { out.priority = 0.6; }
      else if (path === '/links') { out.priority = 0.5; }
      else if (path === '/impressum') { out.priority = 0.3; out.changefreq = ChangeFreqEnum.YEARLY; }
      return out;
    }
  })],
  redirects: {
    '/dj/': '/djhulk-electronic-music',
    '/dj/mixes': '/dj/mixes-weekly',
    '/dj/mixes-all': '/dj/mixes-blog-archive',
    '/dj/mixes/all': '/dj/mixes-blog-archive',
    'dj/mixes.html': '/dj/mixes-weekly',
    '/mixes': '/dj/mixes-weekly',
    '/mixes.html': '/dj/mixes-weekly',

    '/dj/epk': '/booking',
    '/epk': '/booking',
    '/presskit': '/booking',
    '/booking.html': '/booking',
    '/en/epk': '/en/booking',

    '/vermietung': 'https://soundundlicht-stuttgart.de/vermietung',
    '/vermietung.html': 'https://soundundlicht-stuttgart.de/vermietung',
    '/vermietung/djpaket-fildern/': 'https://soundundlicht-stuttgart.de/vermietungdjpaket-fildern/',
    '/vermietung/jbl-partybox-300-320/': 'https://soundundlicht-stuttgart.de/vermietungjbl-partybox-300-320/',
    '/vermietung/kls-laser-bar/': 'https://soundundlicht-stuttgart.de/vermietungkls-laser-bar/',
    '/vermietung/ld-maui-28g3/': 'https://soundundlicht-stuttgart.de/vermietungld-maui-28g3/',
    '/vermietung/led-bossfx-nebelmaschine/': 'https://soundundlicht-stuttgart.de/vermietungled-bossfx-nebelmaschine/',
    '/vermietung/partylicht-moving-head/': 'https://soundundlicht-stuttgart.de/vermietungpartylicht-moving-head/',
    '/vermietung/partypaket-stuttgart/': 'https://soundundlicht-stuttgart.de/vermietungpartypaket-stuttgart/',
    '/vermietung/veranstaltungspaket-stuttgart/': 'https://soundundlicht-stuttgart.de/vermietungveranstaltungspaket-stuttgart/',
    '/vermietung/partylicht-moving-head.html': 'https://soundundlicht-stuttgart.de/vermietungpartylicht-moving-head/',
    '/vermietung/led-bossfx-nebelmaschine.html': 'https://soundundlicht-stuttgart.de/vermietungled-bossfx-nebelmaschine/',
    '/vermietung/jbl-partybox-300-320.html': 'https://soundundlicht-stuttgart.de/vermietungjbl-partybox-300-320/',
    '/vermietung/kls-laser-bar.html': 'https://soundundlicht-stuttgart.de/vermietungkls-laser-bar/',
    '/vermietung/ld-maui-28g3.html': 'https://soundundlicht-stuttgart.de/vermietungld-maui-28g3/',
    '/vermietung/djpaket-fildern.html': 'https://soundundlicht-stuttgart.de/vermietungdjpaket-fildern/'
  }
});
