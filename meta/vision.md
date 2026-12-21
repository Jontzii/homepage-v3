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

### Mood and visual language (initial direction, not final)

- Dark background, like a night-time airport or a flight deck. Contrast must meet WCAG AA.
- Accent colours from airport signage and avionics: departure-board amber or yellow on near-black, and a
  cyan or green "glass cockpit" colour for interactive elements. The final palette is still open.
- Type: a monospaced or split-flap-style face for board and data elements, and a clean sans for body
  text. Self-host the fonts.
- Small details: ICAO and IATA codes, flight-level and heading style labels, a runway-marking style for
  section dividers.

## Page structure (draft)

The home page scrolls as one "flight". Each section works on its own with stable anchor links.

1. **Departures (hero).** A split-flap board animates in. The rows are the owner's career "flights", for
   example `FINNAIR · HEL · 2026 · ON TIME / NOW`. The name and title are real `<h1>` and `<p>` text.
2. **Flight path (experience).** A route line draws across the page as you scroll (Tampere → Helsinki).
   Each employer or role is a waypoint with its details.
3. **Boarding passes (projects).** Each side project is a boarding-pass card that flips or tears open to
   show the stack and links.
4. **Logbook (education and certifications).** Styled like a pilot's logbook.
5. **Live from the edge.** Live widgets that the Worker powers (see the feature list).
6. **Request clearance (contact).** GitHub and LinkedIn links.

## Feature ideas

| Idea | Status | Notes |
|---|---|---|
| Split-flap departures board hero | accepted | The signature element. Build it as a progressive enhancement over static text. |
| Scroll-driven flight-path timeline for experience | accepted | CSS scroll-driven animations where supported. Without them it is a static timeline. |
| Boarding-pass project cards | accepted | |
| "Served to you from HEL" edge badge | accepted | Shows the Cloudflare data centre (colo) that served the request. Optional client-measured latency. |
| Live flights near Helsinki (HEL) | accepted | Worker route that fetches OpenSky Network data, cached for about 60 s. See architecture.md. |
| Hidden terminal (`~` or ⌘K) with `whoami`, `ls projects`, `cat experience/...` | accepted (later phase) | An extra, not core. Use the same content collections as the page. |
| CV PDF generated from the content data | maybe | The owner is undecided. If built, generate it at build time so it cannot fall out of date. |
| 3D or WebGL globe | parked | Expensive for performance and maintenance. Reconsider only after the core site is done. |
| Visitor counter or visitor map | rejected | The owner does not want it (2026-12-22). |
| Glowing cursor from v2 | maybe | A nostalgic nod to v2, perhaps restyled as a radar sweep. Low priority. |

## Non-goals

- Blog or CMS for now. Content collections can support a blog later if it is wanted.
- Anything that sets cookies or tracks individual visitors. The only analytics are Cloudflare Web
  Analytics, which needs no cookies, so the site needs no cookie banner.
