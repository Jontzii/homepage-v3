# joonashiltunen.fi

The source of my personal site, [joonashiltunen.fi](https://joonashiltunen.fi). It is a portfolio with an
aviation theme: a split-flap departures board, a flight path through my work history, and boarding passes for
projects.

![The departures board from the site](public/og.png)

## How it is built

- [Astro](https://astro.build) and TypeScript. Pages are static HTML, with very little JavaScript in the browser.
- [Tailwind CSS](https://tailwindcss.com) v4 for styling.
- [Cloudflare Workers](https://workers.cloudflare.com) for hosting, with one small Worker route for the
  "Served to you from" badge in the footer.
- No cookies. Animations are switched off for visitors who prefer reduced motion.

## Run it locally

You need Node.js 24 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm check` | Checks types, linting and formatting |
| `pnpm format` | Formats the code |
| `pnpm build` | Builds for production |
| `pnpm build:staging` | Builds for staging, which search engines are told not to index |
| `pnpm preview` | Serves the latest build in the Workers runtime |

## Where things are

| Path | Contents |
|---|---|
| `src/content/` | The text about jobs, projects, education and certifications, as YAML |
| `src/components/` | The board, timeline, boarding passes and other parts of the page |
| `src/styles/global.css` | Colours, fonts and the split-flap styles |
| `cloudflare.config.ts` | The staging and production Workers |
| `scripts/` | Sources of the share image and the favicons |
| `meta/` | Plans, decisions and architecture notes |

## Deployment

Cloudflare builds and deploys each branch: `main` goes to staging and `prod` goes to production. To release,
run `./scripts/release-prod.sh`, which fast-forwards `prod` to `main`. GitHub Actions runs the checks and a test
build, and tags each production release with notes, but does not deploy.

## Licence and copyright

The code is under the [MIT licence](LICENSE).

The personal content is **not** under the MIT licence. It is copyright © 2026 Joonas Hiltunen, all rights
reserved, and may not be reused without permission. This covers:

- the photo of me (`src/assets/profile.jpg`)
- the texts about me and my work, on the site, in `src/content/` and in `meta/`
- the share image and the favicons (`public/` and `scripts/`)
