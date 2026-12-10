# Portfolio V2 — Design system

## Direction

Original Option A: warm modern professional. Calm, welcoming, technically credible. Do not introduce terracotta as a primary accent. Use natural photography, restrained decoration, generous whitespace and consistent hierarchy.

## Color tokens

| Semantic token   | Light    | Dark (proposed) |
|------------------|----------|-----------------|
| background       | \#FAF9F6 | \#17241F        |
| surface-muted    | \#EAEFE8 | \#263A30        |
| surface          | \#FFFFFF | \#203029        |
| accent           | \#426B59 | \#A6C9B3        |
| accent-deep      | \#233D35 | \#A6C9B3        |
| foreground       | \#202824 | \#F1F3ED        |
| muted-foreground | \#626D65 | \#B2C0B6        |
| border           | \#DFE5DD | \#405347        |
| on-accent        | \#FFFFFF | \#17241F        |

Use semantic CSS variables mapped to Tailwind and shadcn/ui. Decorative borders may be subtle; interactive boundaries and focus indicators must meet applicable contrast requirements. Validate all actual color pairs, including hover, disabled, error and dark states. Suggested error text: \#A12B2B on light and \#FFB4AB on dark. Never rely on color alone.

## Typography

Manrope for headings (600–800), Inter for body (400–600), JetBrains Mono for code and occasional technical labels. Load optimized font subsets with fallbacks. Use rem units and fluid heading sizes.

| Role       | Size                     | Line height |
|------------|--------------------------|-------------|
| Hero       | clamp(2.5rem, 5vw, 4rem) | 1.1         |
| H1         | 2.5–3rem                 | 1.15        |
| H2         | 1.75–2.25rem             | 1.2         |
| H3         | 1.25–1.5rem              | 1.35        |
| Body       | 1rem                     | 1.65        |
| Supporting | .875rem                  | 1.5         |
| Eyebrow    | .75rem                   | 1.5         |

Keep article prose around 65–75 characters per line. Avoid excessive uppercase and tiny text.

## Layout

Use a 4px spacing base: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px. Container max width 1200px; article max width 760px. Horizontal gutters 20px mobile, 32px tablet, 48px desktop. Section spacing 48px mobile and 80px desktop. Cards radius 12px, buttons 8px, portrait arched top with 16px bottom corners. Prefer borders to heavy shadows.

Breakpoints: 640px, 768px, 1024px, 1280px. Below 768px stack hero text and portrait; use one-column projects. At 768px+ use two-column projects and hero where content fits. Expertise cards: one column on narrow screens, two on tablet, three on desktop. Never hide essential navigation; provide accessible mobile menu.

## Homepage composition

Header → hero (text left, portrait right) → sage credibility strip → selected work cards → career timeline → expertise grid → personal section → writing preview → contact CTA → footer. On mobile keep introduction and primary CTA ahead of portrait. Use real screenshots or clearly labeled conceptual diagrams.

## Components and states

- Header: logo, active route, desktop navigation, mobile menu, résumé button, theme control.
- Button: primary forest fill, secondary outlined, tertiary text; default/hover/focus/pressed/disabled/loading states. Minimum preferred touch target 44px.
- Project card: image, category/status, title, summary, technology tags, clear link. No nested interactive controls.
- Timeline: semantic list, company, role, dates, contribution summary.
- Skill card: icon, category, technologies, practical context; no proficiency bars.
- Article card: title, summary, publication date, reading time.
- Form: persistent labels, help text, inline errors, pending and success states; announce status via live region.
- Theme toggle: accessible name and state, keyboard support.
- Footer: navigation, verified social links, privacy, copyright.
- Empty/error/404 states: actionable plain language.

## Photography and graphics

Use owner-provided natural-light portrait, neutral clothing and uncluttered background. Portrait ratio 4:5, project imagery 16:9 or 4:3 consistently. Use responsive images, explicit dimensions, descriptive alt text where informative and empty alt for decoration. Architecture diagrams need text equivalents. Do not publish confidential assets.

## Motion and accessibility

Use 150–250ms transitions for opacity, color and small transforms. Avoid scroll hijacking, autoplay and typing effects. Honor prefers-reduced-motion. Provide skip link, logical focus order, visible focus ring, semantic landmarks, keyboard-operable menus and filters, and accessible form feedback. Verify at 200% zoom and 320px width. WCAG 2.2 AA is the target; automated tests supplement manual review.

## Design review checklist

- Sage palette and typography consistent in both themes.
- Hero hierarchy and CTA clear on mobile and desktop.
- All component states reviewed, including long titles and missing images.
- Contrast and keyboard behavior verified.
- Actual portrait and project assets approved.
- No decorative elements compete with professional content.
