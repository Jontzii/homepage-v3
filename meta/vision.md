# Vision

## Goal

A personal portfolio that is accurate and current, looks distinctive (the old site was "pretty cool for its
time"), ranks well in search for the owner's name, and is fun to build. It is hosted on Cloudflare Workers.

## Concept: aviation theme

The owner is a software engineer on the payments team of an airline, has aviation as a hobby, and has built a
flight-randomizer side project. The site uses **generic aviation and airport imagery** as its visual
language: departure boards, flight paths, boarding passes, ATC and flight-deck terms.

**Do not use real airline branding** (see AGENTS.md). Think "airport wayfinding and avionics", not "an
airline's website".

### Mood and visual language

- Neutral charcoal background with airport-sign yellow, and cyan for links and buttons (chosen 2026-12-25).
  Contrast must meet WCAG AA. The tokens are in `src/styles/global.css`.
- Type: B612 Mono for the board and names, and Inter for body text. Both are self-hosted.
- Small details: ICAO and IATA codes, flight-level and heading style labels, a runway-marking style for
  section dividers.

## Site structure

The home page is a short, complete overview. The details live on subpages (decided 2026-12-25).

| Route | Contents |
|---|---|
| `/` | The overview: every role and project in brief, with links to the subpages |
| `/work/[slug]` | Stories about positions and client projects at Finnair, Vincit and NomiCam |
| `/projects/[slug]` | Side project stories, starting with Get a Room! |
| `/live` | Live flights near HEL and the edge badge (only a possible idea since 2026-12-25) |
| `/404` | Themed error page, for example "Diverted" |

- **Home page entries stay brief:** employer or project, role, dates, one or two sentences and a link.
  A visitor who reads only the home page must still get the whole career picture.
- **A subpage needs a real story:** the problem, the owner's role, the key choices and the outcome. Until a
  story is written, the entry stays on the home page without a link. Do not publish thin pages.
- **The departures board is also navigation:** a row links to its subpage when that page exists.

### Home page sections (draft)

The home page scrolls as one "flight". Each section works on its own with stable anchor links.

1. **Departures (hero).** A split-flap board animates in. The rows are the owner's career "flights", for
   example `FINNAIR · HEL · 2026 · ON TIME / NOW`. The name and title are real `<h1>` and `<p>` text.
2. **Flight path (experience).** A route line draws across the page as you scroll (Tampere → Helsinki).
   Each employer or role is a waypoint with a short summary and a link to its story.
3. **Boarding passes (projects).** Each side project is a boarding-pass card that flips or tears open to
   show the stack and links, including the project's own page if it has one.
4. **Logbook (education and certifications).** Styled like a pilot's logbook.
5. **Live from the edge (only if `/live` is built).** A small teaser that links to `/live`, where the full widgets are.
6. **Request clearance (contact).** GitHub and LinkedIn links.

## Feature ideas

| Idea | Status | Notes |
|---|---|---|
| Split-flap departures board hero | accepted | The signature element. Build it as a progressive enhancement over static text. |
| Scroll-driven flight-path timeline for experience | accepted | Built and kept (2026-12-25). A plane and line over a static timeline. |
| Boarding-pass project cards | accepted | |
| "Served to you from HEL" edge badge | accepted | In the footer at launch. Shows the Cloudflare data centre (colo) that served the request. Optional client-measured latency. |
| Live flights near Helsinki (HEL) | maybe | Was accepted for after launch. On 2026-12-25 the owner found it a bit of a random gimmick. If flight data is used at all, the flight picker below may be a better use. Worker route that fetches OpenSky Network data, cached for about 60 s. See architecture.md. |
| Page transitions between home page entries and subpages | maybe | For example, a board row or boarding pass expands into its page. Progressive enhancement, and off under reduced motion. |
| Hidden terminal (`~` or ⌘K) with `whoami`, `ls projects`, `cat experience/...` | accepted (later phase) | An extra, not core. Use the same content collections as the page. |
| CV PDF generated from the content data | maybe | The owner is undecided. If built, generate it at build time so it cannot fall out of date. |
| 3D or WebGL globe | parked | Expensive for performance and maintenance. Reconsider only after the core site is done. |
| Visitor counter or visitor map | rejected | The owner does not want it (2026-12-22). |
| Glowing cursor from v2 | maybe | A nostalgic nod to v2, perhaps restyled as a radar sweep. Low priority. |

### Possible ideas for the future

Collected on 2026-12-25, after launch. All are `maybe`: none is approved or scheduled. The first two are the
agent's strongest suggestions. Check third-party terms and costs before starting any of them.

| Idea | What it is | Watch out for |
|---|---|---|
| Journey of a payment | An interactive page: tap "Pay" and follow a generic wallet payment through tokenisation, authorisation, capture and settlement, drawn as a flight. The visitor can trigger a decline, a timeout or a refund. Shows the owner's field, which the short Finnair entry cannot. | Public sources only (for example the Apple Pay and Google Pay docs). Nothing about any employer's systems. The text must work without the animation. |
| Wallet pass as a business card | "Add to Apple Wallet / Google Wallet": a boarding-pass style card with the owner's name, title and site link. Combines the theme with wallets, which the owner works with. | Apple passes need a paid developer account and a signing certificate that expires. Google Wallet needs an issuer account. Generic design, no airline branding. |
| How this site was built | A project story: the split-flap board, the iOS flight path lag, no cookies, the move from Vercel to Workers. Much of the material is already in `meta/`. | Needs the owner's voice, through the usual interview. |
| Open source work | A short list of selected public pull requests from JORE4, linked from its story. Real evidence, since most of the owner's work is not public. | Choose by hand and explain each one. A raw list or a count says little. |
| Flight picker for the simulator | Flight randomizer back in service: suggests a flight from an airport to fly in a simulator. Gives the retired project a second chapter. | OpenSky's live positions have no destinations. Check its flight history data and terms, or use a small curated route list. Not Flightradar24. |
| Decline code decoder | A small tool that explains common card decline codes in plain language, styled like a decoded weather report. Could be part of the payment page. | Codes differ between networks and providers, so cite public sources. |
| Payments and aviation glossary | Short explanations of terms such as authorisation, capture, chargeback, PNR and codeshare. Fits the two areas the owner wants to learn. | Avoid thin content. Better as one good page than many small ones. |
| Release log | A page that lists the site's production releases from GitHub, styled like a flight log. Cheap, because the releases already exist. | Mostly interesting to developers. Could be a section of "How this site was built". |
| Simulator logbook | Flights the owner has flown in the simulator, with routes and short notes. | Only worth it if the owner keeps it up to date. |
| Day theme | A light version of the design, following the visitor's system setting. | Every colour pair must still meet WCAG AA. |
| Helsinki airport weather | The current METAR for EFHK with a plain-language translation. | As much of a gimmick as the live flights, but smaller. |

### Idea in depth: live board, "Overhead now, HEL"

Discussed on 2026-12-25. The owner likes this one, and it is the likely next feature. Not started, and the details
are the agent's proposal.

- **What:** a second departures-style board, not a radar map. Columns: callsign, altitude, speed and status
  (climbing, descending). About six aircraft. No map library.
- **Where:** on the home page between Education and Contact. No `/live` page to begin with.
- **Behaviour:** refreshes once a minute, only while visible. The section stays hidden when there is no data, so
  quiet nights and failures never show an empty board.
- **Limit:** the position feeds have no destinations.
- **First step:** build `/api/flights` alone and test it on staging. It is not known whether the data sources accept
  requests from Cloudflare's servers. Build the board only when the data works. Sources are in
  [architecture.md](architecture.md).

### Idea in depth: "What happens when you tap Pay?"

The "Journey of a payment" idea, discussed on 2026-12-25. The owner is not convinced yet, so it stays a possible idea.

- **What:** a page (for example `/payments`) with a fake "Pay" button that shows step by step what happens before
  "Payment complete". No real payment, no card details, nothing sent anywhere.
- **Steps:** the wallet gives the shop a token and a one-time cryptogram; the bank is asked and reserves the money
  (authorisation); the shop claims it (capture); the money arrives later (settlement).
- **Scenarios:** approved, declined, timeout, refund. Timeout is the most interesting: the shop does not know whether
  the bank said yes, so a blind retry could charge twice. This leads to idempotency and reversals.
- **Build:** a readable static article first, starting with approved and timeout. Add the simulator (typed scenario
  data and a small custom element, no React) only if the text works alone.
- **Before starting:** the owner checks whether the employer has rules on publishing about payments. Every step needs
  a public source and the owner's review.
- **Open:** the audience (the agent suggests non-experts, with expandable technical detail), and whether to use the
  flight metaphor or only the visual style.

## Non-goals

- Blog or CMS for now. Content collections can support a blog later if it is wanted.
- Anything that sets cookies or tracks individual visitors. The only analytics are Cloudflare Web
  Analytics, which needs no cookies, so the site needs no cookie banner.
