# AGENTS.md - Developer & AI Agent Execution Guide

Guide untuk AI Agent (Claude / Cursor / Windsurf) & Developer dalam membangun/refactor website portfolio `nopal-fz`.

---

## 1. Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS + Shadcn UI + Lucide Icons
- **Database & Auth (Ringan & Fast)**:
  - **Opsi A (Default - Cloud & Zero Server)**: Supabase (PostgreSQL + Supabase Auth + Storage)
  - **Opsi B (Terpakai saat ini)**: SQLite + Prisma ORM + Auth custom (HMAC session cookie, lihat Catatan Phase 3)
- **State Management / Data Fetching**: TanStack Query (React Query) / Server Actions
- **Deployment**: Vercel

---

## 2. Directory Structure (Next.js App Router)

```
portfolio-nopal-fz/
├── app/
│   ├── page.tsx                       # Landing Page
│   ├── projects/
│   │   └── [slug]/page.tsx            # Project Detail Page
│   ├── admin/
│   │   ├── login/page.tsx             # Login CMS (di luar auth guard)
│   │   └── (panel)/                   # Route group — URL TIDAK dapat prefix /admin
│   │       ├── layout.tsx             # Auth guard + Sidebar
│   │       ├── page.tsx               # Dashboard
│   │       ├── actions.ts             # Server Actions (CRUD)
│   │       └── projects/
│   │           ├── page.tsx           # List Projects
│   │           ├── new/page.tsx       # Add Project
│   │           └── [id]/edit/page.tsx # Edit Project
│   ├── api/
│   │   └── auth/
│   │       ├── login/route.ts         # POST credentials → set cookie
│   │       └── logout/route.ts        # POST → clear cookie
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/                          # Shadcn UI base components
│   ├── public/                      # Landing page components (Hero, ProjectCard, Filter)
│   └── admin/                       # CMS components (ProjectForm, DataTable, Sidebar)
├── lib/
│   ├── supabase/                    # Supabase client/server helper
│   ├── prisma.ts                    # Prisma client (if using SQLite)
│   └── utils.ts
├── types/
│   └── project.ts                   # TypeScript Interfaces
├── prisma/                          # Schema files (if Prisma)
│   └── schema.prisma
├── PRD.md
├── AGENTS.md
├── SKILLS.md
├── .mcp.json
├── package.json
└── tailwind.config.ts
```

---

## 3. Database Schema (Prisma / Supabase Equivalent)

```prisma
model Project {
  id          String   @id @default(uuid())
  title       String
  slug        String   @unique
  category    Category // RAG_LLM, MLOPS, DATA_SCIENCE, AGENTS_BOTS
  summary     String
  content     String   // Markdown format detail
  techStack   String[] // Array of strings e.g. ["Python", "LlamaIndex"]
  githubUrl   String?
  demoUrl     String?
  featured    Boolean  @default(false)
  imageUrl    String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum Category {
  RAG_LLM
  MLOPS
  DATA_SCIENCE
  AGENTS_BOTS
}
```

---

## 4. Refactor Target & Development Roadmap

### Phase 1: Setup & Data Layer (Sprint 1) ✅
- [x] Initialize Next.js App Router + TypeScript + Tailwind CSS.
- [x] Install & configure Shadcn UI components (Button, Card, Dialog, Form, Input, Select, Badge).
- [x] Setup Database (SQLite + Prisma schema — `prisma/schema.prisma`).
- [x] Seed database dengan 6 project awal dari `PRD.md` (`npm run db:seed`).

> **Catatan Setup (Phase 1 selesai):**
> - Prisma dipin ke v6 (`prisma-client-js`) — v7 punya bug WASM validator + butuh driver adapter. Don't upgrade tanpa alasan.
> - **SQLite tidak mendukung `String[]`** → `techStack` disimpan sebagai `Json` (array string). Map ke `Project.techStack: string[]` saat query.
> - `create-next-app` scaffold di `src/` (App Router). Build & `next start` verified OK.

### Phase 2: Public Landing Page (Sprint 2) ✅
- [x] Component Hero Section + About Me.
- [x] Component Project Grid + Dynamic Category Filter Tabs.
- [x] Project Detail Modal / Dynamic Route (`/projects/[slug]`).
- [x] Contact Form with toast notifications.

> **Catatan Phase 2:**
> - lucide-react 1.x menghapus brand icons (`Github` hilang) → pakai `FolderGit`.
> - Contact form belum ada backend: compose `mailto:` + toast. Upgrade ke API/email saat Phase 4/3.
> - `params` di Next 16 berupa `Promise` (await sebelum akses).

### Phase 3: Admin Panel CMS (Sprint 3) ✅
- [x] Setup Auth system (credentials env + HMAC session cookie — tanpa NextAuth).
- [x] Admin Dashboard UI layout.
- [x] CRUD Operations untuk Projects (Server Actions + Zod + React Hook Form).
- [x] Markdown editor (textarea + live preview) untuk content project detail.

> **Catatan Phase 3:**
> - **Auth custom, bukan NextAuth**: 1 admin account via `ADMIN_USERNAME`/`ADMIN_PASSWORD` di `.env`. Session = HMAC-signed cookie (`AUTH_SECRET`), verify pakai `timingSafeEqual`. 7 hari expiry.
> - **Route structure**: `app/admin/login/` di luar guard; `app/admin/(panel)/` berisi layout + halaman terproteksi. **Route group TIDAK menambah segment URL** — jangan taruh folder `admin` sebagai route group, atau URL jadi `/projects` bukan `/admin/projects`.
> - **Cookie `secure` flag mengikuti protokol request** (`x-forwarded-proto`/URL di login route) — HTTPS di Vercel/VPS → secure; lokal http → tidak. Jangan revert ke `NODE_ENV === "production"` polos (bikin login lokal `next start` gagal) atau ke `VERCEL === "1"` (bikin cookie tidak secure di hosting HTTPS non-Vercel).
> - Server Actions pindah-halaman via `redirect()` yang melempar `NEXT_REDIRECT` — jangan swallow error ini di `try/catch` client, rethrow atau form navigasi rusak.
> - PowerShell `Move-Item` memperlakukan `[id]` sebagai wildcard — pakai `-LiteralPath` atau buat folder via tool.

### Phase 4: Polish, UI/UX Remake & Optimization (Sprint 4)

