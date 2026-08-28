# MailRend — Liquid Studio

MailRend is a SaaS-grade studio for building **email templates with Liquid**. It pairs your JSON payloads with Liquid templates, validates them in real time, and streams production-ready HTML straight to marketing ops.

No black boxes, no dedicated servers — the Liquid interpreter runs on the client, so you never wait on a server round trip or expose customer data.

## What it does

- **Structure your data** — Paste JSON, sync a CMS, or call the API. It's validated and prettified instantly.
- **Compose in Liquid** — Autocompletion for objects, filters, and loops without leaving the browser.
- **Ship production HTML** — Export, preview, and QA directly inside the dashboard with brand-safe defaults.

Every compile highlights schema mismatches, shows render timing, and keeps your HTML export, preview, and QA checklist aligned. Plug the output into any ESP or download it straight from the dashboard.

## Features

- Live JSON + Liquid editors with **autosave** in the browser
- Pixel-perfect preview alongside the rendered HTML code
- Inline error messaging with context on the failing tag or filter
- One-click exports that produce shareable HTML bundles — no build steps
- Serverless **render API** with per-client rate limiting (60 req / 60s, token-bucket)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page explains the pipeline; the live editor lives at [`/dashboard`](http://localhost:3000/dashboard).

## Render API

`POST` to `/api/render` with a JSON body:

```json
{
  "template": "<h1>Welcome, {{ user.first_name }}.</h1>",
  "data": { "user": { "first_name": "Nova" } }
}
```

The response includes the rendered `html` plus `meta` with timing and rate-limit info. Rate limiting is keyed per client IP (60 requests per 60-second window); excess requests return `429` with a `Retry-After` header.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- [LiquidJS](https://github.com/harttle/liquidjs) — Liquid templating engine
- Tailwind CSS, Radix UI, lucide-react

## Scripts

```bash
npm run dev    # start the development server
npm run build  # production build
npm run start  # serve the production build
npm run lint   # run ESLint
```

## License

Private project.