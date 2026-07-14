# STATVIZ — Frontend

Scaffold Next.js (App Router, TypeScript, Tailwind) untuk platform analisis statistik STATVIZ, terhubung ke Supabase Auth + Database.

## Isi scaffold ini

- Landing page (`app/page.tsx`) — sesuai desain visual yang sudah dibuat
- Login/Register (`app/login/page.tsx`) — fungsional, terhubung ke Supabase Auth (`signInWithPassword` / `signUp`)
- Dashboard (`app/(dashboard)/dashboard/page.tsx`) — fetch data proyek asli dari tabel `projects` (dilindungi RLS otomatis lewat session user)
- `middleware.ts` — proteksi route `/dashboard/*`, redirect ke `/login` kalau belum auth
- Design token (warna, font Fraunces + IBM Plex) sudah dikonfigurasi di `tailwind.config.ts` dan `app/layout.tsx`, sesuai desain visual STATVIZ

## Yang BELUM ada di scaffold ini (sesuai scope MVP)

- Upload dataset, Dataset Scanner, Data Preparation, AI Recommendation, Run Analysis, Results, Export — semua ini butuh backend FastAPI (belum di-scaffold, lihat dokumen `rest-api-design.md`)
- Halaman New Analysis, Projects, Datasets, Templates, History, Profile, Settings masih placeholder di sidebar (link `#`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.local.example` jadi `.env.local`, isi dengan kredensial project Supabase kamu (Project Settings → API):
   ```bash
   cp .env.local.example .env.local
   ```

3. Jalankan dev server:
   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000)

## Test alur auth

1. Buka `/login`, klik tab **Register**, daftar dengan email + password
2. Kalau berhasil, otomatis redirect ke `/dashboard`
3. Dashboard akan fetch tabel `projects` — karena RLS aktif, kamu cuma akan lihat proyek milik akun yang sedang login (kosong dulu karena belum ada fitur "New Analysis" yang jalan)

## Struktur folder

```
app/
  page.tsx                    # Landing page
  login/page.tsx               # Login/Register
  (dashboard)/
    layout.tsx                 # App-shell + proteksi auth
    dashboard/page.tsx         # Halaman Dashboard
  layout.tsx                   # Root layout (font, metadata)
  globals.css
components/
  DashboardSidebar.tsx
lib/
  supabase/
    client.ts                  # Supabase client untuk Client Component
    server.ts                  # Supabase client untuk Server Component
middleware.ts                  # Refresh session + proteksi route
```
