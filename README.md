# usmanrehan.com

The open-source codebase for Usman Rehan's personal website: part portfolio, part working notebook, and eventually a home for long-form writing about analytics engineering, operations, entrepreneurship, and building useful software.

The site currently includes:

- A professional profile and résumé
- Selected work and venture case studies
- A protected investor room backed by server-only data
- Search-engine metadata, sitemap, robots rules, and generated social artwork
- Security headers, signed sessions, route-level authorization, and login throttling

## Roadmap

This is an active project rather than a finished brochure. Planned additions include:

- A first-party blog with topics, feeds, and strong reading pages
- More technical and business case studies
- Project notes and experiments
- Better media, analytics, search, and content tooling
- Continued accessibility, performance, and security improvements

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Vercel-ready deployment

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before changing framework code, read the version-specific guides under `node_modules/next/dist/docs/` as required by `AGENTS.md`.

## Investor-room security

The public repository contains the portal implementation but not its confidential dataset. Configure these server-only environment variables in every deployed environment:

- `INVESTOR_ACCESS_CODE`: a randomly generated value of at least 16 characters
- `SESSION_SECRET`: a cryptographically random value of at least 32 characters
- `INVESTOR_PORTFOLIO_JSON`: confidential portal data matching the `InvestorPortfolio` type in `content/investor-portfolio.ts`

Never prefix these variables with `NEXT_PUBLIC_` or commit their values. Rotating either authentication value invalidates all existing sessions.

The application includes a best-effort per-instance login throttle. Production should additionally enforce distributed rate limiting through the hosting firewall or a shared rate-limit store.

## Checks

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## Status

Actively developed. Issues and thoughtful contributions are welcome as the site expands.
