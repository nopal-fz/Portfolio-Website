# SKILLS.md - Skill Library, Dependencies & Prompt Workflows

Panduan skill/kemampuan, pustaka kritis, dependency table, dan prompt workflow untuk pengembangan Next.js Portfolio & Admin Panel `nopal-fz`. Dirujuk oleh `AGENTS.md` bagian 6.

---

## 1. Core Dependencies

Go-to stack saat scaffold project. Install sekaligus setelah `create-next-app`.

| Package | Purpose | Mandatory? |
|---|---|---|
| `@tailwindcss/typography` | Styling Markdown content via `prose` class | Yes |
| `react-markdown` | Render Markdown → React (public pages) | Yes |
| `rehype-highlight` | Syntax highlighting code blocks Markdown | Yes |
| `next-themes` | Light/Dark theme toggle + localStorage | Yes |
| `sonner` | Toast notifications (contact form, admin CRUD) | Yes |
| `zod` | Schema validation (admin + contact form) | Yes |
| `@hookform/resolvers` | Bridge Zod ↔ React Hook Form | Yes |
| `react-hook-form` | Form state management | Yes |
| `lucide-react` | Icon library (paired with Shadcn UI) | Yes |
| `@tanstack/react-query` | Client-side data fetch & cache (admin panel) | Yes |

### Database Option-Specific

**Ops A — Supabase:**
```
@supabase/ssr @supabase/supabase-js
```

**Ops B — SQLite + Prisma:**
```
prisma @prisma/client next-auth@beta @auth/prisma-adapter
```

### Tailwind Config Plugins

```ts
// tailwind.config.ts
plugins: [require("@tailwindcss/typography")]
```

### Tooling (Pre-bundled by create-next-app)

- ESLint + `eslint-config-next`
- Prettier (add `.prettierrc` only if custom rules needed)
- TypeScript `strict: true` (default `tsconfig.json`)

---

## 2. Skipped (YAGNI)

Why these aren't in the stack — alternatives suffice.

| Skipped | Reason | When to Add |
|---|---|---|
| Tiptap / EasyMDE (Rich Markdown editor) | `<textarea>` + live preview tab works for single admin | When multiple non-technical editors need WYSIWYG |
| Framer Motion / GSAP | Tailwind `transition`/`animate` covers basic UI feedback | When advanced page transitions or SVG morphing are designed |
| Strapi / Payload (Full CMS) | Overkill — DB-driven Prisma + simple CRUD form covers single user | When multi-tenant / editorial-team CMS is required |
| `gray-matter` / `next-mdx-remote` | For static `.mdx` blog. Not needed, content is DB-driven. | If blog/static docs section is added later |

---

## 3. Prompt Workflows (AI Agent Guides)

Prompt templates untuk berbagai task berulang saat development.

### 3.1 Scaffold New Page (Public)

```
Create a new Next.js App Router page in (public)/<route>/page.tsx.
Follow the pattern:
- Server-side by default. Mark as 'use client' ONLY if it uses useState, useEffect, event handlers, or browser APIs.
- Import types from `@/types/project`.
- Style with Tailwind utility classes and Shadcn UI primitives only. No inline CSS.
- Fetch data via Server Components (async component + Supabase/Prisma server helpers). No fetching on the landing pages using `useEffect.
- For dynamic routes: use `generateStaticParams` from the data layer.
```

### 3.2 Scaffold New Admin Page

```
Create a new admin page at admin/<feature>/page.tsx.
Follow the pattern:
- Mark as 'use client' since admin pages are interactive (forms, tables, modals).
- Use `@tanstack/react-query` for data fetching/mutation on the client.
- Use Zod schema + `react-hook-form` with `@hookform/resolvers` for form validation.
- Use Shadcn UI Form, Input, Select, Button, Dialog, Table components.
- Toast feedback with `sonner`.
- Fetch token/session check via server action before rendering.
- Redirect to /admin/login if not authenticated.
```

### 3.3 Create CRUD API Route

```
Create a new API route handler in app/api/<resource>/route.ts.
Follow this Next.js App Router convention:

- for `export async function GET`: validate input, return JSON data or error response.
- for `export async function POST`: parse body with Zod, insert to DB, return inserted data.
- for `export async function PUT` / `DELETE`: same pattern.
- Apply authentication check at the top: get session/cookie, if null → return 401.
- Use standard response shape: `{ success: true, data: ..., error: null }` or `{ success: false, error: message }`.

Use parameterized query or Supabase helpers.
No raw SQL concatenation.
```

### 3.4 Shadcn UI Setup

```
npx shadcn-ui@latest add button card dialog form input select badge textarea separator table dropdown
```

---

## 4. MCP Server Context

MCP (Model Context Protocol) servers configured in `.mcp.json`. When using Cursor / Windsurf / OpenCode with MCP, these provide:

- `@modelcontextprotocol/server-github` — Crete/update files, branches, PRs directly from chat.
- `@modelcontextprotocol/server-postgres` — Query PostgreSQL/Supabase directly.
- `@modelcontextprotocol/server-sqlite` — Query SQLite directly.

Select relevant server based on DB option.