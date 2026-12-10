# Portfolio V2 — Technical architecture

## Decisions

Rebuild using Next.js App Router and TypeScript in the existing repository on a new branch `v2/portfolio-redesign`. Preserve Git history and current production deployment until cutover. Use supported stable package versions at implementation time and commit a lockfile. Existing repository and hosting configuration must be audited before migration; this document does not claim they have been inspected.

## Stack

Next.js, React, TypeScript strict mode, Tailwind CSS, selectively adopted shadcn/ui components, Lucide React, MDX, Zod, optional Motion, Vitest, React Testing Library, Playwright, ESLint, Prettier, GitHub Actions. Proposed hosting: Vercel. Optional integrations: Resend for email, PostHog for analytics, Sentry for error monitoring. No database or authentication at launch.

## Structure

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/page.tsx
    experience/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    writing/page.tsx
    writing/[slug]/page.tsx
    resume/page.tsx
    contact/page.tsx
    privacy/page.tsx
    api/contact/route.ts
    sitemap.ts
    robots.ts
    not-found.tsx
  components/{ui,layout,shared}/
  features/{home,projects,experience,writing,contact}/
  content/{projects,articles}/
  data/{experience,skills,navigation}.ts
  lib/{content,validation,email,analytics}/
  config/
  types/
public/{images,resume}/
tests/{unit,integration,e2e}/
docs/
.github/workflows/
```

Keep simple components colocated until reuse warrants extraction. Avoid premature abstractions and unnecessary global state.

## Rendering and content

Use Server Components by default. Static generation for public pages and MDX routes with generateStaticParams and page-specific generateMetadata. Client components only for menu, theme, filters, forms and optional analytics. Use trusted local MDX only; validate metadata at build time with Zod and reject duplicate slugs. Drafts excluded from production routes, sitemap and feeds. Unknown slugs return 404. Do not execute untrusted remote MDX.

Content metadata: slug, title, summary, category, status, technologies, image/alt, publishedAt, updatedAt, draft and optional approved links. Articles add tags; case studies add role and project status. Keep employment and skills in typed data. Use a single approved résumé source and versioned PDF.

## Request flow

``` mermaid
flowchart TD
  V[Visitor] --> CDN[Hosting CDN]
  CDN --> N[Next.js]
  N --> C[Static pages and local MDX]
  N --> A[Contact route]
  A --> R[Validation and abuse protection]
  R --> E[Email provider]
  N -. optional .-> O[Analytics and error monitoring]
```

## Contact API

POST `/api/contact` accepts JSON: name (1–100 chars), email (valid, \<=254 chars), message (10–3000 chars), honeypot. Reject oversized requests, invalid content types and malformed payloads. Validate server-side with Zod. Use fixed verified sender and recipient; validated email only as reply-to. Escape user text. Return 200 on accepted delivery request, 400 invalid input, 429 rate limited, 503 provider unavailable; no raw provider errors. Client handles pending, success and retryable errors. Avoid duplicate submission.

Use a hosting-supported distributed rate limiter or managed bot protection, not process-local counters in serverless environments. Check allowed origin where applicable; apply request limits and honeypot. Do not log messages or email addresses. If provider or abuse protection is not configured, ship verified contact links instead.

## Security and privacy

Keep secrets server-only, never in NEXT_PUBLIC variables. Use environment validation and .env.example with placeholders. Configure HTTPS, appropriate CSP (test framework and integrations), HSTS after domain verification, nosniff, referrer policy, permissions policy and frame restrictions. Minimize dependencies, audit vulnerabilities and review updates. Do not expose internal infrastructure or client data. Disable analytics session replay and sensitive autocapture by default; configure consent where required. Scrub Sentry payloads and avoid collecting form fields. Document actual retention and providers in privacy page.

## Configuration

Server: RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, optional rate-limit credentials, optional SENTRY_AUTH_TOKEN (CI only). Public only when enabled: NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_POSTHOG_KEY, NEXT_PUBLIC_POSTHOG_HOST, NEXT_PUBLIC_SENTRY_DSN. Verify provider-specific names and deployment requirements at implementation. Production and preview credentials separated; previews noindexed and avoid production email delivery.

## SEO and performance

Canonical URLs, page titles/descriptions, Open Graph images, sitemap, robots, Person/ProfilePage/Article structured data where applicable. Audit existing indexed routes and add permanent redirects for changed paths. Use next/image, optimized fonts, explicit image dimensions, lazy loading below fold, minimal client JavaScript. Avoid loading third-party scripts before needed. Measure production build on representative mobile settings.

## Testing

Unit: content validation, filters, utilities, contact schema. Component: navigation, theme, cards, form states. Integration: contact route with mocked provider, rate limiting and failure handling. E2E: home navigation, mobile menu, project detail, résumé download, theme persistence, contact flow, 404. Run automated accessibility checks (axe) and manual keyboard/zoom/reduced-motion tests. Verify Chromium, Firefox and WebKit where practical. No real emails in CI.

## CI/CD and operations

PR checks: frozen install, lint, formatting check, typecheck, unit/integration tests, production build, E2E and accessibility smoke tests. Preview deployment for review. Protect production branch where available. Deploy only after approval, verify DNS and TLS, preserve old deployment for rollback. Monitor uptime and errors if configured. Document rollback via previous deployment and revert commit. Review dependencies periodically and update résumé/content as needed.

## Tradeoffs

Static content avoids database costs and attack surface. Next.js provides routing and rendering conventions but adds migration work. Vercel is a proposed default, not a confirmed hosting choice. Optional services add privacy, cost and maintenance obligations; enable only when justified. No service credentials or deployment changes are included in this plan.
