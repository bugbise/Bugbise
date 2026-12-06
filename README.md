# BUGBISE — Ideas Beyond Tomorrow

Premium full-stack company website for BUGBISE, combining growth marketing, creative services, technology, AI, automation and product development in one brand experience.

## What is included

- Growth / Innovation mode switch with distinct hero messaging, services, CTA language and featured work.
- Responsive dark editorial design system using BUGBISE black, white and gold palette.
- Public routes for home, services, work, case studies, products, product detail, journal listing and journal detail.
- Lead-generation form with server validation, mode/source capture, database persistence and admin inbox.
- Role-gated admin workspace. External admin sign-in is currently disabled.
- Drizzle schema for users, leads, services, products, projects, testimonials, blog posts, media, settings and audit logs.
- Idempotent seed script with clearly marked demo/placeholder content.
- SEO metadata, robots.txt, sitemap.xml, semantic layout, accessible labels and reduced-motion support.

## Supported platform note

The application uses **MySQL/TiDB + Drizzle + tRPC** for its database and API stack.

## Local development

The repository is organized as npm workspaces (`frontend/`, `backend/`) with shared types/constants in `shared/`.

```bash
npm install
npm run dev
```

- **Frontend (Vite):** http://localhost:5173/ (proxies `/api` and `/manus-storage` to backend)
- **Backend (Express + tRPC):** http://localhost:3000/

## Database

The project uses the optional `DATABASE_URL` environment variable (falling back to in-memory storage in local development when unset).

```bash
npm run db:push
```

The checked-in schema is in `backend/drizzle/schema.ts`. The current database includes tables for users, leads, services, products, projects, testimonials, blog posts, media, settings and audit logs.

To seed demo content after a fresh database setup:

```bash
npm run seed
```

The seed is idempotent: each content group is inserted only when its table is empty.

## Authentication and admin access

External sign-in is disabled. The admin workspace accepts only a previously issued valid session cookie; this project currently has no sign-in flow. Public visitors can continue to submit inquiries.

Open `/admin` to access the private workspace. The admin interface includes dashboard metrics, recent inquiries and content-health indicators. Lead statuses are represented as `NEW`, `CONTACTED`, `QUALIFIED`, `PROPOSAL`, `WON` and `LOST`.

## API surface

The current tRPC router includes:

- `auth.me`
- `auth.logout`
- `leads.create` — public, validated lead submission
- `leads.list` — admin only
- `leads.updateStatus` — admin only

Server-side secrets belong in environment variables. Do not commit `.env` files.

## Deployment

Deploy the built Node application with your hosting provider and configure its database environment. Before production launch:

1. Replace demo imagery and editorial copy.
2. Set the canonical production domain in `sitemap.xml`.
3. Add a transactional email integration for lead notifications if needed.
4. Configure persistent storage before enabling media uploads; local uploads are stored on disk.
5. Add and verify a new admin sign-in provider before enabling production admin access.
6. Run the production build and verify `/`, `/services`, `/work`, `/products`, `/blog`, `/admin` and lead submission on mobile and desktop.

## Brand direction

BUGBISE is intentionally presented as one company with two connected powers:

- **Growth:** Build your brand. Grow your business.
- **Innovation:** Turn ideas into products.

The official BUGBISE emblem and wordmark assets (light, dark, horizontal nav, stacked, favicon and OG card) are stored in `frontend/public/` and rendered via `frontend/src/components/BrandLogo.tsx`.
