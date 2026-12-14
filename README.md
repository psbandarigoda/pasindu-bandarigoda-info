# Pasindu Bandarigoda - Technology Strategy Advisor

Next.js site for [pasindubandarigoda.com](https://www.pasindubandarigoda.com).

## Stack

- **Next.js 15** (App Router, TypeScript, statically rendered pages)
- **Resend** - email notification when someone submits the contact form
- **Vercel KV** - stores contact form submissions in production; falls back to `data/leads.json` locally
- **Admin dashboard** - view and manage submissions at `/admin`

## Setup

```bash
cp .env.example .env.local
# Fill in the Resend key and the admin variables

npm install
npm run dev
```

Open [http://localhost:3030](http://localhost:3030). Admin dashboard: [http://localhost:3030/admin](http://localhost:3030/admin).

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Production URL used for canonical links, sitemap and structured data |
| `NEXT_PUBLIC_OWNER_EMAIL` | Optional public contact address (defaults to the current Gmail address) |
| `RESEND_API_KEY` | Resend API key for enquiry emails |
| `RESEND_FROM` | Verified sender address in Resend |
| `NOTIFY_EMAIL` | Where enquiry notifications are sent |
| `ADMIN_USERNAME` | Admin dashboard username |
| `ADMIN_PASSWORD` | Admin dashboard password |
| `AUTH_SECRET` | Secret for signing admin sessions, at least 32 characters |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Vercel KV connection (added automatically by Vercel) |

The admin dashboard is disabled until `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `AUTH_SECRET` are all set. There are no
built-in credentials.

## Project structure

- `app/(site)/` - public pages sharing the header and footer: home, about, expertise, track record, ventures,
  research, insights, connect and privacy
- `app/admin`, `app/api` - admin dashboard and API routes
- `lib/` - site content and configuration (`brand.ts`, `expertise.ts`, `frameworks.ts`, `track-record.ts`,
  `ventures.ts`, `research.ts`, `insights.ts`, `contact.ts`) and structured data
- `components/` - shared components; `components/diagrams/` holds the framework diagrams
- `styles/` - design tokens (`tokens.css`), base styles, components, diagrams and article styles

Published articles are registered in `lib/insights.ts`. Topics that are not yet written stay in `draftTopics` and
are never shown on the site.

## Deploy

Deployed on Vercel from `main`. Without Vercel KV, submissions are written to `/tmp` on serverless hosts and will
not persist.
