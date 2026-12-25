---
name: NomiCam
seoTitle: 'Camera test lab software at NomiCam'
published: '2026-12-25'
shareImage: ../../assets/share/nomicam.png
summary: >-
  Almost three years of software for camera test labs: from a summer trainee writing plugins to rebuilding a whole
  test system.
role: Software developer, started as a trainee
period: May 2019 to February 2022
stack: [C#, .NET Core, React, Python, Flask, Docker, Azure Pipelines]
links:
  - label: Amazon's story about NomiCam
    url: https://www.aboutamazon.eu/news/empowering-small-business/nomicam-how-tamperes-camera-expertise-reached-a-global-stage
  - label: My bachelor's thesis (in Finnish)
    url: https://trepo.tuni.fi/handle/10024/140606
---

## The company

NomiCam is a camera company in Tampere, founded in 2016 by five people from the mobile phone camera industry.
When I worked there, it measured and tuned image quality for other companies' cameras, and made equipment for
camera labs. One of the brands whose cameras it tested was Ring. Amazon acquired NomiCam in 2022, and it is now
part of Amazon Ring.

## Software with a history

I worked on MIP, short for Mobile Imaging Playground, in every role I had there. It is the software that runs a
camera lab: it controls the camera and the lab equipment, takes the pictures and analyses them. Camera engineers
at Nokia and Microsoft had developed it for ten years before NomiCam took it over, and it came with over 300
plugins. I started by writing new ones in C#, along with their user guides.

## Two robots

The plugins I remember best controlled robots. The first robot was NomiCam's own, and I also built the software that
ran it: a .NET Core remote control on a Raspberry Pi. Some tests need the camera at an exact distance, so MIP asked
for one, and the robot moved the camera until a distance meter showed the right reading. It then told the plugin
that the camera was in place, and the test went on to its next step.

The second was a real industrial robot arm. My plugin moved it to exact positions that had been defined in advance,
using the robot's official Windows driver.

## Bringing releases up to date

New versions of MIP went out a few times a month, but each one meant running an old build pipeline by hand and
sharing the result through a network drive or SharePoint. I built a new one with Azure Pipelines.

The build itself was the hard part. It needed old tools that Azure didn't offer, and newer versions broke things.
So I kept the build on our own server and let Azure control it and do the rest. After that, the latest version was
always ready to release. The app asked users before updating, because a camera test could run for a long time.

I wrote my bachelor's thesis about this work.

## Rebuilding DYNAMIC

DYNAMIC was NomiCam's test system for cameras that have to handle very dark and very bright scenes. Its light went
from 1 to 180,000 lux, and it was controlled from a web browser or through an API.

I took over its software when the previous developer left. I redid the whole user interface in React and rewrote
most of the Python backend. The tricky part was that the systems ran completely offline at the customers' sites,
which made ordinary things, like installing an update, much harder.

## What I learned

NomiCam was where I learned the things you only really learn at work, not at school: working in a live codebase,
dealing with legacy code, building for real users, and being the only one responsible for a system.
