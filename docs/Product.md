# Portfolio V2 — Product specification

Status: Proposed implementation baseline  
Owner: Alex Bertrand  
Domain: alex-bertrand.com

## Vision

Build a welcoming, professional engineering portfolio that demonstrates five years of full-stack experience, technical judgment, production ownership and personality. Prioritize recruiters and hiring managers while providing useful technical depth for engineers.

## Brand and positioning

Use the original warm sage design: ivory backgrounds, forest-green accents, natural photography and generous whitespace. Position Alex as an experienced full-stack engineer targeting Software Engineer II, Full Stack Engineer and suitable senior opportunities. Avoid unsupported claims of seniority, scale or measurable outcomes.

## Scope and routes

| Route              | Requirements                                                                                                                                                           |
|--------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `/`                | Hero with personal portrait, introduction, work/contact CTAs, experience highlights, featured projects, expertise, personal interests, writing preview and contact CTA |
| `/about`           | Career story, engineering philosophy, interests, running and travel                                                                                                    |
| `/experience`      | Reverse chronological employment, dates, responsibilities, contributions and technologies                                                                              |
| `/projects`        | Professional and personal work; category filters if useful                                                                                                             |
| `/projects/[slug]` | Individual case studies                                                                                                                                                |
| `/writing`         | Published technical articles                                                                                                                                           |
| `/writing/[slug]`  | Article detail, code highlighting, metadata and navigation                                                                                                             |
| `/resume`          | Accessible HTML résumé and PDF download                                                                                                                                |
| `/contact`         | Professional links and contact form                                                                                                                                    |
| `/privacy`         | Explain actual analytics, contact data handling and retention                                                                                                          |
| Not found          | Helpful 404 with links to home and projects                                                                                                                            |

Navigation: AB. logo linking home; About, Experience, Projects, Writing, Contact; prominent Résumé button and theme toggle. Hide Writing navigation until content is ready.

## Homepage requirements

1.  Hero: “Hi, I'm Alex. I build software that matters.” Supporting copy explicitly identifies full-stack engineering and five years of experience. Use an authentic, owner-supplied portrait; no generated substitute.
2.  Primary CTA: Explore my work; secondary CTA: Get in touch. Include résumé access in navigation.
3.  Credibility strip: five years of experience, full-stack engineering, AWS/cloud infrastructure. Avoid invented metrics.
4.  Selected work: two or three substantive case studies with honest status and role labels.
5.  Career highlights: The ATOM Group and SilverTech, with verified dates and titles.
6.  Expertise: frontend, backend, cloud, databases, security and observability.
7.  Beyond the code: running, marathons and travel, including Sydney if desired.
8.  Writing preview: only show published content.
9.  Contact and footer: professional links, privacy link, copyright.

## Content strategy

Prioritize case studies on PHP-to-Angular modernization, AWS infrastructure migration, secure authentication, and MyIndx AI contributions including team-based PostHog integration. Distinguish individual work from team outcomes. Publish only approved information; anonymize client details and architecture where needed. Do not fabricate metrics, screenshots, testimonials or links.

Running Shoe Analytics is a proposed personal product, not completed work. Include only when there is substantive progress, clearly marked as in development, or omit at launch.

Case study schema: title, summary, status, category, role, context, problem, constraints, architecture, decisions and alternatives, implementation, testing, security, verified outcomes, lessons, technologies and optional approved links.

Writing topics: modernization lessons, serverless APIs, authentication design, observability and product analytics. Publish two or three useful articles before enabling Writing.

## Functional acceptance criteria

- Every visible navigation item resolves; active state and mobile navigation work.
- Home identifies Alex, role and experience without scrolling on typical desktop screens.
- Projects have unique URLs, meaningful summaries and approved evidence; filters work by keyboard and have an empty state.
- Résumé HTML and PDF agree with the current approved résumé; PDF link works.
- Contact form validates on client and server, handles pending/success/error states, prevents abuse and never exposes secrets.
- Theme supports light/dark, defaults to light for first visit, persists explicit choice and avoids flash.
- All pages work at 320px through large desktop widths without horizontal overflow.
- No placeholder content, dead links or empty public sections at launch.

## Quality and success measures

Target WCAG 2.2 AA; keyboard access, visible focus, reduced motion, semantic headings and appropriate alternative text. Target mobile Lighthouse performance \>=95 and accessibility, best practices and SEO 100 as aspirational lab scores, not guarantees. Field targets at 75th percentile: LCP \<=2.5s, INP \<=200ms, CLS \<=0.1 when sufficient data exists.

Track privacy-conscious project views, résumé downloads and successful contact submissions if analytics is enabled. Never capture contact form values or résumé contents. Evaluate success by recruiter engagement and useful inquiries, not vanity traffic.

## Release priorities

- P0: responsive shell, home, about, experience, projects and at least two approved case studies, résumé, contact links, SEO, accessibility, deployment.
- P1: contact form, writing, dark mode, privacy-conscious analytics and error monitoring.
- P2: playground, running page, open-source page, colophon, RSS and richer project filtering. P1 may ship at initial launch if ready; do not delay P0 for optional integrations.

## Open decisions

Owner must supply portrait, current résumé, employment dates, approved project assets, contact address and social links. Confirm current hosting/DNS, privacy requirements, budget and permission to publish professional case studies. No external service accounts or repository changes are authorized by this specification.
