# Voce AI

**Customer Feedback Intelligence Platform**

Customer feedback intelligence dashboard for sentiment, topic exploration and actionable insight workflows.

Voce AI is a portfolio SaaS prototype focused on customer experience teams and small businesses that need a clearer way to understand what customers are saying across reviews and survey-style feedback.

<p align="center">
  <a href="https://voce-ai-one.vercel.app/">Live Demo</a>
  ·
  <a href="#run-locally">Run locally</a>
  ·
  <a href="https://github.com/marvin1604">Author</a>
</p>

## Overview

Customer feedback is often scattered across review platforms, CSV exports and manual notes. Voce AI brings that feedback into a dashboard experience where users can inspect high-level metrics, drill into individual reviews, compare topics and review insight evidence.

The current application is a front-end MVP built with demo data. It includes a polished dashboard flow and a drafted Prisma data model, but it does not yet connect to a production database, authentication provider or live AI pipeline.

<p align="center">
  <img src="./public/screenshots/overview.png" alt="Voce AI overview dashboard" width="100%" />
</p>

## Screenshots

| Overview | Topics | Imports |
|---|---|---|
| <img src="./public/screenshots/overview.png" alt="Overview dashboard with customer feedback metrics" /> | <img src="./public/screenshots/topics.png" alt="Topics dashboard with topic trends and evidence" /> | <img src="./public/screenshots/imports.png" alt="CSV import prototype screen" /> |

## Architecture

The application is organized by feature, with reusable UI components, shared layout primitives and local demo data separated from presentation logic.
Planned backend integration will use Next.js Route Handlers, PostgreSQL and Prisma.

## Implemented

- Responsive dashboard shell with desktop sidebar and mobile navigation
- Overview page with demo KPIs, sentiment distribution, topic summary and priority insight evidence
- Reviews page with text search, source and sentiment filters, sorted review list and detail panel
- Topics page with sortable topic summaries, trend counts and supporting review evidence
- Insights page with demo insight cards, review actions and detail panel
- Imports page prototype with CSV upload flow, mapping, validation, processing and completion states
- Shared UI components for buttons, cards, selects, badges and page layout
- Demo review dataset loaded from local JSON
- Prisma schema draft for organizations, users, memberships, imports, reviews, analyses, topics and insights

## Not Implemented Yet

- Authentication and user sessions
- Supabase project configuration or Supabase client integration
- Prisma Client installation, migrations or runtime database access
- Next.js Route Handlers or backend API endpoints
- Real CSV parsing, persistence or server-side import processing
- Live sentiment analysis, topic detection or AI-generated insights
- Zod validation as a direct application dependency
- Production deployment configuration

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS 4
- **Icons:** lucide-react
- **Data model:** Prisma schema targeting PostgreSQL
- **Demo data:** Local JSON and CSV fixtures

Planned technologies include Supabase/PostgreSQL, Prisma Client, server-side validation and AI analysis services. They are part of the roadmap, not the current runtime.

## Project Structure

```text
src/
  app/                  Next.js app entrypoints
  components/           Shared dashboard and UI components
  features/             Overview, reviews, topics, insights and imports screens
  lib/                  Demo review data helpers
  styles/               Tailwind theme tokens
data/                   Demo reviews and expected analysis labels
docs/                   UX and data model notes
prisma/                 Draft database schema
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

Useful checks:

```bash
npm run lint
npm run build
```

## Environment Variables

The current app runs with local demo data. The only environment variable referenced in the repository is the Prisma datasource URL:

```env
DATABASE_URL=
```

Create `.env.local` from `.env.example` when database work begins. Environment files are ignored by git through `.env*`.

## Roadmap

- [x] Dashboard layout and navigation
- [x] Overview dashboard with demo data
- [x] Reviews list, filters and detail panel
- [x] Topics summary and evidence views
- [x] Insights UI with demo evidence
- [x] Imports flow prototype
- [x] Prisma data model draft
- [x] Public screenshots captured from the real UI
- [ ] Install and configure Prisma Client
- [ ] Add Supabase/PostgreSQL runtime integration
- [ ] Implement authentication and organization workspaces
- [ ] Add backend route handlers for imports and reviews
- [ ] Parse, validate and persist CSV uploads
- [ ] Replace expected demo labels with real AI analysis
- [ ] Generate insight records from analyzed reviews
- [ ] Deploy a production demo

## Author

**Walter Rodriguez**

- [Portfolio](https://marvin1604-portafolio.netlify.app/)
- [LinkedIn](https://www.linkedin.com/in/walter-rodriguez-sanchez/)
- [GitHub](https://github.com/marvin1604)
