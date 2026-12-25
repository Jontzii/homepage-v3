import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { homeUpdated } from './src/lib/dates.ts';

// Staging builds use `--mode staging`. Astro does not pass the mode to this file.
const isStaging = /--mode[= ]staging\b/.test(process.argv.join(' '));

/** The content date of a page: `updated` or `published` in a story's frontmatter. */
function lastmod(url) {
  const path = new URL(url).pathname;
  if (path === '/') return homeUpdated;
  const story = readFileSync(`src/content${path.replace(/\/$/, '')}.md`, 'utf8');
  const date = (field) => story.match(new RegExp(`^${field}: '(.+)'$`, 'm'))?.[1];
  const found = date('updated') ?? date('published');
  if (!found) throw new Error(`No date for ${path} in the sitemap`);
  return found;
}

export default defineConfig({
  // The canonical host in every environment, so staging never becomes canonical.
  site: 'https://joonashiltunen.fi',
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: isStaging
    ? []
    : [sitemap({ serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }) })],
  vite: { plugins: [tailwindcss()] },
  // Provisional choice. The final type is decided with the design tokens in phase 2.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'B612 Mono',
      cssVariable: '--font-b612-mono',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