> **Analisis terakhir: 4 Aug 2026** — 33 file `.tsx` di-scan, semua komponen publik & admin diperiksa vs PRD.
> **Kesimpulan:** Core public flow berjalan (Hero → Projects → Contact). Kekurangan utama: missing sections (`#stack`, pulsing badge, context badges, impact metrics, social links Kaggle/LinkedIn, resume CTA, email-copy widget), dark/light toggle UI tidak ada, responsive & OG belum diaudit.

#### A. Section yang BELUM ada / perlu dibuat dari nol

- [ ] **4A.1 Stack Section (`#stack`)** — PRD §4A.4
  - Categorized grid: Languages & Core / Data Engineering & MLOps / AI-ML-NLP / Tools-Infrastructure.
  - ZERO progress bar (PRD larangan eksplisit).
  - Komponen: `src/components/public/stack-section.tsx`
  - Data: hardcode dulu (sesuai PRD), nanti bisa ke CMS.
  - Posisi: setelah `#projects`, sebelum `About` (atau sebelum `#contact`). Rekomendasi: setelah `#projects` karena logical flow (projects → skills → about → contact).

- [ ] **4A.2 Theme Toggle UI** — PRD §2
  - `next-themes` ThemeProvider + CSS Variables (dark/light) sudah siap di `providers.tsx` + `globals.css`.
  - Tambah `ThemeToggle` button (icon: Sun/Moon) di : Hero area (mobile header) atau <footer>. Komponen: `src/components/public/theme-toggle.tsx`.
  - Simpan preference via `next-themes` (localStorage + class strategy).

- [ ] **4A.3 Social Links Lengkap** — PRD §4A.1
  - Tambah LinkedIn, Kaggle, Email links di Hero CTA area (selain GitHub).
  - Ikon: lucide-react (LinkedIn = `Linkedin`, Kaggle = custom bukan bawaan — solusi: SVG inline atau prop icon generic).
  - Update `hero.tsx`.

#### B. Komponen ADA tapi perlu Disempurnakan

- [ ] **4B.1 Hero — Pulsing Status Badge** — PRD §4A.1
  - Saat ini: `Badge` statis "Open to Data Scientist & AI Engineer roles".
  - Target: tambahkan animasi `animate-pulse` class pada indikator titik hijau sebelum teks. (CSS pulse class built-in Tailwind).
  - Teks badge: "Available for Open Source & Project Collaboration" (sesuai PRD).

- [ ] **4B.2 Hero — Resume CTA Button** — PRD §4A.1
  - Tambahkan tombol "Download Resume" di Hero. Link ke file PDF/resume (placeholder: `#resume` atau `/resume.pdf` jika ada).
  - Tambahkan di `Hero` component.

- [ ] **4B.3 Project Card — Impact Metrics** — PRD §4A.2 & §4A.3
  - Card sekarang: title, summary, tech stack, links.
  - Tambah: metrics field (paling minimal: satu baris text "Latency: -30%" atau "Accuracy: 92%", atau array metrics).
  - 2 pilihan implementasi: (A) update schema Project + form input, atau (B) tampilkan dari content/markdown.<br>
    **Rekomendasi (ponytail):** Tampilkan dari content mode: `content.metrics: Json` tidak diperlukan. Cukup baca dari DB tapi tambahkan field `metricsText: String?` atau parse dari content. Lazy: tambah `metrics` sebagai properti markdown parsing, tapi untuk sekarang gunakan field `summary` atau content `[](metrics)` section? Mending: **tambahkan field `impactMetrics: Json`** di schema Prisma sebagai list `{label, value}` lalu render di project card sebagai chip/line kecil.
  - Karena perlu migration schema, hold sampai 4C finalize.

- [ ] **4B.4 Contact Form — Email Copy Widget** — PRD §4A.5
  - Komponen: tombol "Copy Email" di sampling contact form yang satu klik copy alamat gmail dan toast "Copied!".
  - Implementasi: `<button onClick={copyToClipboard}>` + `navigator.clipboard.writeText("...")` + toast sonner.
  - Tambahkan di `ContactForm.tsx` atau sebagai komponen `EmailCopyWidget.tsx`.

- [ ] **4B.5 Footer — Tech Stack Footprint** — PRD §4A.5
  - Footer sekarang hanya copyright `<small>© 2025 Naufal Faiz · Built with Next.js</small>`.
  - Tambahkan: "Powered by Next.js, TypeScript, Tailwind CSS, SQLite, Prisma" baris kedua. atau representasi badge kecil untuk stack website.
  - Edit `app/page.tsx` → `<footer>`.

- [ ] **4B.6 About Section — Reposisi / Integrasi** — UX Issue
  - Saat ini flow: Hero → `#projects` → About → Contact. **About di antar projects dan contacts tidak logis.**
  - Rekomendasi: pindahkan About ke **atas** `#projects`, atau gabung ke hero sebagai section mini "About + Core Domains". Atau tetap tapi dibawah sebagai "Background" setelah stack.
  - Paling aman (PRD tidak specific): pindahkan `About` langsung setelah Hero (di atas `#projects`) dengan section terpisah.
  - Edit `app/page.tsx`: urutannya **Hero → About → #projects → #stack (baru) → #contact**.

#### C. SEO & Metadata

- [ ] **4C.1 OG / Open Graph Image**
  - Buat default cover image untuk Open Graph (referensi linear/Vercel style: grid + typografi geometris, gelap).
  - File: `public/og.png` (1200x630 atau ukuran standard OG). Gunakan 1 gambar sederhana.
  - Update metadata di `app/layout.tsx`:
    ```ts
    metadata: {
      openGraph: {images: ["/og.png"]},
      twitter: {card: "summary_large_image", images: ["/og.png"]},
    }
    ```
  - Detail page `generateMetadata` sudah ada, OK.

- [ ] **4C.2 — `<sitemap.xml>` & `robots.txt`**
  - Generate sitemap via Next.js (file `app/sitemap.ts`) atau static.
  - `robots.txt` di `public/`.
  - Ponytail: static `respublic/sitemap.xml` dan `public/robots.txt` (1x ketik).

- [ ] **4C.3 — `not-found.tsx` (Custom 404)**
  - Buat `app/not-found.tsx` dengan tampilan "Project Not Found" plug_back ke home.

#### D. Responsive Audit & Layout Fix

