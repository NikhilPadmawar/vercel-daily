# Vercel Daily

A news site built with Next.js 16 for the Vercel Partner Certification. It uses Cache Components, Suspense streaming, Server Actions and a cookie-based paywall.

**Live:** https://vercel-daily-beta.vercel.app/

## Features

- Homepage with a breaking-news banner, hero and 6 featured articles
- Article pages with a free teaser and full content for subscribers
- Search by text and category, driven by the URL
- Subscribe / unsubscribe from the header
- Responsive layout, loading skeletons, not-found and error pages

## Routes

| Route | What it does |
| --- | --- |
| `/` | Breaking news, hero, featured articles |
| `/articles/[param]` | Article by slug or id, paywalled body, trending |
| `/search` | Search with category filter |

## Getting started

```bash
npm install
cp .env.example .env.local   # then add your bypass token
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Name | Purpose |
| --- | --- |
| `NEWS_API_URL` | Base URL of the news API |
| `NEWS_API_BYPASS_TOKEN` | Sent as `x-vercel-protection-bypass`; server only, never commit it |

## Tests

```bash
npm test           # unit tests (Vitest)
npm run test:e2e   # paywall end-to-end test (Playwright)
```

## Architecture notes

- **Cached:** shared data (featured, categories, article content) uses `'use cache'` with `cacheLife` and `cacheTag`, so the page shell is static.
- **Dynamic:** anything that reads `cookies()`, `params` or `searchParams` sits inside Suspense, so it streams in without blocking the shell.
- **Paywall:** enforced in the server component that renders the article body. Full content is never sent to a client component for non-subscribers.
- **`server-only`:** the API helper imports it so the bypass token cannot leak into client bundles.
- **Subscription:** an httpOnly cookie holds the token; Server Actions create and clear it.
- **Search:** the URL is the source of truth, with a debounced `router.replace`.

## Tech stack

Next.js 16, React, TypeScript, Tailwind CSS, Vitest, Playwright.