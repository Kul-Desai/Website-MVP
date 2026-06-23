# Good Idea Solar Website

Marketing website for Good Idea Solar, a farmer-first solar developer. Built with Next.js App Router, TypeScript, Tailwind CSS v4, local content files, and a server-side Resend contact handler.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment

Copy `.env.example` to `.env.local` for local development:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=info@goodideasolar.com
NEXT_PUBLIC_MAPBOX_TOKEN=
```

The site builds without `RESEND_API_KEY` or `NEXT_PUBLIC_MAPBOX_TOKEN`. Without Resend, the contact form tells visitors to email `info@goodideasolar.com` directly. Without Mapbox/project coordinates, the Projects page renders a static location fallback.

## Commands

```bash
npm run dev
npm run build
npm run lint
npx tsc --noEmit
npm start
```

## Content

Public copy and project data come from `Good_Idea_Solar_Codex_SPEC.md` and the top-level `brand/` documents. Do not add phone numbers, fabricated stats, landowner names, parcel addresses, revenue, or financial projections.

## Deploy

Deploy target is Vercel. Configure production environment variables in Vercel, then run `npm run build` before release.