- [ ] **4D.1 Mobile: Project Card Grid** — Layout `lg:grid-cols-3` berarti mobile/tablet sudah fluid (1 column), review ulang di 320px.
- [ ] **4D.2 Admin Panel Sidebar** — Saat mobile, sidebar memakan 40% ruang. Perlu: collapsible sidebar (hamburger) di viewport `<768px`. Implementasi dengan state `Sheet` (Shadcn Sheet component) atau sederhana CSS `hidden`/`block`.
  - Solusi ponytail: `max-md:hidden` di sidebar, tambah hamburger toggle Button di `layout.tsx` yang membuka Sheet.
- [ ] **4D.3 Admin Form (Project Form)** — Lease grid 2-kolom, berubah jadi 1 di mobile (sudah ada `sm:grid-cols-2`). Descriptive test saja.
- [ ] **4D.4 Detail Page** — `max-w-3xl` di `[slug]/page.tsx` sudah OK, tapi pastikan `img` & `pre` tidak overflow di mobile. Check `prose` kelas.

#### E. Performance & Lighthouse

- [ ] **4E.1 — Image Optimization**
  - Saat ini: tidak ada `next/image` komponen di public side. Semua text-based. Rekomendasi: pass (tidak perlu ubah apapun jika semua text-based/link saja). Check setelah stack section menampilkan logo tech (mungkin pakai `<Image>`).
- [ ] **4E.2 — Audit Lighthouse**
  - Audit performance, accessibility, SEO, best practices. Target ≥90.
  - Potensi penurunan: meta description length, color contrast (border & text color), heading hierarchy.
- [ ] **4E.3 — `/admin` Not in Lighthouse** — CMS adalah dilindungi-auth, no need verification.

#### F. Deploy & Final Prep

- [ ] **4F.1 — Deploy Vercel**
  - Push ke GitHub / import via Vercel CLI.
  - Setup env vars: `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `DATABASE_URL`.
  - Vercel proyek: SQLite tidak berfungsi di Vercel! (filesystem epemeral). **Alert: SQLite di Vercel tidak persisten.** Solusi: (A) migrate ke Supabase, atau (B) embed SQLite + Litestream, atau (C) bake project JSON publique. Rekomendasi untuk Vercel: **migrasi ke Supabase segera (Phase 4 sepisa.**
- [ ] **4F.2 — Database migration ke Supabase (opsional jika deploy)**
  - PRD sudah mencakup Supabase Auth + Storage + PostgreSQL.
  - Skenario: buat schema Supabase, import 6 project dari SQLite, switch Prisma provider, hapus `lib/session.ts` untuk Supabase Auth (JWT).
  - **Ponytail**: Kerapian ini Ops (Beyond Phase 4 scope, jadikan phase 5 terpisah). Untuk Phase 4: deploy statis dulu (tidak venden basis data SQLite), atau deploy ke Node.js VPS langsung (SQLite persisten di disk).
- [ ] **4F.3 — `.env` verify & rotate credentials**
  - Ganti `ADMIN_PASSWORD` dari `change-me-strong` ke credential kuat acak.
  - `AUTH_SECRET` generate random 32-byte hex.
- [ ] **4F.4 — Loading States & Transitions**
  - Belum ada halaman loading state (`.loading.tsx`). Buat minimal skeleton untuk enhance UX.
  - Admin pages: include `Suspense` boundaries (All public page yang SSR).

#### F. Code Quality (AI Slop Cleanup)

- [ ] **4G.1 — Hardcoded Data DRY** → Hero `skills` array export ke data-file `data/profile.ts` (shared).
- [ ] **4G.2 — Mailto redirect pain** → Change `window.location.href = mailto` to `window.open(mailto, '_blank')` in contact form.
- [ ] **4G.3 — No `any` type** → Run check `grep 'as any\|: any\]' src/`, eliminasikan jika ada.
- [ ] **4G.4 — Unused imports** → Lint check, rm unused vars.

---

### Phase 4B: DESIGN.md Token Alignment (May 2026)

> **Referensi:** `C:\Web Porto Remake\DESIGN.md` — token system dari adittya.site (Technical Minimalism).
> **Status saat ini:** Phase 1-4 selesai. Public + Admin berfungsi, tapi UI masih warisan `next-themes` + Shadcn default colors (oklch grayscale, zinc-like). DESIGN.md mendefinisikan surface-stack gelap dengan sole accent #3080ff.
> **Tujuan phase ini:** Memigrasikan seluruh public-facing UI ke token DESIGN.md tanpa merusak admin panel.

#### 4B.0: Decisions — Benturan Tokens

| Konflik | Keadaan Sekarang | DESIGN.md | Keputusan |
|---------|-----------------|-----------|-----------|
| **Light mode** | `next-themes` + `ThemeProvider` dengan `defaultTheme="system"`, CSS vars `:root` light / `.dark` dark. | DESIGN.md dark-first, TIADA spec light mode. | **Buang light mode.** Ganti `defaultTheme="dark"`, hapus block `:root` globals.css, dark jadi baseline tanpa class selector. ThemeToggle tetap ada tapi simpan `data-theme` attribute saja (future light mode bisa ditambah belakangan). |
| **Accent color** | Shadcn default primary = oklch dark gray (0.922). Pulsing dot di Hero = `bg-emerald-500`. Hover link = underline + text putih. | Sole accent = `#3080ff` (primary). HANYA untuk CTA/interaktif, <3% coverage. | Ganti primary ke `#3080ff`. Pulsing dot ganti `bg-emerald-500` → `bg-primary`. Jangan pakai blue untuk section titles, badges kategori, atau border non-interaktif. |
| **Surface stack** | Shadcn card = `card` (oklch zinc-var), border = `border` | Card = surface-container `#161b22`, border 1px `#404040`. Background utama = `#000000`. | Override `--card`, `--background`, `--border`, `--muted`, `--secondary` dengan token DESIGN.md. |
| **Typography** | `Geist` + `Geist_Mono` via `next/font/google`. `font-sans` mapping di globals.css. | `Inter` + `JetBrains Mono`. Spec weight/line-height/spacing per token. | Tukar font: import Inter (400/600/700) + JetBrains Mono (400/500), mapping ke `--font-sans` / `--font-mono`. Spec typography (display/headline-lg/dll) via Tailwind `@theme` custom `fontSize`/`lineHeight`. |
| **Rounded** | Shadcn default `--radius: 0.625rem` (10px). Card pakai `rounded-xl` via shadcn. | Card: `rounded-lg` = 1rem (16px). Button: `rounded-md` = 0.75rem (12px). Max 1rem. | Set `--radius: 1rem`, override shadcn radius scale token agar radius-md ≈ 0.75rem, radius-lg = 1rem. Card dari `rounded-xl` → `rounded-lg`. |
| **Shadow/gradient** | Hero tidak pakai shadow (OK). Card `shadow-sm` (Shadcn default). Contact form `shadow-sm`. | **ZERO shadows** kecuali modal dropdown. Card border-based only. | Hapus `shadow-sm` dari card konten stack-section, contact form. |
| **Container max-width** | Hero `max-w-5xl` (1024px → ok). | `container-max: 1024px` | Sama, tidak perlu perubahan. |
| **Header** | Belum ada sticky header. | Sticky header `backdrop-blur-sm`, bg `rgba(0,0,0,0.5)`. | Opsional — tidak diblok saat ini; bisa ditambahkan nanti jika navigasi di butuhkan. |

