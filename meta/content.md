# Content: source facts

Source: the owner's LinkedIn profile export (PDF), read on 2026-12-22, plus v2's `workDescription.ts` for
the side projects. This file is the source of truth until the data moves into `src/content/`. After that,
keep this file as a short pointer, or remove the duplicated facts.

**Status (2026-12-25):** the text shown on the site now lives in `src/content/*.yaml`. This file keeps the
longer source facts, for the stories. When a fact changes, update both.

Do not add claims that are not here. Ask the owner instead.

## Identity
- **Name:** Joonas Hiltunen (also known online as "Jontzi")
- **Headline:** Software Engineer at Finnair
- **Location:** Helsinki, Uusimaa, Finland
- **Languages:** Finnish, English
- **Links:** https://joonashiltunen.fi · https://github.com/Jontzii · https://www.linkedin.com/in/joohiltunen/
- **Top skills (LinkedIn):** Airline payments, Aviation, Payment Systems

## Summary (LinkedIn wording, can be rewritten for the site)
A versatile full-stack developer who excels in C# and JavaScript/TypeScript projects, building complex
but reliable applications and adapting quickly to new technologies. Recently gained experience with
payments in the complex context of the aviation industry. Wants to go deeper into cloud technologies
(Azure, AWS) and e-commerce solutions.

**Direction (from the owner, 2026-12-22):** besides cloud and e-commerce, the owner wants to keep growing
in two areas that the current role has opened up:
- **Payments:** how payment systems work end to end, from checkout and payment methods to the processes
  that run behind them.
- **The aviation industry:** how airlines and the wider industry work, beyond the software itself.

Suggested site wording: *"Lately I've been learning the world of payments in the aviation industry, and
I'm eager to go deeper into both: how payment systems work end to end, and how the airline business
works behind the scenes. I also keep expanding my cloud skills, mainly on Azure and AWS."*

## Experience

### Finnair: Software Engineer
- **Dates:** February 2026 – present · Helsinki Metropolitan Area
- Part of the payments team responsible for the digital checkout process at Finnair. The work focuses on
  the functionality and reliability of the Finnair payment page and the background processes related to
  airline payments.

### Vincit: Software Developer
- **Dates:** March 2022 – January 2026 · Tampere Metropolitan Area
- **JORE4 for HSL (Helsingin Seudun Liikenne):** full-stack developer building the new public transport
  registry. Built the frontend and backends, and also worked on the infrastructure. React, Spring Boot,
  Hasura. The source code is public on HSL's GitHub.
- **Lapland Hotels & Safaris:** full-stack developer building new e-commerce websites and services. Built a
  completely new hotel website with a custom booking engine, and a new website for booking experiences.
  .NET, Next.js, Storyblok, Entity Framework, PostgreSQL, Azure. Case study:
  https://www.vincit.com/grandone-lapland-safaris
  - v2 also claimed: integrations with SmartHotel and Oracle Opera, led development of the booking-engine
    admin software, and mobile conversion rate up by as much as 100 % after release. **Ask the owner
    before reusing these.**
- **E-sports client:** planned, researched and helped build a proof-of-concept bot. Worked with several
  e-sports data feed APIs and the Twitch APIs. Python, TypeScript, AWS.
- **Vincit internal payroll software:** maintained and developed it. It calculates bonuses and similar,
  with integrations to several other systems. React, Express.js, TypeScript, AWS.
- **Energy-sector contractor:** worked on a customer information system (CIS) that many of Finland's
  largest energy companies use. Worked on the reporting module of the flagship product, adapted it for a
  new foreign market, and built a new reporting microservice for a new product. .NET, React, Entity
  Framework, Azure.

### NomiCam (total 2 years 10 months, Tampere)
NomiCam is now part of Amazon Ring (according to v2).
- **Software Developer:** September 2020 – February 2022
  - Maintained NomiCam's MIP software and its plugins (mainly C#). Built a continuous delivery pipeline
    from scratch with Azure Pipelines.
  - Maintained and co-wrote the frontend and backend of NomiCam Dynamic: React (CRA), and Python with
    Flask and Socket.io. Dockerised both.
  - Other: designed and built a remote control for an industrial robot (.NET Core). Designed, built and
    configured a new internal company network (mainly Unifi).
- **Junior Software Developer:** September 2019 – August 2020
- **Software Developer Trainee:** May 2019 – August 2019. Developed MIP plugins in C# and wrote the user
  documentation for them.

## Education
- **Tampere University:** Master of Science (Technology), Software Engineering, August 2021 – May 2024.
  Grade "Very good" for the thesis. Major: software, web and cloud. Thesis: a comparison of cloud
  platforms for hosting microservices.
- **Tampere University:** Bachelor of Science, Computer Science, August 2018 – September 2022.

## Certifications
- **Microsoft Certified: Azure Fundamentals** (Microsoft, February 2024). Credential ID 413A181C942BAC00.
  Verify at https://learn.microsoft.com/api/credentials/share/en-us/JoonasHiltunen-2330/413A181C942BAC00

## Side projects (from v2, confirm they are still current)
- **Flight randomizer:** picks a random flight from an airport. Next.js, TypeScript, Chakra UI, data from
  FlightRadar24. https://github.com/Jontzii/FlightRandomizer
  - **Retired 2026-12-22:** it no longer worked, and the `flights.jontzi.com` DNS record has been deleted.
    Do not link the live URL. **Show it as an archived project** with a GitHub link only (owner's choice,
    2026-12-22). The aviation theme suits an "archived" label well, for example a "RETIRED" stamp on the
    boarding pass.
- **Get a Room!:** a PWA for booking a meeting room on the fly, using Google Workspace and Google Calendar
  APIs. Runs on Google Cloud Run. Never in public use, probably used internally at Vincit (owner, 2026-12-25).
  Both links were dead on 2026-12-25: https://getaroom.vincit.com · https://github.com/Vincit/get-a-room

## Interests and hobbies
- Professional interests: payment systems, the aviation industry, cloud computing and architecture,
  e-commerce
- Hobbies (v2): gaming, aviation, movies, badminton
