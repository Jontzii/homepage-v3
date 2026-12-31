# Content: source facts

Source: the owner's LinkedIn profile export (PDF), read on 2026-12-22, plus v2's `workDescription.ts` for
the side projects. This file is the source of truth until the data moves into `src/content/`. After that,
keep this file as a short pointer, or remove the duplicated facts.

**Status (2026-12-25):** the text shown on the site now lives in `src/content/*.yaml`. This file keeps the
longer source facts, for the stories. When a fact changes, update both.

Do not add claims that are not here. Ask the owner instead.

## Identity
- **Name:** Joonas Hiltunen (also known online as "Jontzi" and "Jontzii"; owner, 2026-12-31). Both are in the
  JSON-LD `alternateName`. The Crew ID card shows "Call sign: Jontzii".
- **Headline:** Software Engineer at Finnair
- **Location:** Helsinki, Uusimaa, Finland
- **Languages:** Finnish, English
- **Links:** https://joonashiltunen.fi · https://github.com/Jontzii · https://www.linkedin.com/in/joohiltunen/
- **Other profiles, only in the JSON-LD `sameAs`** (owner, 2026-12-26): https://www.youtube.com/@jontzi ·
  https://www.instagram.com/jontzii/. The contact section stays GitHub and LinkedIn only.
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

Site wording (2026-12-25): *"I want to keep learning about two things: how payment systems work end to end,
and how the airline business works behind the scenes. I'm also expanding my cloud skills, mainly on Azure and
AWS."*

## Experience

### Finnair: Software Engineer
- **Dates:** February 2026 – present · Helsinki Metropolitan Area
- Part of the payments team responsible for the digital checkout process at Finnair. The work focuses on
  the functionality and reliability of the Finnair payment page and the background processes related to
  airline payments.
- **From the owner, approved for the site (2026-12-25):** works on the customer-facing side, both frontend and backend:
  handling payments and notifying the shop of the purchase. Lately mostly wallets (the owner does not want this called
  a specialisation): rolled out a new version of
  Apple Pay and implemented Google Pay as a new method on the website. TypeScript, React, AWS Lambda and other AWS
  tools, Playwright, small amounts of Java.
  - Surprised by, and enjoys, how complex payments are. Likes working on the company's own product after consulting.
  - An avgeek: the interest in aviation strongly influenced applying, and working inside an airline is a dream come true.
  - Do not add team structure, unreleased features or launch dates.

### Vincit: Software Developer
- **Dates:** March 2022 – January 2026 · Tampere Metropolitan Area
- **JORE4 for HSL (Helsingin Seudun Liikenne):** full-stack developer on the new public transport registry. Worked
  on the frontend and backends, and also on the infrastructure. React, Spring Boot, Hasura. The source code is
  public on HSL's GitHub. The project had been running for years when the owner joined, so never write that they
  built it, or built it from scratch (owner, 2026-12-25).
  - **Background** (Vincit: https://www.vincit.com/our-work/hsl and
    https://www.vincit.com/we-do/designing-accessibility-hsl-public-transport-registry): Jore is HSL's master
    database for lines, routes, stops, terminals and timetables. It feeds other systems, such as the HSL app, and
    is used by planners and the people who maintain the stops. HSL chose Vincit in November 2020. Three modules:
    routes and lines, timetables, stops. Sources disagree on the old system's age (1970s or 1990s).
  - **The owner's public work** (HSLdevcom pull requests by Jontzii, read 2026-12-25): May 2025 – January 2026,
    about 160 merged. Mostly the stops module, in `jore4-ui` (React, TypeScript) and `jore4-tiamat`, HSL's fork of
    Entur's open source stop register (Java, Spring Boot).
    - From the owner (2026-12-25): joined in spring 2025. Three to four regular developers, a tech lead, two
      designers and a scrum master/project lead. Mostly frontend, other parts later. Still in development when the owner left.
      Also the team's security champion for some time: took part in HSL's champion meetings and drove the themes
      in the team.
    - Features: moving a stop to another stop area, changing a stop's validity and priority, terminals (create,
      edit, move and delete on the map, info spots), copying a stop area or a stop, CSV export.
    - Moving a stop: stops have versions with validity dates. The move cuts the old version the day before and
      continues it in the new area. Moving one back failed, because versions of the same stop looked identical.
    - Across all the repos: CodeQL, dependency, licence and secret scanning, workflow permissions, containers
      without root, Application Insights.
