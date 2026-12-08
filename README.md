# Planet Synergy Homes

Premium corporate website and digital platform for **Planet Synergy Homes** — a company operating across **International Trade & Export Services** and **Real Estate & Property Development**.

> Building Opportunities. Creating Possibilities.

---

## Overview

This is a production-oriented Next.js (App Router) application that includes:

- A premium, responsive public website (Home, About, Export Services, Real Estate, Projects, Insights, Contact).
- A relational PostgreSQL database (Neon) managed with Drizzle ORM.
- A secure administrative dashboard for managing enquiries, properties, projects, insights and site settings.
- Server-side form validation, spam protection and rate limiting.
- Transactional email integration (optional) and configurable WhatsApp deep links.
- SEO foundations: metadata, Open Graph, sitemap, robots, JSON-LD structured data.

---

## Technology

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Neon PostgreSQL |
| ORM | Drizzle ORM |
| Auth | JWT session cookie (`jose`) + bcrypt password hashing |
| Validation | Zod |
| Icons | lucide-react |
| Deployment | Vercel |

---

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

The site will be available at `http://localhost:3000`.
The admin dashboard is at `http://localhost:3000/admin`.

> The public site renders even before the database is configured (with empty
> states). Admin features and forms require a valid `DATABASE_URL`.

---

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real secrets.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes (admin/forms) | Neon PostgreSQL connection string (pooled; hostname includes `-pooler`). |
| `DATABASE_URL_UNPOOLED` | Optional | Neon **direct** connection string used for migrations and seeding (no `-pooler`). |
| `AUTH_SECRET` | Yes (production) | Long random string used to sign admin session tokens (32+ chars). |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public canonical URL, e.g. `https://planetsynergy.ng`. |
| `ADMIN_EMAIL` | Seed only | Initial admin email. |
| `ADMIN_PASSWORD` | Seed only | Initial admin password (change after first sign-in). |
| `ADMIN_NAME` | Seed only | Initial admin display name. |
| `EMAIL_PROVIDER_API_KEY` | Optional | Resend-compatible API key for enquiry notifications. |
| `EMAIL_FROM` | Optional | Sender address for transactional email. |
| `EMAIL_NOTIFY_TO` | Optional | Company address that receives enquiry notifications. |
| `NEXT_PUBLIC_CONTACT_*` | Optional | Default contact values (can also be set in the dashboard). |

If email credentials are absent, enquiries are still saved to the database and
the user still sees a success message; the email step is simply skipped.

---

## Database setup (Neon + Drizzle)

1. Create a Neon project and copy the connection string into `DATABASE_URL`.
2. Generate/apply the schema. Two options:

   ```bash
   # Recommended: versioned migrations
   npm run db:generate   # only needed if the schema changed
   npm run db:migrate

   # Or push the schema directly during development
   npm run db:push
   ```

3. Create the initial admin account and default settings:

   ```bash
   npm run db:seed
   ```

4. Sign in at `/admin` with `ADMIN_EMAIL` / `ADMIN_PASSWORD`, then change the
   password under **Settings → Change password**.

Useful commands:

| Command | Description |
| --- | --- |
| `npm run db:generate` | Generate SQL migrations from the schema. |
| `npm run db:migrate` | Apply pending migrations. |
| `npm run db:push` | Push the schema directly (dev convenience). |
| `npm run db:seed` | Create the admin account and seed default content. |
| `npm run db:studio` | Open Drizzle Studio. |

### Tables

`admin_users`, `enquiries`, `properties`, `property_images`, `projects`,
`project_images`, `services`, `articles`, `site_settings`, `activity_logs`.

All tables use foreign keys, indexes, timestamps and unique constraints where
appropriate. Enquiries are stored permanently and remain accessible in the
dashboard.

---

## Admin dashboard

- `/admin` — overview: enquiry counts, property/project totals, recent activity.
- `/admin/enquiries` — filter by status/type, open details, update status, add
  internal notes, schedule follow-ups, email/call/WhatsApp the enquiry.
- `/admin/properties` — create/edit/delete listings, multiple images, pricing,
  availability, publish/unpublish, feature on homepage.
- `/admin/projects` — manage estate developments, status, facilities and gallery.
- `/admin/articles` — write and publish insight articles.
- `/admin/settings` — contact details, WhatsApp number, social links, editable
  page content and admin password.

Routes under `/admin` (except the login screen) are protected by middleware and
server-side authorization. Passwords are hashed with bcrypt.

### Image handling

Property, project and article images are managed as image URLs (one per line) in
the dashboard. This keeps the app deployable on Vercel without a writable
filesystem. For direct uploads, connect an object storage provider (e.g. Neon
Object Storage / S3) and store the resulting URLs.

---

## Email & WhatsApp

- **Email:** set `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM` and `EMAIL_NOTIFY_TO`.
  Enquiry notifications are sent to the company and a confirmation to the
  visitor. Failures never block the enquiry from being saved.
- **WhatsApp:** set the WhatsApp number in **Settings** (digits only, with
  country code). Contextual deep links with prefilled messages are generated for
  the site, export services, real estate, properties and projects.

---

## SEO & performance

- Per-page metadata and canonical URLs.
- Open Graph and Twitter card metadata.
- `sitemap.xml` and `robots.txt` (admin and API excluded).
- JSON-LD for Organization, Article, Property and Project.
- Responsive images via `next/image`, lazy loading and priority hero images.
- Semantic HTML, accessible labels and a skip-to-content link.

Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs, sitemap
and structured data resolve correctly.

---

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab.
2. Import the project into Vercel.
3. Add the environment variables from `.env.example`.
4. Set the production domain (`planetsynergy.ng`) in Vercel and configure DNS —
   only when authorised to do so.
5. Run migrations against the production database (`npm run db:migrate`) and seed
   the admin account if needed.
6. Deploy.

Verify a production build locally before deploying:

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Project structure

```
src/
  app/
    (site)/            Public website (shared header/footer layout)
    admin/             Admin login + protected dashboard
    api/enquiries/     Public enquiry endpoint (validation, rate limit, email)
    sitemap.ts robots.ts manifest.ts
  components/
    site/              Header, footer, cards, hero, gallery, WhatsApp button
    admin/             Dashboard shell, forms, tables
    forms/             Enquiry form + form fields
    ui/                Buttons, container, section heading
  db/
    schema.ts          Drizzle schema
    index.ts           Neon/Drizzle client
    seed.ts            Admin + default content seed
  lib/
    auth.ts session.ts Authentication and sessions
    data.ts            Query + graceful fallback layer
    validation.ts      Zod schemas
    email.ts           Transactional email
    site.ts            Site config, navigation, taxonomies
    rate-limit.ts      In-memory rate limiter
  middleware.ts        Protects /admin
drizzle/               Generated SQL migrations
```

---

## Notes

- Contact details, mission/vision and homepage intro are configurable in the
  dashboard. No phone numbers, addresses or achievements are invented; where a
  value is not configured the UI uses neutral placeholder states.
- Only real properties and projects published by the company are shown. Empty
  states are used instead of fabricated listings.
- The application distinguishes between **facilitating** export applications and
  being a government authority that issues certificates.
