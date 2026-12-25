# Architecture

Status: **planned**. No code exists yet. Update this file as the implementation becomes real, and mark
planned parts that are now built.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro** (latest stable) | Content-focused. Ships no JS by default. Static output is ideal for SEO. Islands for interactive parts. |
| Language | TypeScript (strict) | |
| Styling | Tailwind CSS v4 | The owner used it in v2. CSS-first config in `@theme`. |
| Interactive islands | Plain TS or web components by default. React only when a component really needs it. | Keep the JS small. The split-flap board can be a small custom element. |
| Content | Astro content collections (`src/content/`) with Zod schemas | One typed source for the page, the terminal and an optional CV. |
| Hosting | **Cloudflare Workers** with static assets, through the `@astrojs/cloudflare` adapter | The owner's choice. Static pages are served as assets. A few routes run on demand. |
| Edge storage | Workers KV (or the Cache API) for caching flight data | Only if the live-flights feature is built. |
| Tooling | ESLint, Prettier (with the Tailwind plugin), `astro check`, wrangler | Same QA gates as v2. |
| CI/CD | GitHub Actions: lint, format check, type check, build, deploy. `main` → staging, `prod` → production. | See "Environments and deployment". |
| Analytics | Cloudflare Web Analytics (no cookies) | The owner's choice. No other tracking. |

## Rendering model

- **Every page is prerendered** (static HTML at build time). This is the main SEO guarantee.
- **On-demand routes** (`export const prerender = false`) exist only for live data:
  - `GET /api/edge`: returns `{ colo, country? }` from the request's `cf` object. Return no personal data.
  - `GET /api/flights`: returns the aircraft near HEL, in a trimmed form.
- The page loads live widgets on the client after load, or as Astro server islands. A widget that fails
  shows a quiet fallback and never breaks the page.

Check how the runtime is exposed (`Astro.locals.runtime`, `cf`, `env` bindings) in the current
`@astrojs/cloudflare` docs. It has changed between adapter versions.

## Planned project layout

```
homepage-v3/
├── AGENTS.md / CLAUDE.md     # entry point for agents
├── meta/                     # project memory (this folder)
├── astro.config.mjs
├── wrangler.jsonc            # Worker name, assets, KV bindings, routes/custom domain
├── public/                   # robots.txt, favicons, static OG fallback
└── src/
    ├── content/              # content collections: experience, work, projects, education, certifications
    ├── content.config.ts     # Zod schemas
    ├── components/
    │   ├── board/            # split-flap departures board
    │   ├── flightpath/       # experience timeline
    │   ├── boardingpass/     # project cards
    │   ├── edge/             # live widgets (colo badge, flights)
    │   └── seo/              # <Head>, JSON-LD
    ├── layouts/
    ├── pages/
    │   ├── index.astro
    │   ├── work/[slug].astro
    │   ├── projects/[slug].astro
    │   ├── live.astro        # after launch
    │   ├── 404.astro
    │   └── api/              # on-demand Worker routes
    └── styles/global.css     # Tailwind v4 @theme tokens
```

### Subpages

- `/work/[slug]` and `/projects/[slug]` are prerendered from the `work` and `projects` collections. The
  short summary lives in the frontmatter (used on the home page) and the story in the Markdown body.
- `experience` holds the employers, roles and dates. A `work` entry refers to its employer there, so one
  employer can have several stories (Vincit has several client projects).
- Generate a page, and link to it, only when the entry has a finished story.

## SEO plan

- Static HTML for all content, semantic landmarks, one `<h1>`, and logical heading order.
- `<title>`, meta description and canonical URL on every page. `lang="en"`.
- JSON-LD `Person` schema: name, jobTitle, worksFor, alumniOf, sameAs (GitHub, LinkedIn), url.
- `@astrojs/sitemap` and `robots.txt`.
- Open Graph and Twitter cards. Generate the OG image at build time (for example Satori → PNG) in the
  boarding-pass style.
- Performance budget: Lighthouse 100 on every category. LCP comes from text, not an animation. Self-hosted
  fonts with `font-display: swap`. Optimised images through `astro:assets`.
- One canonical production host. The other domains 301-redirect to it, and staging is `noindex` (see
  "Environments and deployment").

## Feature implementation notes

### Split-flap board
- Server-render the final text. A custom element animates each character cell from the static text on
  hydration (`client:visible` or a plain `<script>`).