#### 4B.1 globals.css — CSS Variable Override

- [ ] **File:** `src/app/globals.css`
- **Hapus** blok `:root (...)` (light theme — tidak ada light mode lagi)
- **Ganti** `.dark` selectornya: semua `:root` sebagai baseline dark (no class selector). Tambah `.light` block (komentar out, placeholder gradual.)
- **Override Token DESIGN.md:**
  - `--background`: `#000000`
  - `--foreground`: `#ffffff`
  - `--card`: `#161b22` (surface-container)
  - `--popover`: `#161b22` (surface-container)
  - `--primary`: `#3080ff`
  - `--primary-container`: `#1a4d99`
  - `--secondary`: `#0a0a0a` (surface-dim)
  - `--muted`: `#161b22` (surface-container)
  - `--muted-foreground`: `#b0b0b0` (on-surface-variant)
  - `--accent`: `#161b22`
  - `--border`: `#404040` (outline-variant)
  - `--input`: `#161b22` (surface-container-low; `#0a0a0a` juga tergantung)
  - `--ring`: `#3080ff` (primary)
  - `--destructive`: `#ff6b6b`
  - `--radius`: `1rem` → overrides seluruh chadcn radius
  

  - **Shadcn chart/sidebar tokens** tetap (tidak berubah) — admin panel yang sudah functional. Sidebar tetap dark, tapi jadi tetap warna solid.

- [ ] **Typography tokens via `@theme inline`:**
  - `--font-sans: var(--font-inter)` (ganti dari `--font-geist-sans`)
  - `--font-mono: var(--font-jetbrains-mono)` (ganti dari `--font-geist-mono`)
  - Custom `fontSize` gradient untuk Tailwind:
    ```
    --text-display: 60px;
    --text-display--line-height: 68px;
    --text-display--font-weight: 700;
    --text-display--letter-spacing: -0.04em;
    
    --text-headline-lg: 40px;
    --text-headline-lg--line-height: 48px;
    --text-headline-lg--font-weight: 600;
    --text-headline-lg--letter-spacing: -0.02em;
    
    --text-headline-md: 28px;
    --text-headline-md--line-height: 36px;
    --text-headline-md--font-weight: 600;
    --text-headline-md--letter-spacing: -0.01em;
    
    --text-title-lg: 20px;
    --text-title-lg--line-height: 28px;
    --text-title-lg--font-weight: 600;
    ```
  (body-md / body-lg / label-sm nanti tersedia via Tailwind built-in `text-sm`, `text-base`, atau `text-label-sm` custom nama.)

#### 4B.2 layout.tsx — Font Swap

- [ ] **File:** `src/app/layout.tsx`
- Ganti import:
  ```
  import { Inter, JetBrains_Mono } from "next/font/google";
  
  const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400","600","700"] });
  const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400","500"] });
  ```
- Hapus `Geist` import.
  - Di `<html className>`: ganti `geistSans.variable` → `inter.variable`, `geistMono.variable` → `jetbrainsMono.variable`.

#### 4B.3 providers.tsx — Theme Default

- [ ] **File:** `src/components/providers.tsx`
- Ganti `ThemeProvider defaultTheme="system"` → `defaultTheme="dark"`.
- Keep `enableSystem` untuk theme toggle switch seperti sekarang (user bisa pilih light walaupun spec default dark).

#### 4B.4 hero.tsx — Token Alignment