- **Lapland Hotels & Safaris:** full-stack developer on a new hotel website with a custom booking engine, and a new
  website for booking experiences. .NET, Next.js, Storyblok, Entity Framework, PostgreSQL, Azure.
  - **Background** (Vincit: https://www.vincit.com/our-work/lapland-hotels-safaris and
    https://www.vincit.com/grandone-lapland-safaris): hotels first, then safaris on the same engine and design.
    Guests used to drop off while booking. The new flow shows availability and prices in the first step, and the
    safaris site has a cart for several activities. 73% of hotel traffic is now mobile, and fewer carts are abandoned.
  - **From the owner (2026-12-25):**
    - Joined around spring 2024, when the project was under way but little was done. Left for JORE4 when it had
      mostly wound down, as the second-last person on the team. For most of the time: three developers, a tech lead,
      a part-time designer, a project manager and a technical manager (exact title not remembered).
    - Mostly the booking engine, and a lot of both websites. Heavily involved in the integrations for
      the hotels, but not much in those for the safaris (the owner wants the site to say just "involved"). **Not**
      involved in the shared equipment (snowmobile) availability logic, which another system outside the team handled.
    - Built the safaris site's activity booking calendar (participants, dates, prices, "only a few left").
    - Built a small admin tool for staff at the end, for example for looking up member details. Others later added
      features such as combining two member IDs. So don't say "led development of the admin software", as v2 did.
    - Hardest: getting the Oracle integrations to work as wanted. The booking engine reached Oracle through
      SmartHotel, the admin tool directly. Both systems may be named. Keep the wording kind.
  - Don't use v2's claim that mobile conversion rose by up to 100 %: there is no public source for it.
- **E-sports client:** planned, researched and helped build a proof-of-concept bot. Worked with several
  e-sports data feed APIs and the Twitch APIs. Python, TypeScript, AWS.
- **Vincit internal payroll software:** maintained and developed it. It calculates bonuses and similar,
  with integrations to several other systems. React, Express.js, TypeScript, AWS.
- **Energy-sector contractor:** (the master's thesis was made for this client. The client's name is not public, so
  never write it here or on the site; owner, 2026-12-25.) Worked on a customer information system (CIS) that many of Finland's
  largest energy companies use. Worked on the reporting module of the flagship product, adapted it for a
  new foreign market, and built a new reporting microservice for a new product. .NET, React, Entity
  Framework, Azure.
  - **From the owner (2026-12-25):** joined the team when starting at Vincit, stayed almost two years (to around
    December 2023, exact date not remembered). About five to ten people.
    - The team handled reports for the system's users, and generated the bills (PDFs) sent to consumers. The owner
      helped make reports in Swedish for the new market.
    - New product: a micro frontend with embedded Power BI reports, and a microservice. Hardest there: authorization,
      so that each customer sees only its own reports.
    - Hardest overall: a large legacy system with a very complex domain, as a fairly junior developer. Learned it
      mostly by reading the code.
    - The thesis may be linked from this story. It was theoretical and the client did not act on it. The subject came
      from a cloud architect at the client, not from the team's work. The client reserved time for it, and the owner
      presented the progress weekly.
    - Keep out of the site and this repo: names of the client, its products and its customers, and internal details.

### NomiCam (total 2 years 10 months, Tampere)
NomiCam is now part of Amazon Ring. The owner wants the site to say so (2026-12-25).

- **Software Developer:** September 2020 – February 2022
  - Maintained NomiCam's MIP software and its plugins (mainly C#). Built a new continuous delivery
    pipeline with Azure Pipelines. Do not say "from scratch": an old pipeline existed (owner, 2026-12-25).
  - Maintained and co-wrote the frontend and backend of NomiCam Dynamic: React (CRA), and Python with
    Flask and Socket.io. Dockerised both. The owner took it over when the previous developer left, redid the
    whole UI in React and rewrote most of the backend. Hard part: the systems were completely offline at
    customer sites, so things like updates were difficult (owner, 2026-12-25).
  - Robots (owner, 2026-12-25): built MIP plugins for two. One was made by NomiCam, and the owner also built its
    .NET Core remote control, which ran on a Raspberry Pi: it moved a camera to a set distance, checked with a
    distance meter, then told the plugin to continue. LinkedIn calls this one an "industrial robot", which the
    owner says is a stretch. The other was a real industrial robot arm, moved to predefined x, y, z positions
    through its official Windows driver.
  - Other: designed, built and configured a new internal company network (mainly Unifi).
- **Junior Software Developer:** September 2019 – August 2020
- **Software Developer Trainee:** May 2019 – August 2019. Developed MIP plugins in C# and wrote the user
  documentation for them.

**Public background for the NomiCam story** (researched 2026-12-25):
- **Company:** Tampere company specialising in camera image quality, founded in 2016 by five people from the
  mobile phone camera industry. Tested, benchmarked and tuned cameras, and sold camera lab equipment. It measured
  Ring's cameras before Amazon acquired it in 2022. Source:
  https://www.aboutamazon.eu/news/empowering-small-business/nomicam-how-tamperes-camera-expertise-reached-a-global-stage
- **MIP (Mobile Imaging Playground):** camera test automation software. Controls the camera and the lab
  instruments, and analyses image quality. Over 300 plugins. First developed by Nokia and Microsoft camera
  engineers in 2006–2016. Source: archived nomicam.com, `/what-we-offer/mip-camera-software/` (2019) and
  `/products/` (2021).
- **DYNAMIC:** a test system for HDR cameras with adjustable light from 1 to 180,000 lux, controlled from a
  browser UI or a REST API. Source: archived nomicam.com, `/products/` (2021).
- **The pipeline:** the owner's bachelor's thesis is about MIP (owner, 2026-12-25), but does not name it.
  - Before: a few releases a month, shared through a network drive or SharePoint, and an old pipeline that was
    run by hand for each release. No automated tests.
  - Problem: the build needed old tools that Azure Pipelines did not offer, and newer ones broke compatibility.
  - Solution: build on the company's own server, controlled by Azure Pipelines, with the rest in Azure. Two
    small acceptance tests, mandatory pull requests, a new installer tool, and distribution from Azure Blob
    Storage. The app asks the user before it updates, because test runs can be long.
- **What the owner learned there (owner, 2026-12-25):** working with live codebases, legacy code and real users,
  and being the only one responsible for a system. Things you only really learn at work, not at school.
- The thesis may be linked to NomiCam publicly (owner, 2026-12-25). Leave the missing tests off the page.

## Education
- **Tampere University:** Master of Science (Technology), Software Engineering, August 2021 – May 2024.
  Grade "Very good" for the thesis. Major: software, web and cloud. Thesis:
  "Comparison of cloud platforms for hosting microservices: Determining the best cloud platform for microservice
  hosting by costs and maintainability", https://trepo.tuni.fi/handle/10024/156041 (compares AWS and Azure).
- **Tampere University:** Bachelor of Science, Computer Science, August 2018 – September 2022.
  Thesis, in Finnish: "Jatkuvan toimituksen lisääminen ohjelmistoon" (adding continuous delivery to a software
  product, with Azure Pipelines), https://trepo.tuni.fi/handle/10024/140606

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
  - **Story facts (README and code, read 2026-12-25):** made mostly for the owner's flight simulation hobby.
    Built alone, 25 December 2023 – 17 January 2024. Relied on an unofficial FlightRadar24 API that it can no
    longer access. Departure pages were not always sorted by time, so it fetched them all before filtering.
- **Get a Room!:** a PWA for booking a meeting room on the fly. Source: https://github.com/Get-A-Room/get-a-room
  (public, MIT), read on 2026-12-25 with its final report and poster (`documentation/`).
  - **What it was:** a student project for Vincit (the customer) on Tampere University's software engineering
    project courses, autumn 2021 (30 August – 17 December, seven sprints). A team of seven, about 1,400 hours.
    It led directly to the owner's job at Vincit, which started in March 2022 (owner, 2026-12-25).
  - **Problem:** Vincit booked rooms in Google Calendar, which was laborious for ad hoc bookings, especially
    on a phone.
  - **Owner's role (final report):** backend developer. Wrote "a large part of its main functionality" and
    the majority of the backend's unit tests, and was responsible for working out how to use Google's APIs.
    Not the owner's: architecture, deployments, CI/CD, UI and UX.
  - **Stack:** TypeScript throughout. React, Material UI; Node.js, Express, Jest; MongoDB Atlas; Google
    Calendar API and Admin SDK, Google SSO; two Cloud Run services (Nginx with the frontend, and the backend).
  - **Technical points from the code:** a room accepts a booking asynchronously, so the backend creates the
    event, polls until the room answers, and deletes the event if the room declines. The free/busy query
    takes at most 50 calendars, so rooms are fetched in chunks. The report names the slow Google API as the
    main limitation. Passport was tried for login and dropped for Google's own library.
  - **Outcome:** in production at Vincit by the end of the project, and some employees started using it.
    Tested with four end users. Never in public use (owner, 2026-12-25). Known gaps at handover: GDPR
    consent, and the frontend crashed when it lost its connection.
  - **Afterwards:** Vincit developed it further as its own internal tool, mostly without the owner (owner, 2026-12-25). That code is not
    public, so describe only the original version. The public repo is the original.
  - **Hardest part (owner, 2026-12-25):** getting the Google login to work correctly. The owner no longer
    remembers what they would do differently.
  - **Screenshots:** from the repo, used with the owner's permission.
  - **Dead links:** https://getaroom.vincit.com · https://github.com/Vincit/get-a-room

## Interests and hobbies
- Professional interests: payment systems, the aviation industry, cloud computing and architecture,
  e-commerce
- Hobbies (v2): gaming, aviation, movies, badminton
