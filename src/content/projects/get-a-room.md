---
# The repo is the original student version. Vincit's later internal version is not public, so do not
# describe it. There is no live URL: getaroom.vincit.com was dead on 2026-12-25.
name: Get a Room!
seoTitle: 'Get a Room! Meeting room booking app'
published: '2026-12-25'
shareImage: ../../assets/share/get-a-room.png
order: 1
status: internal
summary: >-
  A PWA for booking a meeting room on the fly. I worked on the backend in a team of seven students who built
  it for Vincit, where it was then developed further as an internal tool.
stack: [TypeScript, Node.js, Express, React, MongoDB, Google Workspace APIs, Google Cloud Run]
repo: https://github.com/Get-A-Room/get-a-room
role: Backend developer
period: August to December 2021
team: Seven students, with Vincit as the customer
screenshots:
  - src: ../../assets/projects/get-a-room/login.jpg
    alt: The login screen, with the Get a Room! logo and a button to sign in with Google.
    caption: Signing in with a work account
  - src: ../../assets/projects/get-a-room/rooms.jpg
    alt: A list of available rooms with their size and how long each is free. One is open, with buttons to book it for 30 or 60 minutes.
    caption: Rooms that are free right now
  - src: ../../assets/projects/get-a-room/booking.jpg
    alt: The current booking with 59 minutes left, and buttons to add 15 minutes or delete it.
    caption: A booking in progress
---

## The problem

Vincit's meeting rooms were booked through Google Calendar. That is fine for a meeting planned in advance, but
laborious when a coffee break turns into a brainstorm and you need a whiteboard now, especially on a phone.

Vincit wanted an app that shows which rooms are free and books one in a few taps. Seven of us built it on
Tampere University's software engineering project course.

## My part

I wrote a large part of the backend's main functionality and most of its unit tests. I was also the one who
worked out how to use Google's APIs, which were new to the whole team.

## Getting Google login right

This was the hardest part for me. Signing in was only half of it: the app also needed permission to read and
change the user's calendar, and to keep that permission without asking them to sign in again every hour.

My first version used Passport, a popular login library. It lacked some features we needed, so I replaced it
with Google's own library, which was harder to work with.

Handling the tokens took more attempts. Google's access tokens are short-lived, so the backend also needs a
refresh token to get new ones. I moved the tokens into cookies, made those cookies unreadable to scripts in
the browser, and later combined everything into a single signed token. When an access token expires, the
backend renews it in the middle of the request, and the user never notices.

## Booking a room that can say no

In Google Calendar, a room is invited to a meeting like a person, and it answers a moment later. Creating the
event therefore doesn't mean you have the room.

The backend first checks that the room is free, then creates the event and keeps asking Google until the room
has answered, which usually took less than half a second. If the room declines, the backend deletes the event
and tells the user, so nobody walks to a room they didn't get.

## What happened next

The app was running in production at Vincit by the end of the course, and some employees had started using it.
Vincit then developed it further as an internal tool, mostly without me.

The project also led directly to my job there: I started at Vincit in March 2022.
