import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Staging builds use `--mode staging`. Astro does not pass the mode to this file.
const isStaging = /--mode[= ]staging\b/.test(process.argv.join(' '));

export default defineConfig({
  // The canonical host in every environment, so staging never becomes canonical.
  site: 'https://joonashiltunen.fi',
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: isStaging ? [] : [sitemap()],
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
