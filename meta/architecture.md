# Architecture

Status: **foundation built** (2026-12-25). The static home page is built. The only client JavaScript is the board animation
and the edge badge. It is live on
staging and, since 2026-12-25, in production. Parts that do not exist yet are marked as planned.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro** (latest stable) | Content-focused. Ships no JS by default. Static output is ideal for SEO. Islands for interactive parts. |
| Language | TypeScript 6 (strict) | Not 7: `@astrojs/check` and typescript-eslint did not support it on 2026-12-25. |
| Package manager | pnpm, pinned in `package.json` | `.npmrc` pins the public npm registry, so a global config cannot redirect it. |
| Styling | Tailwind CSS v4 | The owner used it in v2. CSS-first config in `@theme`. |
| Interactive islands | Plain TS or web components by default. React only when a component really needs it. | Keep the JS small. The split-flap board can be a small custom element. |
| Content | Astro content collections (`src/content/`) with Zod schemas | One typed source for the page, the terminal and an optional CV. |
| Hosting | **Cloudflare Workers** with static assets, through the `@astrojs/cloudflare` adapter | The owner's choice. Static pages are served as assets. A few routes run on demand. |
| Edge storage | Workers KV (or the Cache API) for caching flight data | Only if the live-flights feature is built. |
| Tooling | ESLint, Prettier (with the Tailwind plugin), `astro check`, Cloudflare's `cf` CLI | Same QA gates as v2. |
| CI/CD | GitHub Actions for checks: lint, format, types, build. Cloudflare Workers Builds deploys: `main` → staging, `prod` → production. | See "Environments and deployment". |
| Analytics | Cloudflare Web Analytics (no cookies) | The owner's choice. No other tracking. |

## Rendering model

- **Every page is prerendered** (static HTML at build time). This is the main SEO guarantee.
- **On-demand routes** (`export const prerender = false`) exist only for live data:
  - `GET /api/edge`: returns `{ colo }` from the request's `cf` object, and nothing about the visitor. Built.
  - `GET /api/flights`: returns the aircraft near HEL, in a trimmed form. Planned.
- The page loads live widgets on the client after load, or as Astro server islands. A widget that fails
  shows a quiet fallback and never breaks the page.

With adapter v15, read the `cf` object from `Astro.request.cf` and bindings from
`import { env } from 'cloudflare:workers'`. `Astro.locals.runtime` no longer exists.

## Project layout

```
homepage-v3/
├── AGENTS.md / CLAUDE.md     # entry point for agents
├── meta/                     # project memory (this folder)
├── astro.config.mjs          # site URL, adapter, sitemap, fonts
├── cloudflare.config.ts      # Worker name, domains and assets per environment
├── .github/workflows/        # ci.yml: QA and build, no deploy. tag-release.yml: tags and releases
├── public/                   # favicon, _headers, _redirects, og.png
├── scripts/                  # release script, sources of og.png and the favicons
└── src/
    ├── assets/               # images processed at build time
    ├── content/              # YAML: experience, education, certifications. Markdown: projects/, work/
    ├── content.config.ts     # Zod schemas
    ├── components/
    │   ├── seo/Head.astro    # title, meta, canonical, Open Graph, JSON-LD
    │   ├── board/            # departures board and its split-flap animation
    │   ├── flightpath/       # experience timeline and flight path
    │   ├── boardingpass/     # project cards
    │   ├── edge/             # "Served to you from HEL" badge
    │   ├── logbook/          # education and certifications
    │   └── contact/          # crew ID card with the photo
    ├── layouts/Base.astro
    ├── lib/site.ts           # identity, links, environment flag
    ├── pages/
    │   ├── index.astro
    │   ├── 404.astro
    │   ├── robots.txt.ts     # differs per environment
    │   ├── api/edge.ts       # on-demand Worker route
    │   ├── projects/[slug].astro # a project's story
    │   ├── work/[slug].astro     # a job's story
    │   ├── live.astro            # only a possible idea, see vision.md
    └── styles/global.css     # Tailwind v4 @theme tokens and the `flaps` utility
```

### Subpages

- `/work/[slug]` and `/projects/[slug]` are prerendered from the `work` and `projects` collections. The
  short summary lives in the frontmatter (used on the home page) and the story in the Markdown body.
- `experience` holds the employers, roles and dates. A `work` entry refers to its employer there, so one
  employer can have several stories (Vincit has several client projects).
- Generate a page, and link to it, only when the entry has a finished story (a non-empty Markdown body).
- Built: `src/content/projects/*.md` and `src/pages/projects/[slug].astro`, `src/content/work/*.md` and
  `src/pages/work/[slug].astro`. Both use `src/layouts/Story.astro`. A `work` file named after a job's id in
  `experience.yaml` gets a link in the timeline. A client project links to its story with
  `story: <file name>` in `experience.yaml`.

## SEO plan

- Static HTML for all content, semantic landmarks, one `<h1>`, and logical heading order.
- `<title>`, meta description and canonical URL on every page. `lang="en"`.
- JSON-LD on the home page: `WebSite`, `ProfilePage` and `Person` (with photo, both nicknames, employer, degrees
  and certificate, topics and `sameAs` links). On stories: `Article` and `BreadcrumbList`.
- Stories need `seoTitle`, `published` and `shareImage` in their frontmatter. `seoTitle` is for search results and
  shared links, and the heading stays `name`. Set `updated` when a story's content changes.
- Content dates are set by hand, never at build time: `homeUpdated` in `src/lib/dates.ts` for the home page, and
  the frontmatter for stories. They feed the JSON-LD and the sitemap's `lastmod`.
