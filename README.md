# Naufal Faiz Nugraha — Portfolio & AI Engineering Hub

Portfolio pribadi dan hub rekayasa AI milik **Naufal Faiz Nugraha**, berfokus pada pengembangan *Agentic RAG*, *LLM Applications*, *MLOps*, dan *Data Science*. Dibangun dengan teknologi modern berperforma tinggi dan berfokus pada desain minimalis dark-mode.

---

## Tech Stack

| Kategori | Teknologi | Deskripsi |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server Components, Server Actions, Turbopack |
| **Bahasa** | TypeScript (Strict) | Type safety penuh di seluruh lapisan aplikasi |
| **Styling** | Tailwind CSS v4 | Styling modern, utility-first, performa tinggi |
| **UI Components** | Shadcn UI & Lucide Icons | Komponen aksesibel dengan ikon vektor SVG |
| **Database** | SQLite + Prisma v6 | ORM tangguh (WASM bug di v7 dihindari) |
| **Autentikasi** | Custom HMAC-SHA256 | Keamanan mandiri tanpa dependensi auth eksternal |
| **Validasi** | Zod & React Hook Form | Validasi input form client/server yang ketat |
| **Markdown** | React Markdown + Highlight.js | Rendering artikel & studi kasus dengan syntax highlighting |
| **Notifikasi** | Sonner | Toast notification elegan |

---

## Fitur Utama

### 1. Sisi Publik (Public Visitors)
- **Hero Section**: Badge aktif, judul profesi, bio ringkas, CTA (View Projects, Contact Me, Resume), serta informasi lokasi (*Sidoarjo, Indonesia*).
- **Interactive Project Grid**: Filter kategori instan (`ALL`, `RAG & LLM`, `MLOps`, `Data Science`, `Agents & Bots`) dengan transisi halus.
- **Project Detail Page (`/projects/[slug]`)**: Studi kasus mendalam menggunakan render markdown yang aman (tanpa raw HTML).
- **Stack Section**: Menampilkan keahlian di bidang AI/ML, Backend, dan Data Engineering.
- **Contact Form**: Formulir kontak interaktif langsung terintegrasi dengan penanganan state.
- **SEO Optimal**: Metadata lengkap, `sitemap.ts`, `robots.txt`, custom `og.png`, dan halaman 404 kustom.

### 2. Admin CMS (Protected Panel)
- **Autentikasi Aman**: Login berbasis cookie httpOnly dengan penandatanganan HMAC-SHA256 dan perlindungan timing-safe.
- **Rate Limiting Login**: Proteksi terhadap *brute-force* (maksimal 5 percobaan per 60 detik per IP, otomatis di-purge dari memori).
- **Dashboard & CRUD Proyek**: Manajemen data proyek lengkap (tambah, edit, hapus) menggunakan Prisma ORM.
- **Live Markdown Editor**: Editor penulisan studi kasus dengan pratinjau langsung (*live preview*).

---

## Struktur Direktori

```text
C:\Web Porto Remake\
├── prisma/               # Skema database SQLite dan file seed
├── public/               # Aset statis (resume.pdf, og.png, robots.txt)
├── src/
│   ├── app/              # App Router (halaman publik, admin, API routes)
│   ├── components/       # Komponen UI (admin, public,ui)
│   ├── data/             # Data statis profil (`profile.ts`)
│   ├── lib/              # Helper utilities (auth, db, project mapper, rate-limit)
│   └── types/            # Definisi tipe TypeScript
├── .env                  # Variabel lingkungan (lokal)
├── package.json          # Dependensi dan skrip npm
└── README.md             # Dokumentasi proyek
```

---

## Setup & Instalasi Lokal

1. **Clone & Masuk Direktori**:
   ```bash
   cd "C:\Web Porto Remake"
   ```

2. **Instal Dependensi**:
   ```bash
   npm install
   ```

3. **Konfigurasi `.env`**:
   Pastikan file `.env` tersedia di root proyek dengan isi dasar:
   ```env
   DATABASE_URL="file:./dev.db"
   ADMIN_USERNAME="admin"
   ADMIN_PASSWORD="REDACTED"
   AUTH_SECRET="<64-hex-string>"
   ```

4. **Inisialisasi Database & Seed**:
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

5. **Jalankan Mode Development**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

6. **Build & Jalankan Production Preview**:
   ```bash
   npm run build
   npm start
   ```

---

## Konfigurasi Environment (`.env`)

| Variabel | Keterangan | Status / Catatan |
|---|---|---|
| `DATABASE_URL` | Koneksi database SQLite | `file:./dev.db` (Lokal) |
| `ADMIN_USERNAME` | Username login admin | Default: `admin` |
| `ADMIN_PASSWORD` | Password login admin | Default: `REDACTED` (**Wajib diganti sebelum rilis publik**) |
| `AUTH_SECRET` | Kunci rahasia HMAC | String 64-hex untuk tanda tangan token session |

> **Catatan Penting**: Next.js meng-inline variabel `process.env` saat proses build. Jika Anda mengubah file `.env`, wajib menjalankan ulang `npm run build` agar perubahan terbaca sempurna.

---

## Data & Konten

- **Profil Utama**: Terpusat di `src/data/profile.ts` (nama, email, tautan sosial media, dan CV).
- **Berkas Statis**: `public/resume.pdf` tersedia. (Foto profil menggunakan placeholder SVG "NF" di `public/`).
- **Data Proyek**: Dikelola secara dinamis melalui database SQLite melalui panel Admin (`/admin`).

---

## Panduan Deployment

Karena menggunakan **SQLite**, penyimpanan berkas database tidak bersifat persisten di platform *serverless* murni seperti Vercel. Pilihan deployment yang disarankan:
1. **Node.js VPS (Ubuntu / Docker / PM2)**: Sangat direkomendasikan karena SQLite berjalan secara optimal sebagai file lokal dengan performa tinggi.
2. **Vercel + Cloud DB (Supabase / Postgres)**: Memerlukan migrasi penyedia database dari SQLite ke PostgreSQL pada skema Prisma.

---

## Catatan Teknis & Regresi
- **Prisma**: Dikunci pada versi `v6` (hindari `v7` karena isu WASM).
- **TechStack Casting**: Kolom `techStack` disimpan sebagai format `Json` di SQLite dan dicasting otomatis menjadi `string[]` melalui `src/lib/project.ts`.
- **Auth Security**: Cookie diatur sebagai `httpOnly`, `sameSite: lax`, dengan atribut `secure` mengikuti protokol aktif (`x-forwarded-proto`).
- **Linter**: Gunakan `npx eslint src` untuk memeriksa kualitas kode.
- **PowerShell**: Hindari manipulasi `package.json` menggunakan `ConvertTo-Json` + `Set-Content` langsung agar tidak merusak encoding BOM.

---

## Status Proyek
- **Fase 1-4D**: Selesai dan terverifikasi penuh.
- **Status Deploy**: Menunggu konfigurasi server produksi.
