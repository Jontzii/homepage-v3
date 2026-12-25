import type { APIRoute } from 'astro';

export const prerender = false;

/** Tells the visitor which Cloudflare data centre answered. Returns nothing about the visitor. */
export const GET: APIRoute = ({ request }) => {
  const { cf } = request as Request & { cf?: { colo?: string } };

  return Response.json(
    { colo: cf?.colo ?? null },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } },
  );
};
