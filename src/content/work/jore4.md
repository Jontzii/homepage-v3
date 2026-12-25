---
name: JORE4 for HSL
seoTitle: "JORE4: HSL's public transport registry"
published: '2026-12-25'
shareImage: ../../assets/share/jore4.png
summary: >-
  Helping build the new master database of public transport in the Helsinki region, where every stop has a past and a
  future.
role: Full-stack developer at Vincit, mainly frontend, and the team's security champion
period: Spring 2025 to January 2026
team: Three to four developers, a tech lead, two designers and a project lead
stack: [React, TypeScript, Java, Spring Boot, Hasura, PostgreSQL, GitHub Actions]
links:
  - label: Source on GitHub
    url: https://github.com/HSLdevcom/jore4
  - label: Vincit's story about the project
    url: https://www.vincit.com/our-work/hsl
---

## The register behind the timetables

Jore is HSL's master database for public transport in the Helsinki region: lines, routes, stops, terminals and
timetables, past, present and future. Other services, like the HSL app, get their data from it. JORE4 is its
replacement, which Vincit has been building with HSL as open source.

I joined the project in spring 2025, when it had already been running for years. I started on the frontend and
gradually took on other parts too.

## Stops that change over time

I mostly worked on stops and terminals. My features let planners create, move and edit terminals on a map, copy
whole stop areas, and change when a stop is valid.

What makes this interesting is that nothing in the register is only true today. A stop has versions, each valid for
certain dates, and planners prepare future changes in advance. Moving a stop to another stop area therefore means
ending the old version the day before the move, and continuing it in the new place from the right date.

Moving a stop to a new area worked. Moving it back didn't: the system thought the returning stop was the one
already there, and quietly left it out. The fix was to give the moved version an identity of its own.

## Frontend, backend and everything around them

The stop features went through the whole system: a React frontend, and a Java backend based on Entur's open source
stop register, which is used nationally in Norway.

Later I also worked on what surrounds the code, such as setting up monitoring for the services.

## Security champion

For part of my time there I was also the team's security champion. I took part in HSL's meetings for security
champions, and drove the themes from there in our own team.

Some of that work is visible in the project's repositories: I added automatic scanning for vulnerabilities, leaked
secrets and dependency licences, and made containers run without root access.

JORE4 was still in development when I left Vincit in January 2026.
