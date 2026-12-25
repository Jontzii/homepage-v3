import type { APIRoute } from 'astro';
import { isStaging } from '../lib/site';

export const GET: APIRoute = ({ site }) =>
  new Response(
    isStaging
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`,
  );
