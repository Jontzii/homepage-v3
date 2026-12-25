---
# The hosted version is gone (flights.jontzi.com, retired in December 2026). Do not link to it.
name: Flight randomizer
seoTitle: 'Flight randomizer for flight simulators'
published: '2026-12-25'
shareImage: ../../assets/share/flight-randomizer.png
order: 2
status: retired
summary: >-
  Picked a random real flight from an airport. I made it to choose flights for my flight simulation hobby.
stack: [Next.js, TypeScript, Chakra UI]
repo: https://github.com/Jontzii/FlightRandomizer
period: December 2023 to January 2024, retired in December 2026
team: Just me
---

## Why I made it

I fly in flight simulators, and I kept browsing Flightradar24 for interesting flights to try. I started this app
on Christmas Day 2023 to do the choosing for me.

## How it worked

You entered an airport's four-letter ICAO code and picked an airline, and an aircraft type if you wanted. The
app then chose one of the airline's real departures from the next few hours and showed the flight number,
destination, aircraft, flight time, and the departure and arrival times in both UTC and local time.

The awkward part was the data. Departures came in pages that weren't always sorted by departure time, so the
app couldn't stop once it had enough. It fetched every page for the airport first, and only then filtered the
flights by time.

## Why it's retired

The app relied on an unofficial Flightradar24 API. I knew from the start that it could change at any time and
break the app, and eventually the app lost access to it. I retired it in December 2026, and the code stays on
GitHub for reference.
