# Roadmap

## Phase 0: Planning ✅ (2026-12-22)
- [x] Review v2 and collect current career data (LinkedIn export, 2026-12-22)
- [x] Choose the stack, hosting and theme
- [x] Create `meta/` and `AGENTS.md`

## Phase 1: Foundation
- [x] Scaffold Astro + TypeScript + Tailwind v4 + the `@astrojs/cloudflare` adapter
- [x] `cloudflare.config.ts` with `production` and `staging` modes
- [x] Staging Worker on `staging.jontzi.com`, live since 2026-12-25 and protected by Cloudflare Access. The
  `X-Robots-Tag` header is not confirmed there, because Access blocks unauthenticated checks
- [x] ESLint, Prettier, `astro check`, GitHub Actions CI (the workflow has not run yet)
- [x] Workers Builds for staging: branch `main`, build `pnpm build:staging`, deploy `pnpm cf deploy --prebuilt`,
  preview builds off
- [x] Workers Builds for production (`homepage-v3`, confirmed by a release on 2026-12-25): branch `prod`, build `pnpm build`, same deploy command,
  preview builds off
- [x] Create the `prod` branch
- [x] Protect the `prod` branch (done by the owner, 2026-12-25). Release with `scripts/release-prod.sh`
- [x] Cloudflare Web Analytics (no cookies; done by the owner, 2026-12-25)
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
- [x] Lighthouse 100 in every category, mobile and desktop (local production build, 2026-12-25). Also 100 on
  the live site.

## Phase 4: Launch
- [x] Production custom domain in `cloudflare.config.ts`: `joonashiltunen.fi` only
- [x] 301 redirects to `joonashiltunen.fi` from the `www.` host and from `jontzi.com` and `joonashiltunen.com` with
  their `www.` hosts (one redirect rule per zone, with proxied `A 192.0.2.1` placeholder records)
- [x] Switch the DNS records from Vercel to the Worker (2026-12-25). Rollback: remove the
  Worker's domain and add back `A joonashiltunen.fi 216.198.79.1` (DNS only). Never touch the MX records: all
  three domains use Google mail
- [x] Redirect v2's `/resume.pdf` to the home page and `/sitemap.xml` to the new sitemap (`public/_redirects`)
- [x] Favicon: a split-flap "J" tile (sources in `scripts/favicon/`)
- [x] Google Search Console: verify the domain, submit `sitemap-index.xml`, request indexing (done by the owner, 2026-12-25)
- [x] Cloudflare does not block search, LinkedIn or AI crawlers (tested by user agent, 2026-12-25)
- [x] Retire v2: repo archived, Vercel project removed (done by the owner, 2026-12-25)

## Phase 5: Stories (after launch)
Interview the owner, record the facts in `meta/content.md` (or `src/content/` once it exists), draft, and
get the owner's approval. Do not start these before the home page is in production (owner, 2026-12-25).
- [x] Subpage template: `/projects/[slug]`
- [x] Subpage template: `/work/[slug]`
- [x] Vincit: JORE4 for HSL (approved by the owner, 2026-12-25)
- [x] Vincit: Lapland Hotels & Safaris (approved by the owner, 2026-12-25)
- [x] Vincit: the energy-sector client, unnamed (approved by the owner, 2026-12-25. The owner chose three Vincit stories, 2026-12-25. The e-sports bot
  and the payroll software stay as short entries)
- [x] NomiCam (approved by the owner, 2026-12-25)
- [x] Finnair: a longer home page entry instead of a story page (2026-12-25). A story can come later, if more
  becomes public
- [x] Get a Room! (approved by the owner, 2026-12-25)
- [x] Flight randomizer (short story, approved by the owner, 2026-12-25)
- [x] Update the owner's LinkedIn profile from the finished stories (done by the owner, 2026-12-25)

## SEO improvements (2026-12-26)
- [x] Search titles for the stories (approved by the owner, 2026-12-26)
- [x] `Article` data, dates and a share image for each story
- [x] Credentials, `dateModified`, YouTube and Instagram in the home page's JSON-LD, `lastmod` in the sitemap
- [x] Both nicknames, "Jontzi" and "Jontzii", in the JSON-LD, and the call sign "Jontzii" on the Crew ID card (2026-12-31)

## Phase 6: Not decided
The next feature has not been chosen. The candidates are in "Possible ideas for the future" in
[vision.md](vision.md). Live flights were planned here, but went back to `maybe` on 2026-12-25.
The likely next step is a live board on the home page, starting with `/api/flights` tested on staging (see "Idea in
depth" in vision.md):
- [ ] `/api/flights` with a cache, tested on staging
- [ ] The live board on the home page

## Later or maybe
- [ ] Hidden terminal
- [ ] CV PDF generator (undecided)
- [ ] Finnish-language version? (not discussed yet)

## Open questions
None at the moment.

### Answered
- 2026-12-25: The "six years of experience" figure in the LinkedIn summary is settled (owner).
- 2026-12-25: The profile photo stays in the "Crew ID" card in the contact section. The photo is in
  `src/assets/profile.jpg` (the owner's 2026 photo, 1200 px, metadata removed).
- 2026-12-25: Get a Room! was never in public use, and is probably used internally at Vincit. The site labels
  it as an internal tool. The v2 links are dead, but the original student project repo is public and linked. Vincit's later version is not public.
- 2026-12-25: Contact is links only (GitHub, LinkedIn). No public email. LinkedIn is the way to message.
- 2026-12-25: The side projects are Get a Room! and Flight randomizer (archived). There are no newer ones.
- 2026-12-22: Flight randomizer appears as an archived project, with a GitHub link only.
- 2026-12-22: The canonical domain is `joonashiltunen.fi`. All three zones are on Cloudflare DNS. The
  `www.` variants redirect too. `flights.jontzi.com` is retired, and its DNS record is deleted.