- The footer's copyright years are the exception: the end year is the build year, so it moves on with the first
  deployment of a new year.
- `@astrojs/sitemap` and `robots.txt`.
- Open Graph and Twitter cards. The share images are static files: `public/og.png` for the home page and
  `src/assets/share/<story>.png` for each story. The source of all of them is `scripts/og-image.html`, which says
  how to render them. Update them when the job, the board or a story's name changes.
- Performance budget: Lighthouse 100 on every category. LCP comes from text, not an animation. Self-hosted
  fonts with `font-display: swap`. Optimised images through `astro:assets`.
- One canonical production host. The other domains 301-redirect to it, and staging is `noindex` (see
  "Environments and deployment").

## Feature implementation notes

### Split-flap board
- Built: the cells are a CSS background (the `flaps` utility) behind ordinary monospaced text, so the HTML
  holds plain words. Set `--cells` to the column width in characters.
- `split-flap.ts` plays the animation once, when the board scrolls into view (about 2 s). It adds a temporary
  `aria-hidden` layer over the real text and removes it at the end, so screen readers only meet the final text.
- Under `prefers-reduced-motion: reduce`, it does nothing and the final text shows at once.
- To test it in headless Chrome, use real time. `--virtual-time-budget` never finishes the animation.

### Flight-path timeline
- Built: a line and a plane marker over the static timeline, driven only by CSS. The plane and the
  end of the line are `position: sticky`, 180px from the top of the screen, while the route scrolls past, and the links to a job land with its waypoint under the plane. If the
  header or heading sizes change, check that they still line up.
- Don't move the plane with a scroll-driven animation: it lagged on iOS, where those update at 60 Hz at most.
- Waypoints are hollow and grey until the plane passes, then solid yellow (a `view()` animation). The change happens under the plane.
- Browsers without scroll-driven animations, and visitors with reduced motion, get the plain timeline.

### Edge badge ("served from HEL")
- The Worker reads `request.cf.colo` (an IATA airport code, which fits the theme).
- Measure latency on the client (the time of a `fetch('/api/edge')` round trip). Label it honestly.

### Live flights near HEL (only a possible idea, see vision.md)
- **Data source, first choice: adsb.lol.** `/v2/point/{lat}/{lon}/{radius}` returns aircraft in a circle. The data is
  under ODbL, so credit it on the page. It seems to need no key. Rate limits are dynamic, with no promised number.
- **Backup: OpenSky Network.** `/states/all` with a bounding box around EFHK. Needs OAuth2 client credentials (Worker
  secrets) and allows 4,000 credits a day. For research and non-commercial use only.
- Both were looked up through web search on 2026-12-25. Read the current terms before building. Neither has been
  tested from a Worker.
- Cache the response for about 60 s so that visitor traffic never multiplies the upstream calls. The Cache API is
  separate in each data centre, so use KV if the calls add up. Return only the callsign, altitude, speed and
  climb or descent.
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

- **Flow:** work goes to `main` and is checked on staging. To release, the owner runs
  `./scripts/release-prod.sh`, which fast-forwards `origin/prod` to `origin/main` after a confirmation (`-y` skips it). Do not use
  pull requests for releases (GitHub cannot fast-forward them), and do not commit directly to `prod`.
- **Workers setup:** `cloudflare.config.ts` returns a separate Worker per mode: `homepage-v3-staging` for
  `--mode staging` and `homepage-v3` otherwise. The environment is fixed at **build** time, so build once per
  environment. In code, use `isStaging` from `src/lib/site.ts`.
- Only `joonashiltunen.fi` is attached to the production Worker. The other domains are redirect rules in their
  own Cloudflare zones.
- **Deployment:** Cloudflare's Git integration (Workers Builds), which the owner set up in the Cloudflare
  dashboard. Agents do not deploy, and GitHub Actions has no deploy step or Cloudflare secrets.
- **Releases:** every push to `prod` gets a tag (`YYYY-MM-DD.N`, UTC) and a GitHub release that lists the commits
  since the previous one (`tag-release.yml`). It does not wait for the Cloudflare deployment to succeed.
- **CI:** GitHub Actions runs QA, a build and a deploy dry run on pull requests and on pushes to `main` and
  `prod`.
- **Security scanning:** CodeQL (GitHub's default setup, so there is no workflow file; it covers TypeScript,
  JavaScript and the Actions workflows, but not `.astro` files), Dependabot alerts and security updates, and secret
  scanning with push protection. All are set in the repo's GitHub settings.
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
- **Staging must not be indexed:** send `X-Robots-Tag: noindex, nofollow` on every staging response
  (`public/_headers` does it for static files, but Worker routes must set it themselves),
  serve a `robots.txt` that disallows everything, and add no sitemap. Base canonical tags and the sitemap
  on the production canonical URL, never the staging host. If needed, put Cloudflare Access in front of
  staging later.
- **Analytics:** Cloudflare Web Analytics only, which needs no cookies. Use a separate site or token per
  environment, or turn it off on staging. Add no other analytics, tracking or anything that sets cookies,
  so the site needs no cookie banner.

### Migrating from v2

Done on 2026-12-25, except for step 4. The steps were:
1. Set up staging (`staging.jontzi.com`) first and verify it.
2. Attach the production domains to the production Worker as custom domains. Their DNS is already on
   Cloudflare. Replace the DNS records that point to Vercel.
3. Keep v2's URLs working: `/resume.pdf` redirects to the home page (`public/_redirects`); `/#about` and similar anchors.
4. Remove the Vercel project after the switch.

### Secrets

Do not commit secrets. Upload OpenSky credentials with `cf deploy --secrets-file <file>` and use `.dev.vars`
locally (git-ignored).
