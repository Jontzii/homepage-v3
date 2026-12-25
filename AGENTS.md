# AGENTS.md

This is the personal portfolio site of Joonas Hiltunen, served at **joonashiltunen.fi**.
It replaces `homepage-v2` (Next.js on Vercel), whose content is out of date.

## Read this first

All project context lives in [`meta/`](meta/README.md). Before you change anything, read:

1. [`meta/README.md`](meta/README.md): what each file is for, and the rules for updating them.
2. [`meta/vision.md`](meta/vision.md): the concept (aviation theme) and the status of each idea.
3. [`meta/architecture.md`](meta/architecture.md): stack, project structure and implementation details.
4. [`meta/decisions.md`](meta/decisions.md): decisions already made, with reasons. Do not reopen them without the owner.
5. [`meta/roadmap.md`](meta/roadmap.md): what is done, what is next, and the open questions.

Career facts come from [`meta/content.md`](meta/content.md). Do not invent or embellish anything there.

## Working rules

- **Keep `meta/` current.** When you make a decision, finish a task or change the architecture, update the
  relevant `meta/` file in the same change. Future agents rely on it.
- **No airline branding.** The owner works at Finnair, but the site is a personal site with a generic
  aviation theme. Do not use any airline's logo, colours, fonts, livery or brand language. Mentioning the
  employer by name in the experience section is fine.
- **Public information only.** Describe the owner's work only as their public LinkedIn profile does, or as
  the owner has approved in `meta/content.md`. Do not add internal details about any employer's systems, team
  structure or unreleased features.
- **SEO and accessibility come first.** Every piece of content must exist as real HTML in the static build.
  Animations add to the content and never replace it. Respect `prefers-reduced-motion`.
- **Branches deploy:** `main` deploys to staging (`staging.jontzi.com`), and `prod` deploys to production
  (`jontzi.com`, `joonashiltunen.fi`, `joonashiltunen.com`). Never push to `prod` directly.
- **No cookies.** The only analytics are Cloudflare Web Analytics. Add nothing that sets cookies.
- **Commit only when the owner asks.**
