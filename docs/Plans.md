# Portfolio V2 — Implementation plan

## Working agreement

Read Product.md, DesignSystem.md and Architecture.md before coding. Work on `v2/portfolio-redesign`; preserve existing site and history. Make small reviewable commits. Do not publish unapproved content, invent professional metrics or change DNS without approval. Use the existing package manager if suitable, otherwise select one and document the decision. Estimates assume focused solo development; content approvals may extend the schedule.

## Phase 0 — Discovery (day 1)

- [ ] Audit existing repository, dependencies, routes, assets, deployment and DNS.
- [ ] Inventory reusable content and identify obsolete or confidential material.
- [ ] Confirm portrait, résumé, contact details, employment history and case study permissions.
- [ ] Record existing URLs and baseline performance/accessibility where measurable.
- [ ] Create branch and preserve production rollback reference.

Exit: inventory, migration decisions and content gaps documented. No production changes.

## Phase 1 — Foundation (days 2–4)

- [ ] Initialize Next.js App Router, TypeScript strict mode and Tailwind.
- [ ] Establish directory structure, scripts, lockfile and .env.example.
- [ ] Configure ESLint, Prettier, Vitest, React Testing Library and Playwright.
- [ ] Add CI checks and preview deployment.
- [ ] Implement semantic sage tokens, fonts, responsive container and theme provider.
- [ ] Build accessible shared buttons, cards, navigation and footer.

Exit: preview builds successfully; lint, typecheck and smoke tests pass; both themes render without flash.

## Phase 2 — Core pages (days 5–10)

- [ ] Build homepage hero, credibility strip, featured work, experience, expertise, personal section and contact CTA.
- [ ] Add owner-approved portrait with responsive optimization.
- [ ] Build About and Experience pages using verified data.
- [ ] Build HTML résumé and approved PDF download.
- [ ] Implement responsive navigation, active route and mobile menu.
- [ ] Add contact links and custom 404.

Exit: all P0 shell routes work on mobile and desktop; keyboard navigation and résumé download verified.

## Phase 3 — Projects and writing (days 11–17)

- [ ] Configure local MDX, metadata validation and draft handling.
- [ ] Implement project index, case study template and optional category filters.
- [ ] Prepare at least two approved professional case studies with accurate role attribution.
- [ ] Add approved diagrams/screenshots and text equivalents.
- [ ] Build writing index and article template, code highlighting and metadata.
- [ ] Publish two or three articles if ready; otherwise hide Writing navigation.
- [ ] Label unfinished personal products accurately or omit them.

Exit: unique URLs, valid metadata, no draft leakage, no confidential content and no empty public sections.

## Phase 4 — Integrations and discoverability (days 18–22)

- [ ] Implement contact route, Zod validation, provider adapter and abuse protection if approved.
- [ ] Test provider failures, malformed input, rate limits and duplicate submissions.
- [ ] Configure optional PostHog and Sentry with privacy safeguards.
- [ ] Write privacy page reflecting actual behavior.
- [ ] Add canonical metadata, social previews, structured data, sitemap and robots.
- [ ] Implement redirects from existing changed URLs.

Exit: integration tests pass; no secrets or sensitive payloads exposed; optional services can be disabled safely.

## Phase 5 — QA and release (days 23–28)

- [ ] Run unit, integration, E2E, lint, typecheck and production build.
- [ ] Test mobile, tablet and desktop; Chromium, Firefox and WebKit where practical.
- [ ] Verify keyboard, screen reader basics, contrast, 200% zoom and reduced motion.
- [ ] Run Lighthouse on production-like preview; investigate regressions.
- [ ] Verify all links, résumé, metadata, redirects, 404 and contact behavior.
- [ ] Review content, privacy and case study permissions with owner.
- [ ] Obtain approval for deployment and DNS changes if needed.
- [ ] Deploy, verify TLS, canonical domain, sitemap and key user journeys.
- [ ] Record release tag, rollback procedure and known issues.

Exit: P0 acceptance criteria met; no critical accessibility/security defects; owner approves launch. Optional P1 features may be deferred explicitly.

## Dependencies

Discovery → foundation → core pages → content → integrations → QA → launch. Content writing and photo preparation can run in parallel with engineering. Contact provider and analytics require separate account/configuration approval. DNS cutover depends on verified preview and rollback readiness.

## Definition of done for every task

Acceptance criteria met; responsive and accessible behavior verified; relevant tests added; lint/typecheck pass; no secrets or unsupported claims; documentation updated; changes reviewed in preview where applicable.

## Suggested commit sequence

1.  chore: initialize portfolio v2 foundation
2.  feat: implement sage design tokens and shared layout
3.  feat: build homepage and professional pages
4.  feat: add project case studies and MDX content
5.  feat: add writing and resume experience
6.  feat: implement approved contact and observability integrations
7.  feat: add SEO metadata and redirects
8.  test: complete accessibility and release checks

## Post-launch backlog

- Add Running Shoe Analytics when substantive progress is available.
- Add technical articles and optional engineering playground.
- Consider running page, colophon, RSS and open-source page.
- Review analytics only if enabled; update content based on meaningful feedback.
- Keep dependencies, résumé and project status current.

## Risks and mitigations

Content permissions: anonymize or omit. Missing assets: use local development placeholders only; do not publish them. Scope creep: launch P0 first. Provider cost/privacy: defer optional integrations. SEO regression: preserve redirects and canonical URLs. Deployment failure: retain previous production deployment. Timeline is an estimate, not a commitment.
