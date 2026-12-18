# Terang Desa

Web transparansi Dana Desa (APBDes): warga bisa melihat anggaran dan proyek desa, menerima alarm otomatis saat ada yang janggal, lalu melapor dan melacak tindak lanjutnya. Perangkat desa mengelola datanya, pengawas wilayah memantau semua desa. Karya Web Application Techcomfest 2027, Sub-tema Smart Governance & Public Service (SDG 16).

**Demo:** https://terang-desa.vercel.app · **Video:** [Google Drive](https://drive.google.com/file/d/1bgYHVQQJPeOrbycNzBziUbGrmlHfN_HD/view?usp=sharing)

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
- Halaman tentang, panduan, dan kebijakan privasi

Belum dikerjakan (rencana lanjutan): ringkasan AI laporan untuk admin, notifikasi WhatsApp ke pelapor, dan data resmi desa.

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
- Vercel (region Singapura, dekat database)

## Getting Started

### Prerequisites

- Node.js LTS
- Supabase CLI dan Docker (untuk Supabase lokal)

### Setup & Run

```bash
git clone https://github.com/aqilnxt/terang-desa.git
cd terang-desa
npm install
cp .env.example .env.local   # isi URL + key dari `supabase status`, IP_HASH_SALT, SEED_PASSWORD
supabase start
npm run db:reset             # migrasi + data contoh 3 desa + 4 akun demo
npm run dev                  # buka http://localhost:3000
```

`ANTHROPIC_API_KEY` dan `ANTHROPIC_MODEL` boleh dikosongkan; fitur yang memakainya belum dibuat.

Cek sebelum deploy: `npm run typecheck`, `npm run lint`, `npm run build`.

## Project Structure

```
src/app/                halaman (publik, admin, pengawas) dan route handler /api/v1
src/components/         komponen UI buatan sendiri sesuai docs/DESIGN.md
src/server/services/    business logic (aturan RULE-xx di SRS)
src/server/repositories/ akses Supabase dan Storage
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

## Penggunaan AI

Pengembangan dibantu agen AI (Claude Code) untuk menulis kode dan dokumen, mengikuti aturan di `AGENTS.md` dan `.agent/`. Arah desain dan keputusan produk dipilih dan diperiksa tim; seluruh kode dapat kami tunjukkan dan jelaskan (Rulebook Web App §G.6).

## Credits

Foto contoh dari Unsplash (sumber di halaman Tentang dan `supabase/seed-foto/KREDIT.md`), ikon Lucide (ISC), font Inter (OFL), peta © OpenStreetMap contributors. Semua data desa adalah data fiktif.
