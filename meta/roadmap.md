# Roadmap

## Phase 0: Planning ✅ (2026-12-22)
- [x] Review v2 and collect current career data (LinkedIn export, 2026-12-22)
- [x] Choose the stack, hosting and theme
- [x] Create `meta/` and `AGENTS.md`

## Phase 1: Foundation
- [x] Scaffold Astro + TypeScript + Tailwind v4 + the `@astrojs/cloudflare` adapter
- [x] `cloudflare.config.ts` with `production` and `staging` modes
- [ ] Staging Worker on `staging.jontzi.com` (configured with a `noindex` header and a disallow-all
  robots.txt, not deployed yet). After the first deploy, confirm that the `X-Robots-Tag` header is sent: it
  could not be verified locally.
- [x] ESLint, Prettier, `astro check`, GitHub Actions CI (the workflow has not run yet)
- [ ] Set the build and deploy commands in the Cloudflare dashboard, before the first push. The Worker names
  match (`homepage-v3-staging` and `homepage-v3`, confirmed by the owner on 2026-12-25). Domains are not
  configured there yet.
- [ ] Create the `prod` branch (protected, changes only by merging from `main`)
- [ ] Cloudflare Web Analytics (no cookies)
- [x] Content collections and schemas, filled from `meta/content.md`
- [x] Base layout, SEO head component, JSON-LD, sitemap, robots.txt

## Phase 2: Core sections (static, before any animation)
- [x] Hero / departures board (static text)
- [x] Experience timeline (must look finished without the flight path)
- [x] Projects as boarding passes
- [x] Education and certifications logbook
- [x] Contact
- [x] Themed 404 page
- [x] Design tokens: palette, type and spacing

## Phase 3: Motion and polish
- [x] Split-flap animation (reduced-motion safe)
- [x] Scroll-driven flight path (the owner kept it, 2026-12-25)
- [x] Boarding-pass hover effect (a flip or tear can come after launch)
- [x] `/api/edge` and the colo badge in the footer
- [x] OG image (a static file, rendered from `scripts/og-image.html`)
- [x] Lighthouse 100 in every category, mobile and desktop (local production build, 2026-12-25). Repeat it on the
  live site.

## Phase 4: Launch
- [ ] Production custom domains in `cloudflare.config.ts`: `jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com`
- [ ] 301 redirects to `joonashiltunen.fi` from `www.joonashiltunen.fi`, `jontzi.com`, `www.jontzi.com`,
  `joonashiltunen.com` and `www.joonashiltunen.com`
- [ ] Switch the DNS records from Vercel to the Worker (the zones are already on Cloudflare)
- [x] Redirect v2's `/resume.pdf` to the home page and `/sitemap.xml` to the new sitemap (`public/_redirects`)
- [x] Favicon: a split-flap "J" tile (sources in `scripts/favicon/`)
- [ ] `www.joonashiltunen.fi` did not respond on 2026-12-25. It needs a DNS record and a redirect
- [ ] Google Search Console: verify the domain, submit `sitemap-index.xml`, request indexing (owner)
- [ ] Check that Cloudflare's bot settings do not block wanted crawlers (owner)
- [ ] Retire v2 (archive the repo, remove the Vercel project)

## Phase 5: Stories (after launch)
Interview the owner, record the facts in `meta/content.md` (or `src/content/` once it exists), draft, and
get the owner's approval. Do not start these before the home page is in production (owner, 2026-12-25).
- [ ] Subpage templates: `/work/[slug]` and `/projects/[slug]`
- [ ] Vincit: JORE4 for HSL
- [ ] Vincit: Lapland Hotels & Safaris
- [ ] Vincit: other client projects (choose which ones have enough of a story)
- [ ] NomiCam
- [ ] Finnair (public information only)
- [ ] Get a Room!

## Phase 6: Live flights (after launch)
- [ ] `/api/flights` with OpenSky + cache, and its widget
- [ ] `/live` page, with a teaser on the home page

## Later or maybe
- [ ] Hidden terminal
- [ ] CV PDF generator (undecided)
- [ ] Finnish-language version? (not discussed yet)

## Open questions
- Profile photo placement: a "crew ID" card in the contact section is proposed. It is built, and the
  owner confirms it on review. The photo is in `src/assets/profile.jpg` (the owner's 2026 photo, 1200 px, metadata removed).

### Answered
- 2026-12-25: Get a Room! was never in public use, and is probably used internally at Vincit. The site labels
  it as an internal tool, with no links (the v2 links are dead).
- 2026-12-25: Contact is links only (GitHub, LinkedIn). No public email. LinkedIn is the way to message.
- 2026-12-25: The side projects are Get a Room! and Flight randomizer (archived). There are no newer ones.
- 2026-12-22: Flight randomizer appears as an archived project, with a GitHub link only.
- 2026-12-22: The canonical domain is `joonashiltunen.fi`. All three zones are on Cloudflare DNS. The
  `www.` variants redirect too. `flights.jontzi.com` is retired, and its DNS record is deleted.
- Is the "six years of experience" figure in the LinkedIn summary current? The first role started in 2019.
