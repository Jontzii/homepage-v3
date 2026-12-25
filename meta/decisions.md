# Decision log

Newest entries go at the bottom. Format: date, decision, reason, alternatives considered.

## 2026-12-22: Build a new site (v3) instead of updating v2
- **Reason:** v2's content is out of date (it still shows Vincit as the current employer and has no
  Finnair entry). Its design is dated, and its hosting is moving off Vercel.
- **Carry over from v2:** the domain `joonashiltunen.fi`, the side projects, the GitHub and LinkedIn links,
  and the idea of keeping all content in one typed data source.

## 2026-12-22: Host on Cloudflare Workers
- **Reason:** the owner's choice. Edge features (colo badge, cached live flight data) suit Workers well.

## 2026-12-22: Use Astro
- **Reason:** static-first output for the best SEO and performance, islands for the interactive parts,
  and a first-class Cloudflare adapter.
- **Alternatives:** Next.js through OpenNext on Workers (familiar from v2, but heavier, with a fragile
  adapter layer); a Vite + React SPA (weak SEO).

## 2026-12-22: Aviation visual theme
- **Reason:** it is personal. The owner works in airline payments, has aviation as a hobby, and has a
  flight-randomizer side project.
- **Constraint:** generic aviation imagery only, with no airline branding.
- **Alternatives considered:** a terminal UI (kept as a hidden extra), a bento grid, a 3D globe (parked).

## 2026-12-22: No visitor counter
- **Reason:** the owner does not want it.

## 2026-12-22: CV PDF generator undecided
- **Reason:** the owner is unsure. It stays `maybe` in vision.md.

## 2026-12-22: Permanent staging and production environments
- `main` deploys to `staging.jontzi.com`. The `prod` branch deploys to `jontzi.com`,
  `joonashiltunen.fi` and `joonashiltunen.com`.
- Staging stays after launch and is the place to check every change before release.
- **Reason:** the owner's choice. It gives a safe preview before anything reaches production.
- **Consequence:** staging must be `noindex`, and production needs one canonical host with 301 redirects
  from the other domains, so search engines see no duplicate content.

## 2026-12-22: Canonical domain is joonashiltunen.fi
- `jontzi.com`, `joonashiltunen.com` and every `www.` variant 301-redirect to `https://joonashiltunen.fi`,
  keeping the path.
- **Reason:** it holds v2's existing search ranking, so it is the strongest choice for SEO.

## 2026-12-22: Cloudflare Web Analytics only, no cookies
- **Reason:** the owner's choice. It is privacy-friendly, needs no cookie banner, and it is already on the
  hosting platform.
- **Rule:** add nothing to the site that sets cookies.

## 2026-12-25: The Finnair entry may go beyond LinkedIn
- The home page describes the owner's own payment and wallet work in more detail than LinkedIn does. The owner
  approved this, and will update LinkedIn from the site's texts.
- Still only what customers can already see or use: no internal systems, team structure or unreleased features.

## 2026-12-25: Home page overview plus subpages, not a single page
- The home page gives a brief version of everything. The details move to `/work/[slug]`,
  `/projects/[slug]` and `/live`. See "Site structure" in vision.md.
- **Reason:** the owner has enough material for stories about most positions and projects. The home page
  stays quick to read, and each story can go deep and rank in search for its own topic.
- **Alternatives:** a single page (too long, or too shallow); splitting every section into its own page
  (education and contact are too thin, and visitors would need to click for the basics).

## 2026-12-25: Write the stories through interviews with the owner
- An agent asks questions and challenges the answers, then drafts the story from them. The owner approves
  the text before it is published.
- **Reason:** the owner's choice. It gets the real details out without anyone inventing them.

## 2026-12-25: Launch the home page before writing the stories
- The home page goes to production first. The story subpages and their templates come after launch.
- **Reason:** the owner's choice. It replaces the outdated v2 sooner.

## 2026-12-25: Live flights after launch, and the flight path is an experiment
- **Update, later on 2026-12-25:** live flights are only a possible idea now. See vision.md.
- `/api/flights` and `/live` come after launch. The colo badge stays in the launch scope, in the footer.
- The experience section ships as a static timeline. The flight-path animation is added on top only if the
  prototype convinces the owner.
- **Reason:** live flights add an external API, credentials and caching. The flight path may not work out
  visually, so the launch must not depend on it.

## 2026-12-25: Cloudflare's `cf` CLI and `cloudflare.config.ts` instead of wrangler
- **Reason:** `@astrojs/cloudflare` v15 dropped wrangler configuration. This replaces the planned
  `wrangler.jsonc`.
- **Alternative:** staying on adapter v14 with wrangler, which would mean migrating later.

## 2026-12-25: Cloudflare deploys, not GitHub Actions
- Deployments run through the setup in the Cloudflare dashboard (its Git integration). GitHub Actions only
  runs checks. Agents do not deploy.
- **Reason:** the owner's choice. It was already set up, and two deploy paths would conflict.

## 2026-12-25: Charcoal background with airport-sign yellow
- **Reason:** the owner likes the yellow and chose charcoal from a side-by-side comparison.
- **Alternatives:** blue-tinted near-black (the owner did not like it), deep green, slate. Navy was left out
  because it is too close to the employer's brand colours.

## 2026-12-25: Static OG image instead of generating it at build time
- **Reason:** it changes only when the job changes, so a build-time generator would add dependencies for little.

## 2026-12-25: MIT for the code, copyright for the personal content
- The photo, the personal texts, the share image and the favicons are not under the MIT licence. The notice is in
  `README.md`.
- **Reason:** the owner's choice. The repo is public, and MIT alone would let anyone reuse them.
