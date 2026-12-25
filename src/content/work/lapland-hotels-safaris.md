---
name: Lapland Hotels & Safaris
seoTitle: 'Booking engine for Lapland Hotels & Safaris'
published: '2026-12-25'
shareImage: ../../assets/share/lapland-hotels-safaris.png
summary: >-
  Two new websites for travelling to Lapland, one for hotels and one for safaris, and the booking engine behind them.
role: Full-stack developer at Vincit, mostly on the booking engine
period: Spring 2024 to spring 2025
team: Three developers, a tech lead, a part-time designer and two managers for most of the project
stack: [.NET, Next.js, Storyblok, Entity Framework, PostgreSQL, Azure]
links:
  - label: Vincit's story about both sites
    url: https://www.vincit.com/our-work/lapland-hotels-safaris
  - label: Vincit's story about the safaris site
    url: https://www.vincit.com/grandone-lapland-safaris
---

## Booking a trip to Lapland

Lapland Hotels runs hotels, and Lapland Safaris organises activities such as snowmobile safaris. According to Vincit,
booking a room online used to be difficult enough that many guests gave up halfway, on phones and computers alike.

Vincit built both companies new websites. The hotels came first, with a custom booking engine that shows prices and
availability from the first step. The safaris site then reused the same engine and design, and added a cart that
holds several activities for the same trip.

I joined in spring 2024, when the work was under way but still at an early stage.

## My part

I mostly worked on the booking engine, and also did a lot on both websites. On the hotel side I was also
involved in the integrations to other systems. On the safari side, those were mainly done by others.

## A calendar that answers the question

The part I remember spending the most time on is the booking calendar for safaris. You choose how many adults and
children are coming, and then a date.

It looks simple, but one small month view has to tell a lot: which days the safari runs, what it costs on each of
them, and which days are almost full. All of that also has to fit on a phone and stay easy to read. I spent a long
time making it nice to use.

## Talking to the hotel systems

The hardest part was getting the hotel systems in the background to work the way we wanted. The hotels' data was in
Oracle's hotel system, Opera, and the booking engine reached it through another service, SmartHotel.
Making the two work together with our booking engine took a lot of effort.

## A tool for the staff

Towards the end I built a small admin tool for the staff, for things like looking up a member's details. This one
connected directly to Oracle. Other developers later added more to it, such as combining two memberships into one.

## How it turned out

According to Vincit, 73% of the hotel site's traffic now comes from mobile, and fewer bookings are left unfinished.

By the time I moved on to [JORE4](/work/jore4/) in spring 2025, the project had mostly wound down, and I was the
second-last person on the team.