- Under `prefers-reduced-motion: reduce`, skip the animation and show the final text.
- Screen readers must read the final text once: use `aria-live="off"` and hide the animation cells from
  assistive technology.

### Flight-path timeline
- An SVG path with `stroke-dashoffset` driven by CSS `animation-timeline: view()` / `scroll()`. Browsers
  without support show the full path.

### Edge badge ("served from HEL")
- The Worker reads `request.cf.colo` (an IATA airport code, which fits the theme).
- Measure latency on the client (the time of a `fetch('/api/edge')` round trip). Label it honestly.

### Live flights near HEL
- Data source: **OpenSky Network** REST API (`/states/all` with a bounding box around EFHK). Its free
  tier now needs OAuth2 client credentials, and anonymous access has a very small quota. Check the current
  terms. Store the credentials as Worker secrets.
- Cache the response for about 60 s (KV or the Cache API) so that visitor traffic never multiplies the
  upstream calls. Return only the callsign, altitude, heading and speed.
- Do **not** use FlightRadar24. v2's flight randomizer used it, but its terms forbid this kind of use
  without a commercial plan.

### Terminal (later phase)
- A lazy-loaded island that opens on `~` or ⌘K. Its commands read the same content collections, so
  there is no second copy of the content.

### CV PDF (maybe)
- If built: generate the PDF at build time from the content collections and serve it at `/cv.pdf`.

## Environments and deployment

Two permanent environments, one per branch:

| Branch | Environment | Domains |
|---|---|---|
| `main` | **staging** | `staging.jontzi.com` |
| `prod` | **production** | `jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com` |

- **Flow:** work goes to `main` and is checked on staging. To release, merge `main` into `prod`. Do not
  commit directly to `prod`.
- **Workers setup:** one `wrangler.jsonc` with two environments (top level = production,
  `env.staging` = staging), so each environment is a separate Worker with its own routes, vars, secrets
  and KV namespaces. Pass the environment name to the build as a var (for example `SITE_ENV`).
- **CI/CD:** GitHub Actions. A push to `main` runs QA, builds and runs `wrangler deploy --env staging`.
  A push to `prod` runs QA, builds and runs `wrangler deploy`. The Cloudflare API token and account ID are
  GitHub secrets. (Cloudflare Workers Builds, its Git integration, is an alternative. Pick one, not both.)
- **Canonical domain (SEO):** production serves the content on **one** canonical host. The other
  production domains 301-redirect to it, keeping the path, through Cloudflare redirect rules or the
  Worker. The canonical host is **`https://joonashiltunen.fi`** (confirmed by the owner on 2026-12-22,
  because it holds v2's search ranking). Use it as Astro's `site` for production builds.
  Redirect to it with a 301, keeping the path and query:
  - `www.joonashiltunen.fi`
  - `jontzi.com` and `www.jontzi.com`
  - `joonashiltunen.com` and `www.joonashiltunen.com`
- **DNS:** all three zones (`jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com`) are already on
  Cloudflare. Other subdomains under `jontzi.com` (for example `staging.`) are separate from these
  redirects. Scope the redirect rules to the apex and `www` hosts only.
- **Staging must not be indexed:** send `X-Robots-Tag: noindex, nofollow` on every staging response,
  serve a `robots.txt` that disallows everything, and add no sitemap. Base canonical tags and the sitemap
  on the production canonical URL, never the staging host. If needed, put Cloudflare Access in front of
  staging later.
- **Analytics:** Cloudflare Web Analytics only, which needs no cookies. Use a separate site or token per
  environment, or turn it off on staging. Add no other analytics, tracking or anything that sets cookies,
  so the site needs no cookie banner.

### Migrating from v2

`joonashiltunen.fi` currently points to Vercel (v2).
1. Set up staging (`staging.jontzi.com`) first and verify it.
2. Attach the production domains to the production Worker as custom domains. Their DNS is already on
   Cloudflare. Replace the DNS records that point to Vercel.
3. Keep v2's URLs working: `/resume.pdf` → redirect or replace; `/#about` and similar anchors.
4. Remove the Vercel project after the switch.

### Secrets

Do not commit secrets. Use `wrangler secret put [--env staging]` for OpenSky credentials and `.dev.vars`
locally (git-ignored).
