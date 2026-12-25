---
# The client's name is not public. Do not name it, its products or its customers here.
name: Reporting for energy companies
seoTitle: 'Energy billing and reporting software'
published: '2026-12-25'
shareImage: ../../assets/share/energy-reporting.png
summary: >-
  My first project at Vincit: bills and reports in a large customer information system, and later a thesis about
  where to host it.
role: Full-stack developer at Vincit, in the reporting team
period: March 2022 to around the end of 2023
team: About five to ten people
stack: [.NET, React, Entity Framework, Azure, Power BI]
links:
  - label: Master's thesis
    url: https://trepo.tuni.fi/handle/10024/156041
---

## The system behind the electricity bill

Many of Finland's largest energy companies use the same customer information system. Vincit's client develops that system, and I joined one of its teams when I started at Vincit in March 2022.

My team was responsible for reporting. That meant reports for the people who use the system at the energy
companies, and also the bills: we generated the PDFs that are sent to ordinary people at home.

I also helped make reports in Swedish when the system was adapted for a new market.

## A big system for a junior developer

The hardest part was the system itself. It was large and old, the domain was very complex, and I was still a fairly
junior developer. I learned my way around it mostly by reading the code.

## Who gets to see which report

Later I worked on reporting for the client's new product. We built a micro frontend that showed Power BI reports
inside the product, and a microservice behind it.

Each report belonged to one customer, and nobody else was allowed to see it. The hardest problem was the
authorization that made sure of that, which we built into the microservice.

## A thesis on the side

I also wrote my master's thesis for this client. It wasn't about my team's work: the subject came from one of the
client's cloud architects. The system was being split into microservices, and the question was whether AWS or Azure
would be the cheaper and more maintainable place to run them.

I found no peer-reviewed standard definition for the maintainability of a cloud platform, so I had to write a simple
one myself. In my comparison AWS was cheaper, while Azure was easier to maintain, mostly because it promised higher
uptime. I recommended AWS, unless there was another reason to choose Azure, such as existing know-how.

The research was theoretical, and the client didn't act on the recommendation. What they gave me was time to
write, and a weekly meeting where I presented what I had done. That made sure the thesis got finished.