- [ ] **File:** `src/components/public/hero.tsx`
- Pulsing dot: ganti `bg-emerald-500` → `bg-primary` (#3080ff). hapus juga `emerald` gelap di bg ring transisi Outer. Ganti:
  ```
  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
  <span className="relative inline-flex size-2 rounded-full bg-primary" />
  ```
- Badge status: class `bg-primary-container text-on-primary-container` atau `border-primary/20`. Sekarang `variant="secondary"` dari Shadcn — ganti ke `className="bg-[#1a4d99] text-[#b3d9ff] border-primary/20"` (primary-container + on-primary-container). Atau pakai `Badge` variant `outline` + color manual. Rekomendasi: gunakan Badge variant `outline` + custom warna `. Border-none? Tidak, border ok.
  ```
  <Badge variant="outline" className="rounded-full border-primary/20 bg-[#1a4d99] text-[#b3d9ff] px-3 py-1.5">
  ```
- CTA button: `Button asChild variant="default"` (<a>View Projects</a>) di Shadcn mapping ke `primary`. No change needed — is right (= hanya jangko CTA. Untuk "Download Resume" (<a> href="#resume">) dan "Contact Me" (<a> variant outline>): sudah ber-pattern button-secondary dari DESIGN.md (bg transparent, border primary). OK. Sebelum selesai, ganti "Download Resume" dari `variant="ghost"` menjadi `variant="outline"` — DESIGN.md mengharuskan semua CTA (termasuk secondary) memakai border.
- Title `h1`: tambah font-heading `font-[family:var(--font-inter)] tracking-[-0.04em]`, weight bold (700), size: `text-display` (via custom token) kalau ingin, atau pertahankan `text-4xl md:text-6xl font-bold`.
- Subtitle p: `text-xl md:text-2xl text-muted-foreground` → ubah `text-muted-foreground` ke `text-[var(--on-surface-variant)]` → `#b0b0b0`.
- Skill badge: sudah pakai `Badge outline font-mono` → sudah cocok (JetBrains Mono). Ubah font-mono akan ikut saat font mapping.
- Theme toggle position: reset dari di Hero ke posisi di layout (di atas container) — tapi untuk sekarang, biarkan saja di Hero (kaum posisi sticky header belum ada).

#### 4B.5 project-card.tsx — Card Token

- [ ] **File:** `src/components/public/project-card.tsx`
- Hapus `transition-shadow hover:shadow-md`. Ganti: `transition-colors duration-150 hover:bg-[#2d2d2d] hover:border-[#505050]`.   
  Sekarang Card group class jadi: `group flex flex-col transition-colors duration-150 border-border hover:bg-[#2d2d2d] hover:border-[#505050] cursor-pointer`
- Card dari `rounded-xl` persis → sekarang design rounded, shadcn `Card` menggunakan `rounded-xl` std (sampai 1rem / 1.25rem). Cadangan takjub: `rounded-lg` = 1rem when `--radius = 1rem` (mapping: `radius-lg = var(--radius)` = 1rem). Ini cocok per design — jadi pakai class `rounded-lg` di Card, atau override @electry Card di file globals.css.
- Tech stack badges: ok.
- Hover Cursor di details link: `hover:text-foreground` → `[hover:text-[#3080ff]]`.
- Context Badges (sejenis `JD Full Stack` dalam DESIGN.md): project card menggunakan `variant="secondary"` untuk kategori labelnya. Ganti ke badge-primary token: `bg-primary-container text-on-primary-container text-[#b3d9ff]/text-xs rounded-full px-2`. Model persis dari `badge-primary`.

#### 4B.6 stack-section.tsx — Warna Card

- [ ] **File:** `src/components/public/stack-section.tsx`
- Item card now: `className="rounded-xl border bg-card p-5 text-card-foreground shadow-sm"` → ubah: `className="rounded-xl border border-border bg-[#161b22] p-5 text-foreground"`.
  Hapus shadow.
- Hover: n / a (tidak interaktif)
- Badge skill: `variant="secondary"` → `className="bg-[#161b22 text-[#b0b0b0] border-border rounded-md font-mono text-xs"` (Sekarang Shadcn badge tidak dipakai untuk itu.)
- Header `h2` pakai `text-headline-md` jika mungkin.

#### 4B.7 contact-form.tsx — Warna & Border

- [ ] **File:** `src/components/public/contact-form.tsx`
- Email copy wrapper: `rounded-lg border bg-muted/40` → `rounded-lg border border-border bg-[#0a0a0a]`.
- Form box: `rounded-xl border bg-card p-6 text-card-foreground shadow-sm` → ganti jadi `rounded-lg border border-border bg-[#161b22] p-6 text-foreground`.
- Input `Input` Shadcn component akan otomatis ambil `--input` mapping yang tadi dan `--border` Jitu (penyesuaian di globals.css memberi label border kepada `#404040`).
- Button "Copy Email" di-row copy: tetap `variant="outline"`, warna primary akan terambil.
- Submit button: pakai primary (already default). Akor.

#### 4B.8 about.tsx

- [ ] **File:** `src/components/public/about.tsx`
- Houdaikung update numerum: `text-muted-foreground` akan otomatis terbasisa `--b0b0b0` (bound token). Tidak ada perubahan lain. Sudah fungsi.

#### 4B.9 project-detail-dialog.tsx (Modal)

- [ ] **File:** `src/components/public/project-detail-dialog.tsx`
- Tambah properti `backdrop-blur-sm` untuk layer: Shadcn Dialog overlay auto gelap, ditambahkan (via global CSS class).

### Phase 4C: Admin Panel Tetap

> **IMPORTANT:** Admin panel (`/admin`) tetap menggunakan Shadcn/geist defaults. Kandungan admin tidak perlu dilukis `DESIGN.md` dark first — pertahankan brand identity Shadcn di CMS (kecuali warna utama yang berubah ke #3080ff). Tdk perlu ubah tata admin secara spesifik. Mungkin setelah komponen Shadcn Card/Button di upgrade global, admin ikut petik. Jangan lakukan perubahan khusus admin.

---

### Ringkasan eksekusi Phase 4B

| # | File | Aksi | Token/Tailwind |
|---|------|------|----------------|
| 1 | `src/app/globals.css` | Ganti CSS vars full ke DESIGN.md. Hapus light root. Pisahkan basenya dark. | `--background:#000`, `--primary:#3080ff`, `--border:#404040`, dll. |
| 2 | `src/app/globals.css` | Font-face custom token (Inter + JetBrains) | `--font-sans`, `--font-mono`, custom text-* |
| 3 | `src/app/layout.tsx` | Swap font → Inter + JetBrains Mono | |
| 4 | `src/components/providers.tsx` | defaultTheme="dark" | |
| 5 | `src/components/public/hero.tsx` | Blue pulsing dot, badge #, CTA style | `bg-primary`, `bg-[#1a4d99] text-[#b3d9ff]` |
| 6 | `src/components/public/project-card.tsx` | Hapus shadow, hover → `#2d2d2d`, border `#505050`, category badge #primary | `bg-[#1a4d99] text-[#b3d9ff]` |
| 7 | `src/components/public/stack-section.tsx` | Hapus shadow, bg → surface-container, skill badge restyle | `bg-[#0a0a0a] border-[#404040]` |
| 8 | `src/components/public/contact-form.tsx` | Hapus shadow form widget, color adjustment | `bg-[#0a0a0a]`, `bg-[#161b22]` |

--- 

## 6. Current Progress (Handoff State — After Phase 5: Deploy & Migration, Aug 6 2026)

> Status: **Phase 1-4 + 4B + 4C + 4D + polish SELESAI & verified. Phase 5 (deploy + migrasi DB) SELESAI.** Site public + admin CMS lengkap, UI full DESIGN.md tokens, dark-only. **Migrasi SQLite → Supabase PostgreSQL + deploy Vercel DONE, LIVE di https://nopals-fz-portfolio.vercel.app.** Repo di GitHub `nopal-fz/Portfolio-Website`, history secret-scrubbed.

### Phase 4D: UI Simplification (Aug 2026) — SESUAI request user
> User request 4 perubahan UI. Semua dieksekusi & verified.

| # | Perubahan | File |
|---|---|---|
| 1 | **Theme toggle dihapus TOTAL** — icon hilang dari header; dep `next-themes` dihapus dari package.json + lockfile; `ThemeProvider` dilepas dari providers; sonner di-hardcode `theme="dark"`; `suppressHydrationWarning` dilepas dari layout; `.light` comment dihapus dari globals.css | `header.tsx`, `providers.tsx`, `sonner.tsx`, `layout.tsx`, `globals.css`, `package.json` (+ hapus `theme-toggle.tsx`) |
| 2 | **Skills badges hero dihapus** — hero sekarang: badge → nama → deskripsi → bio → CTA → social (motto aja, tanpa row skill chips) | `hero.tsx` |
| 3 | **Core domains dihapus, About dilebarkan** — teks full-width `max-w-2xl`, tanpa kolom list kanan | `about.tsx` |
| 4 | **Filter projects** — kode sebenarnya sudah berfungsi (verified via headless Chrome CDP: 6 cards → klik "AI & LLM" → 2 cards). Tambah defensive fix: `data-closed:pointer-events-none` di DialogOverlay supaya animasi tutup 100ms tidak intercept klik | `dialog.tsx` |

> **Catatan penting (regresi yang harus dihindari di masa depan):**
> - **PowerShell `ConvertTo-Json` + `Set-Content` korup package.json** (BOM `EF BB BF` + indent aneh) → Turbopack gagal parse ("Error parsing package.json file"). Kalau edit package.json via script, tulis ulang manual tanpa BOM, atau pakai `[System.IO.File]::WriteAllText` + `UTF8Encoding($false)`.
> - Cache Turbopack `.next/` bisa korup setelah package.json rusak → hapus `.next` sebelum retry build.
> - Build output via `2>&1 | Select-Object -Last N` terpotong misterius di Next 16 — redirect ke file (`*> build.log`) untuk lihat penuh.

### Phase 4E: Polish lanjutan (Aug 5 2026) — SESUAI request user
| # | Perubahan | File |
|---|---|---|
| 1 | **Smooth scroll** — `scroll-behavior: smooth` + `[id]{scroll-margin-top:80px}` (offset header sticky 64px) | `src/app/globals.css` |
| 2 | **About Me DIHAPUS** — flow: Hero → Projects → Stack → Contact. File `about.tsx` dihapus (bukan git repo — bisa direkonstruksi dari history kalau mau dikembalikan) | `src/app/page.tsx`, hapus `src/components/public/about.tsx` |
| 3 | **Filter hardening** — `type="button"` + `relative z-10` pada filter buttons | `src/components/public/project-grid.tsx` |
| 4 | **Logo behavior** — header jadi client component; klik logo "Naufal ." = smooth scroll top (pathname `/`) / navigate `/` (halaman lain) | `src/components/public/header.tsx` |
| 5 | **Location widget** — MapPin + `PROFILE.location` ("Sidoarjo, Indonesia") di bawah avatar, centered semua breakpoint | `src/components/public/hero.tsx` |
| 6 | **Data terpusat** — `src/data/profile.ts` BARU (displayName/navName/name/email/location/links). User edit manual: email `naufalfaiznugraha2005@gmail.com`, linkedin/kaggle asli, resume `/resume.pdf` | `src/data/profile.ts` (BARU) + `hero.tsx`, `page.tsx`, `contact-form.tsx`, `layout.tsx`, `header.tsx` |
| 7 | **Footer** — social links + `© 2026 Naufal Faiz Nugraha` (dynamic year); teks "Powered by..." DIHAPUS | `src/app/page.tsx` |
| 8 | **Sidebar active fix** — Dashboard exact `/admin`, Projects `startsWith("/admin/projects")` (sebelumnya Dashboard selalu biru) | `src/components/admin/sidebar.tsx` |
| 9 | **README.md** ditulis lengkap di root | `README.md` (BARU) |

### Security (Aug 5 2026)
- **Admin cred**: `.env` → `ADMIN_USERNAME` / `ADMIN_PASSWORD` di env (nilai jangan commit; wajib password kuat sebelum deploy publik).
- **Rate limit login**: `src/app/api/auth/login/route.ts` — 5 percobaan/60 detik/IP (in-memory Map + purge), verified 429.
- **`.gitignore`**: tambah `prisma/*.db` + `prisma/*.db-journal` (`.env*` sudah ada).
- Server Actions `guard()` isAuthed di tiap CRUD (aman). HMAC session aman (timingSafeEqual, tamper-proof). Cookie httpOnly + lax.

### Phase 5: Deploy & Migrasi Supabase (Aug 6 2026) — SELESAI
> **Status: LIVE di https://nopals-fz-portfolio.vercel.app. Repo GitHub `nopal-fz/Portfolio-Website`. Vercel + Supabase PostgreSQL.**

| # | Aksi | Detail |
|---|---|---|
| 1 | **Git init + commit + push** | Branch `main`; repo `github.com/nopal-fz/Portfolio-Website`; `.env`, `dev.db`, `build.log` tetap di-ignore |
| 2 | **Migrasi SQLite → Supabase PostgreSQL** | `prisma/schema.prisma`: `provider = "postgresql"` + `directUrl = env("DIRECT_URL")`. `techStack` tetap `Json`. `prisma db push` + seed 6 project OK (techStack JSONB intact, verified). **Zero code change** |
| 3 | **Env strategy dual URL** | Local `.env`: `DATABASE_URL` + `DIRECT_URL` = direct (port 5432). Vercel: `DATABASE_URL` = pooled (port 6543, `pgbouncer=true`), `DIRECT_URL` = direct (5432) — Prisma build pakai direct, runtime pakai pooled |
| 4 | **Deploy Vercel** | Import repo → 5 env vars (`DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`) → live |
| 5 | **Markdown revert** | `remark-breaks` di-uninstall, `@plugin typography` dihapus dari globals.css — kembali ke render markdown original. Gap paragraf = blank line (enter 2x) via prose default. **Package.json verifikasi valid** |
| 6 | **Featured checkbox fix** | `z.coerce.boolean()` → `z.string().optional().transform(v => v === "true")` di `actions.ts` — `"false"` string sebelumnya selalu jadi `true`, sekarang benar |
| 7 | **Profile photo** | `public/profile.png` (7.3MB) → `profile.jpg` 512×770 **88KB**; hero pakai `<Image>` `next/image` + `priority` + `object-cover` |
| 8 | **Cleanup & secret scrub** | `.gitignore` + `build.log`, `CLAUDE.md`, `PHASE-4C-ADITTYA-STYLE.md`, `skills-lock.json`. `git filter-repo` scrub `adminopal123` dari seluruh history + force push (4 commit rewrite → `beaaaab`) |
| 9 | **README rewrite** | English, stop-slop, env pakai placeholder, status deploy update. `AGENTS.md` redact test password |
| 10 | **Header admin fix** | Header publik (Naufal ./Projects/Stack/Contact) di-`null` saat `pathname.startsWith("/admin")` — admin panel bersih |
| 11 | **Speed Insights** | `@vercel/speed-insights` dipasang, `<SpeedInsights />` di `layout.tsx` |

**Verified production:** home 200 (hero/badge/location), detail `/projects/agentic-rag-llamaindex` 200 + konten, `/admin` 307 guard, `profile.jpg` 200. Login prod pakai Vercel env vars (beda dari lokal — 401 utk cred lokal, verified).

### Token DESIGN.md — SUDAH diterapkan
- Surface: `#000000` / `#0a0a0a` / `#161b22` / `#2d2d2d`
- Primary: `#3080ff` (sole accent, CTA only)
- On-surface: `#ffffff`, on-surface-variant: `#b0b0b0`
- Borders: `#404040` / `#505050`
- Font: Inter (display,headline,body) + JetBrains Mono (label,code)
- Radius: 1rem, zero shadow (kecuali modal), light mode dihapus (dark-first)

### File yang diubah Phase 4B & 4C
| File | Perubahan |
|---|---|
| `src/app/globals.css` | CSS vars full → DESIGN.md; hapus `:root` light + `.dark`; baseline dark di `:root`; typography tokens `text-display`/`text-headline-*`; font mapping `--font-inter`/`--font-jetbrains-mono` |
| `src/app/layout.tsx` | Font swap Geist → Inter + JetBrains Mono; pasang `<Header />` |
| `src/components/providers.tsx` | `defaultTheme="dark"` |
| `src/components/public/header.tsx` | **BARU** — sticky header: logo, nav, ThemeToggle, CTA "Contact Me" |
| `src/components/public/hero.tsx` | **2-kolom** (teks + avatar "NF" SVG), bio fact-driven, pulsing badge `bg-primary`, CTA outline, social links; ThemeToggle pindah ke Header |
| `src/components/public/project-card.tsx` | Card `rounded-lg` no shadow, hover `#2d2d2d`/`#505050`, category badge `#1a4d99`/`#b3d9ff`, "Live Demo" label |
| `src/components/public/stack-section.tsx` | Card `#161b22` border `#404040` no shadow; skill chip mono |
| `src/components/public/contact-form.tsx` | Email wrapper `#0a0a0a`; form box `#161b22` border `#404040` no shadow |
| `src/app/page.tsx` | Urutan Hero → About → Projects → Stack → Contact; contact `max-w-5xl` + email headline + source link; footer social links |
| `src/components/ui/dialog.tsx` | Overlay `bg-black/50` + `backdrop-blur-sm` + `data-closed:pointer-events-none` (shared admin+public) |
| `src/components/providers.tsx` | **4D** — ThemeProvider dilepas; tinggal QueryClientProvider + Toaster |
| `src/components/ui/sonner.tsx` | **4D** — `theme="dark"` hardcode (tanpa useTheme) |
| `src/components/public/header.tsx` | **4D** — ThemeToggle dihapus dari header |
| `src/components/public/theme-toggle.tsx` | **DIHAPUS** (4D) |

### Verified (smoke test terakhir — semua hijau)
- Build OK (`npm run build` exit 0).
- Lint: `npx eslint src` → **0 errors, 1 warning** (React Compiler note di `project-form.tsx:75` `watch()` — bukan bug). Catatan: `next lint` sudah dihapus di Next 16, pakai eslint langsung.
- Home 200: Hero (badge, h1 "Naufal Faiz", CTA, social, avatar + lokasi "Sidoarjo, Indonesia") → Projects + filter → Stack → Contact → footer "© 2026 Naufal Faiz Nugraha".
- Navbar logo "Naufal ." (`navName`); klik → smooth scroll top (home) / navigate home (detail page) — verified CDP.
- Detail page 200, `/nope` 404 custom, sitemap/robots/og.png/resume.pdf 200.
- Admin: unauth 307, login admin/**redacted** 200, rate limit 429 setelah 5x gagal, logout OK, sidebar active state benar (Dashboard vs Projects).
- Filter projects CDP: 6 → 2 cards.
- `next-themes` tidak ada di bundle; no `any` types.

### Sisa opsional setelah deploy (Aug 6 2026)
1. **Lighthouse re-run** di production (target ≥90; angka lokal terakhir: perf 86 throttled / a11y 96 / BP 100 / SEO 100).
2. **Speed Insights data** — `@vercel/speed-insights` terpasang; perlu beberapa visit sebelum data muncul di dashboard Vercel.
3. **Custom domain** (opsional) — user masih pakai `.vercel.app` bawaan; beli domain + connect di Settings → Domains untuk URL pendek.
4. **Journey timeline**: di-skip, data karir pribadi belum tersedia — jangan fabricate.

### Phase 4C (Adittya-style) — selesai sebagian (Aug 2026)
Lihat `PHASE-4C-ADITTYA-STYLE.md` untuk requirements lengkap.
- [x] **Header sticky** (`src/components/public/header.tsx`): logo, nav (Projects/Stack/Contact), CTA "Contact Me"; nav hidden di mobile (tanpa Sheet — no new dep). **4D**: ThemeToggle dihapus
- [x] **Hero 2-kolom**: teks + profile avatar (SVG "NF" placeholder, ganti foto asli nanti), bio fact-driven. **4D**: skills badges hero dihapus (motto aja)
- [x] **Contact section**: `max-w-5xl`, email headline besar "DIRECT CONTACT", link "View source code on GitHub"
- [x] **Footer**: social links GitHub/LinkedIn/Kaggle/Email
- [x] **Project card**: label "Live Demo" (render saat `demoUrl` ada)
- [ ] **SKIPPED per user**: Achievements stats, Journey timeline (data karir pribadi belum tersedia — jangan fabricate), project images di card

---

### Phase 4B: DESIGN.md Token Alignment (Rencana — SUDAH dieksekusi, lihat section 6)

> **Referensi:** `C:\Web Porto Remake\DESIGN.md` — token system adittya.site (Technical Minimalism).
> **Tujuan:** Memigrasikan seluruh public-facing UI ke token DESIGN.md (surface stack #000000/#161b22, sole accent #3080ff, Inter + JetBrains Mono, zero shadow, 1px border, rounded ≤1rem).

#### Benturan & Keputusan
| Konflik | Sekarang | DESIGN.md | Keputusan |
|---------|---------|-----------|-----------|
| Light mode | `defaultTheme="system"`, `:root` + `.dark` | Dark-first only | **Hapus light mode** → `defaultTheme="dark"`, hapus `:root` block |
| Accent | Primary = oklch gray, pulsing dot = emerald-500 | Sole accent #3080ff (CTA only) | Primary → #3080ff; pulsing dot → blue |
| Surface | Shadcn oklch zinc | #000000 / #0a0a0a / #161b22 / #2d2d2d | Override semua CSS vars ke DESIGN.md |
| Font | Geist + Geist_Mono | Inter + JetBrains Mono | Swap fonts di layout.tsx + globals.css |
| Radius | --radius: 0.625rem, Card rounded-xl | Card rounded-lg (1rem), Button rounded-md (0.75rem) | --radius: 1rem; Card → rounded-lg |
| Shadow | Card hover:shadow-md, form shadow-sm | **Zero shadow** (except modal) | Hapus shadow dari cards & forms |
| Container | max-w-5xl (1280px) | 1024px | Sudah match (max-w-5xl = 1024px) |

#### Checklist Eksekusi (per file)

- [ ] **4B.1 `src/app/globals.css`** — Ganti CSS vars full ke DESIGN.md
  - Hapus `:root` (light), ganti `.dark` → `:root` baseline dark
  - Set: `--background:#000000`, `--foreground:#fff`, `--card:#161b22`, `--popover:#161b22`, `--primary:#3080ff`, `--primary-container:#1a4d99`, `--secondary:#0a0a0a`, `--muted:#161b22`, `--muted-foreground:#b0b0b0`, `--accent:#161b22`, `--border:#404040`, `--input:#161b22`, `--ring:#3080ff`, `--destructive:#ff6b6b`, `--radius:1rem`
  - Add `@theme inline` typography tokens: `--font-sans:var(--font-inter)`, `--font-mono:var(--font-jetbrains-mono)`, custom `--text-display`, `--text-headline-lg`, `--text-headline-md`, `--text-title-lg`

- [ ] **4B.2 `src/app/layout.tsx`** — Font swap
  - Import `Inter` + `JetBrains_Mono` dari `next/font/google`
  - Variables: `--font-inter`, `--font-jetbrains-mono`
  - Hapus Geist imports

- [ ] **4B.3 `src/components/providers.tsx`** — Theme default
  - `ThemeProvider defaultTheme="dark"` (dari `"system"`). **4D**: sudah obsolete — ThemeProvider dihapus total, providers tinggal QueryClientProvider + Toaster.

- [ ] **4B.4 `src/components/public/hero.tsx`** — Blue pulsing badge & CTA
  - Pulsing dot: `bg-emerald-500` → `bg-primary` (#3080ff)
  - Status badge: `variant="secondary"` → custom `bg-[#1a4d99] text-[#b3d9ff] border-primary/20 rounded-full`
  - Resume button: `variant="ghost"` → `variant="outline"` (per DESIGN.md all CTA have border)
  - Title: add tracking-tight -0.04em, font-bold
  - Subtitle: `text-muted-foreground` → already maps to #b0b0b0

- [ ] **4B.5 `src/components/public/project-card.tsx`** — Card token
  - Hapus `transition-shadow hover:shadow-md`
  - Add `transition-colors duration-150 hover:bg-[#2d2d2d] hover:border-[#505050]`
  - Card: `rounded-xl` → `rounded-lg` (via --radius:1rem)
  - Category badge: `variant="secondary"` → `bg-[#1a4d99] text-[#b3d9ff] text-xs rounded-full px-2` (primary-container/on-primary-container)
  - Details link hover: `hover:text-foreground` → `hover:text-[#3080ff]`

- [ ] **4B.6 `src/components/public/stack-section.tsx`** — Card restyle
  - Card: `rounded-xl border bg-card p-5 text-card-foreground shadow-sm` → `rounded-xl border border-border bg-[#161b22] p-5 text-foreground` (no shadow)
  - Skill badges: `variant="secondary"` → `bg-[#161b22] text-[#b0b0b0] border-border rounded-md font-mono text-xs`
  - Header: use `text-headline-md` if available

- [ ] **4B.7 `src/components/public/contact-form.tsx`** — Form restyle
  - Email wrapper: `rounded-lg border bg-muted/40` → `rounded-lg border border-border bg-[#0a0a0a]`
  - Form box: `rounded-xl border bg-card p-6 text-card-foreground shadow-sm` → `rounded-lg border border-border bg-[#161b22] p-6 text-foreground`
  - Inputs auto-pick `--input`/`--border` from globals.css

- [ ] **4B.8 `src/components/public/about.tsx`** — No change needed (text-muted-foreground already maps)

- [ ] **4B.9 `src/components/public/project-detail-dialog.tsx`** — Modal backdrop
  - Ensure backdrop-blur-sm on overlay

#### Admin Panel
- **TIDAK disentuh** — remain Shadcn defaults (only global primary color change may bleed through)

---

## 7. Work Instructions for AI Agents / Developers

1. **Follow Pattern**: Gunakan Next.js Server Components (RSC) default untuk public pages. `'use client'` hanya pada komponen interaktif (filter, modal, form).
2. **Type Safety**: Jangan gunakan `any`. Selalu impor tipe dari `types/project.ts`.
3. **Styling**: Utamakan Tailwind utility classes dan Shadcn UI primitives.
4. **Simplification (Ponytail Rule)**: Jangan abstraksi berlebihan. Gunakan React Hook Form + Zod / Server Actions langsung.
5. **Refer to `SKILLS.md`** untuk daftar dependencies dan prompt workflow khusus. Refer to `.mcp.json` untuk MCP server configuration.