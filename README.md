# Terang Desa

Web transparansi Dana Desa (APBDes): warga bisa melihat anggaran dan proyek desa, menerima alarm otomatis saat ada yang janggal, lalu melapor dan melacak tindak lanjutnya. Perangkat desa mengelola datanya, pengawas wilayah memantau semua desa. Karya Web Application Techcomfest 2027, Sub-tema Smart Governance & Public Service (SDG 16).

**Demo:** https://terang-desa.vercel.app · **Video:** — (belum direkam)

## Features

- Portal multi-desa dengan peringkat skor transparansi
- Ringkasan APBDes per desa dan realisasi per bidang
- Daftar proyek + peta, detail proyek dengan timeline foto dan slider sebelum-sesudah
- Alarm kejanggalan otomatis (dana jauh di atas progres fisik, lewat target, lama tanpa update)
- Lapor warga tanpa akun (boleh anonim) + nomor tiket + lacak status
- QR papan proyek yang membuka detail proyek
- Jejak perubahan publik yang tidak bisa diubah atau dihapus
- Area admin desa: dasbor, kelola anggaran, kelola proyek + update progres, kelola laporan
- Dasbor pengawas baca-saja per kecamatan
- Ringkasan AI laporan (direncanakan, dikerjakan setelah fitur utama)

## Akun demo

Semua akun memakai satu kata sandi demo yang dicantumkan di formulir pengumpulan lomba (tidak ditulis di repo).

| Peran | Email | Lihat |
|---|---|---|
| Admin Desa Sukamaju | `admin.sukamaju@terangdesa.test` | Dasbor, anggaran, proyek, laporan warga |
| Admin Desa Mekarjaya | `admin.mekarjaya@terangdesa.test` | Sama, untuk desa lain |
| Admin Desa Sidoluhur | `admin.sidoluhur@terangdesa.test` | Sama, untuk desa lain |
| Pengawas Kecamatan Mekarsari | `pengawas.mekarsari@terangdesa.test` | Dasbor pengawas baca-saja |

Tiket contoh untuk Lacak: `TD-2611-0389` (sudah dibalas) dan `TD-2612-0417` (sedang ditinjau).

## Tech Stack

- TypeScript, Next.js App Router, Tailwind CSS
- Supabase (Postgres, Auth, Storage)
- Leaflet + OpenStreetMap, Recharts
- Claude API (ringkasan AI, opsional)
- Vercel

## Getting Started

### Prerequisites

- Node.js LTS
- Supabase CLI dan Docker (untuk Supabase lokal)

### Setup & Run

Perintah persis ditetapkan saat scaffold (lihat `docs/04-TDD.md` §9.3 dan `AGENTS.md` §1 Commands).

```bash
git clone <repo-url>
cd terang-desa
# install dependency
cp .env.example .env.local   # isi nilai yang dibutuhkan
supabase db reset            # migrations + seed 3 desa
# jalankan dev server, buka http://localhost:3000
```

## Project Structure

```
src/app/                halaman (publik, admin, pengawas) dan route handler /api/v1
src/components/         komponen UI buatan sendiri sesuai docs/DESIGN.md
src/server/services/    business logic (aturan RULE-xx di SRS)
src/server/repositories/ akses Supabase, Storage, Claude API
supabase/               migrations dan seed
docs/                   engineering docs (00–06, 99) + desain
.agent/                 aturan dan skill agent AI
```

## Documentation

| Doc | Purpose |
|---|---|
| [BRD](docs/01-BRD.md) | Goals & timeline |
| [PRD](docs/02-PRD.md) | Product, features, demo script |
| [DESIGN](docs/DESIGN.md) | Visual design system |
| [SRS](docs/03-SRS.md) | Requirements |
| [TDD](docs/04-TDD.md) | Technical design & demo readiness |
| [UI-UX](docs/05-UI-UX.md) | Flows, screens & copy |
| [API-SPEC](docs/06-API-SPEC.md) | API contract |
| [LOMBA](docs/99-LOMBA.md) | Aturan, kriteria, dan deliverable lomba |

## Team

Tim freelabs.id:

- Laode Aqila Rafif Alkhumaini
- Alan Mifza Ibrahim
- Arfa Ghazi Amr Arumi

## Credits

Foto contoh dari Unsplash (sumber dicantumkan di halaman Tentang aplikasi), ikon Lucide (ISC), font Inter (OFL), peta © OpenStreetMap contributors. Semua data desa adalah data fiktif.
