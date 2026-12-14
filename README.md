# Professional Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Development

The redesign is being developed on `v2/2027-rebuild`. The existing React
application is preserved in [`old/`](./old/) while the Next.js App Router
application is built from the repository root.

Requirements: Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npm run test:e2e
```

The production build is a static export in `out/`, configured for AWS Amplify
Hosting in [`amplify.yml`](./amplify.yml). No production deployment or DNS
changes are made as part of local development.

The approved résumé PDF is served from
`public/resume/Alexander_Bertrand_resume.pdf`.

## Production portfolio

[alex-bertrand.com](https://alex-bertrand.com/)

## Questions

If you have any questions, please [email me.](mailto:alex.m.bertrand@gmail.com)

To see more of my work, please check out [my GitHub!](https://github.com/ambertrand)

_&copy; Alex Bertrand_
