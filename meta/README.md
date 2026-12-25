# meta/

This folder holds the project memory for homepage-v3: the ideas, decisions, design and implementation
details, from the beginning onwards. Humans and AI agents both use it to understand the full context
without the original conversations.

| File | Contains | Update it when |
|---|---|---|
| [vision.md](vision.md) | Concept, design direction, feature ideas and their status | An idea is added, accepted, rejected or parked |
| [architecture.md](architecture.md) | Stack, project layout, rendering model, Worker routes, SEO setup, deployment | The structure or the technology changes |
| [decisions.md](decisions.md) | Decision log (newest at the bottom), each with its reason | Something is decided |
| [roadmap.md](roadmap.md) | Phases, task checklist, open questions | A task starts or finishes, or a question is answered |
| [content.md](content.md) | Facts about the owner's career, education and projects | The owner gives new or corrected information |

## Rules

- Write facts, not chat history. Record the conclusion and why, not the back-and-forth.
- Give each idea a status: `accepted`, `maybe`, `parked` or `rejected`. A rejected idea stays in the list
  with its reason, so nobody proposes it again.
- Write dates as absolute dates (YYYY-MM-DD).
- When the code and `meta/` disagree, fix whichever one is wrong in the same change.
- Look up version numbers and API details in the current documentation when you implement. Anything this
  folder says about third-party APIs may be out of date.

## History

- 2026-12-22: Folder created. The project is in the planning phase and has no code yet.
- 2026-12-25: Site built and launched on `joonashiltunen.fi`, replacing v2.
