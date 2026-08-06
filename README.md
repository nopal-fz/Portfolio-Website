# Naufal Faiz Nugraha — Portfolio

Personal portfolio for Naufal Faiz Nugraha, an AI engineer working on Agentic RAG, LLM applications, MLOps, and data science. Dark-first design, minimal UI.

## Tech Stack

| Category | Tech | Role |
|---|---|---|
| Framework | Next.js 16 (App Router) | Server Components, Server Actions, Turbopack |
| Language | TypeScript (strict) | Type safety across the app |
| Styling | Tailwind CSS v4 | Utility-first, dark-first tokens |
| UI | Shadcn UI + Lucide Icons | Accessible components |
| Database | PostgreSQL (Supabase) | Production data, Prisma ORM v6 |
| Auth | Custom HMAC-SHA256 | Cookie-based session, no external auth dep |
| Validation | Zod + React Hook Form | Client and server input validation |
| Markdown | React Markdown + Highlight.js | Project detail rendering with syntax highlighting |
| Notifications | Sonner | Toast notifications |

## Features

### Public site
- Hero with availability badge, bio, resume CTA, location, social links
- Project grid with instant category filter (All, RAG & LLM, MLOps, Data Science, Agents & Bots)
- Project detail pages at `/projects/[slug]` with markdown rendering
- Tech stack section, contact form, SEO metadata, sitemap, robots.txt, custom 404

### Admin CMS (`/admin`)
- Login guarded by HMAC-signed cookie, timing-safe comparison
- Rate limited login: 5 attempts per 60 seconds per IP
- Full CRUD for projects via Server Actions
- Live markdown preview in the editor
- Protected routes redirect unauthenticated users to `/admin/login`

## Directory Structure

```text
├── prisma/               # Prisma schema and seed script
├── public/               # Static assets (resume.pdf, og.png, robots.txt, profile.jpg)
├── src/
│   ├── app/              # App Router: public pages, admin, API routes
│   ├── components/       # UI components (admin, public, ui)
│   ├── data/             # Static profile data (profile.ts)
│   ├── lib/              # Auth, DB client, project mapper, rate limit
│   └── types/            # TypeScript definitions
├── .env                  # Local environment variables (gitignored)
├── package.json
└── README.md
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` at the project root:
   ```env
   DATABASE_URL="<database-connection-string>"
   DIRECT_URL="<direct-database-connection-string>"
   ADMIN_USERNAME="<admin-username>"
   ADMIN_PASSWORD="<strong-password>"
   AUTH_SECRET="<64-char-hex-string>"
   ```

   Generate `AUTH_SECRET`:
   ```bash
   openssl rand -hex 32
   ```

3. Sync the schema and seed data:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. Run the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

5. Production build:
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

| Variable | Purpose | Notes |
|---|---|---|
| `DATABASE_URL` | Database connection string | Local dev: SQLite file. Production: Supabase pooled connection |
| `DIRECT_URL` | Direct connection for Prisma CLI | Required for PostgreSQL provider on Vercel builds |
| `ADMIN_USERNAME` | Admin panel login | Keep this secret |
| `ADMIN_PASSWORD` | Admin panel password | Use a strong password. Never commit it |
| `AUTH_SECRET` | HMAC key for session signing | 64-char hex, random |

Next.js inlines `process.env` at build time. After changing `.env`, rebuild before testing.

## Deployment

Deployed on Vercel with Supabase PostgreSQL. The Prisma schema uses `provider = "postgresql"` with a `directUrl` for build-time migrations.

Vercel env vars:
- `DATABASE_URL`: Supabase pooled connection (port 6543)
- `DIRECT_URL`: Supabase direct connection (port 5432)
- `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`: same values as local

Set these in Project → Settings → Environment Variables, then redeploy.

## Technical Notes

- Prisma pinned to v6. Do not upgrade to v7.
- `techStack` is stored as `Json` and cast to `string[]` in `src/lib/project.ts`.
- Session cookie is `httpOnly`, `sameSite: lax`. The `secure` flag follows the request protocol (`x-forwarded-proto`).
- Run `npx eslint src` to check code quality.
- Never edit `package.json` with PowerShell `ConvertTo-Json` + `Set-Content`. It corrupts the encoding (BOM).

## Status

Public site and admin CMS are complete and deployed. Live at https://nopals-fz-portfolio.vercel.app.
