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
- [ ] Hero / departures board (static text)
- [ ] Experience timeline (must look finished without the flight path)
- [ ] Projects as boarding passes
- [ ] Education and certifications logbook
- [ ] Contact
- [ ] Themed 404 page
- [ ] Design tokens: palette, type and spacing finalised

## Phase 3: Motion and polish
- [ ] Split-flap animation (reduced-motion safe)
- [ ] Scroll-driven flight path: prototype on staging, then the owner decides whether to keep it. Not a launch
  blocker.
- [ ] Boarding-pass hover effect (a flip or tear can come after launch)
- [ ] `/api/edge` and the colo badge in the footer
- [ ] OG image generated at build time
- [ ] Lighthouse 100 pass

## Phase 4: Launch
- [ ] Production custom domains in `cloudflare.config.ts`: `jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com`
- [ ] 301 redirects to `joonashiltunen.fi` from `www.joonashiltunen.fi`, `jontzi.com`, `www.jontzi.com`,
  `joonashiltunen.com` and `www.joonashiltunen.com`
- [ ] Switch the DNS records from Vercel to the Worker (the zones are already on Cloudflare)
- [ ] Redirects for v2 URLs (`/resume.pdf`)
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
- Final colour palette and fonts. The current ones are provisional (B612 Mono and Inter).
- Get a Room!: the v2 links were dead on 2026-12-25 (the site does not respond, and the GitHub repo returns
  404). Is it still in use, and is there a working link?
- Profile photo placement: a "crew ID" card in the contact section is proposed. The owner confirms it on
  staging. The photo is in `src/assets/profile.jpg` (the owner's 2026 photo, 1200 px, metadata removed).

### Answered
- 2026-12-25: Contact is links only (GitHub, LinkedIn). No public email. LinkedIn is the way to message.
- 2026-12-25: The side projects are Get a Room! and Flight randomizer (archived). There are no newer ones.
- 2026-12-22: Flight randomizer appears as an archived project, with a GitHub link only.
- 2026-12-22: The canonical domain is `joonashiltunen.fi`. All three zones are on Cloudflare DNS. The
  `www.` variants redirect too. `flights.jontzi.com` is retired, and its DNS record is deleted.
- Is the "six years of experience" figure in the LinkedIn summary current? The first role started in 2019.
