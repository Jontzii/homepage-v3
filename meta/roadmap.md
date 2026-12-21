# Roadmap

## Phase 0: Planning ✅ (2026-12-22)
- [x] Review v2 and collect current career data (LinkedIn export, 2026-12-22)
- [x] Choose the stack, hosting and theme
- [x] Create `meta/` and `AGENTS.md`

## Phase 1: Foundation
- [ ] Scaffold Astro + TypeScript + Tailwind v4 + the `@astrojs/cloudflare` adapter
- [ ] `wrangler.jsonc` with `production` and `staging` environments
- [ ] Staging Worker on `staging.jontzi.com`, `noindex` header and a disallow-all robots.txt
- [ ] ESLint, Prettier, `astro check`, GitHub Actions CI
- [ ] GitHub Actions deploy: `main` → staging, `prod` → production (Cloudflare token in GitHub secrets)
- [ ] Create the `prod` branch (protected, changes only by merging from `main`)
- [ ] Cloudflare Web Analytics (no cookies)
- [ ] Content collections and schemas, filled from `meta/content.md`
- [ ] Base layout, SEO head component, JSON-LD, sitemap, robots.txt

## Phase 2: Core sections (static, before any animation)
- [ ] Hero / departures board (static text)
- [ ] Experience timeline
- [ ] Projects as boarding passes
- [ ] Education and certifications logbook
- [ ] Contact
- [ ] Design tokens: palette, type and spacing finalised

## Phase 3: Motion and polish
- [ ] Split-flap animation (reduced-motion safe)
- [ ] Scroll-driven flight path
- [ ] Boarding-pass flip or tear interaction
- [ ] OG image generated at build time
- [ ] Lighthouse 100 pass

## Phase 4: Edge features
- [ ] `/api/edge` colo badge
- [ ] `/api/flights` with OpenSky + cache, and its widget

## Phase 5: Launch
- [ ] Production custom domains on the Worker: `jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com`
- [ ] 301 redirects to `joonashiltunen.fi` from `www.joonashiltunen.fi`, `jontzi.com`, `www.jontzi.com`,
  `joonashiltunen.com` and `www.joonashiltunen.com`
- [ ] Switch the DNS records from Vercel to the Worker (the zones are already on Cloudflare)
- [ ] Redirects for v2 URLs (`/resume.pdf`)
- [ ] Retire v2 (archive the repo, remove the Vercel project)

## Later or maybe
- [ ] Hidden terminal
- [ ] CV PDF generator (undecided)
- [ ] Finnish-language version? (not discussed yet)

## Open questions
- Final colour palette and fonts.
- Which side projects to show. v2 had Flight randomizer and Get a Room!. Are there newer ones?
- Contact: links only (GitHub, LinkedIn), or a public email address too? v2 showed links only.
- Profile photo: reuse v2's `profilepic.webp`, use a new one, or none?
### Answered
- 2026-12-22: Flight randomizer appears as an archived project, with a GitHub link only.
- 2026-12-22: The canonical domain is `joonashiltunen.fi`. All three zones are on Cloudflare DNS. The
  `www.` variants redirect too. `flights.jontzi.com` is retired, and its DNS record is deleted.
- Is the "six years of experience" figure in the LinkedIn summary current? The first role started in 2019.
