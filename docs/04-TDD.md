# 04 — TDD — Terang Desa

> Technical Design Document. Menjawab: **bagaimana sistem dibangun**, **apa yang disederhanakan**, dan **bagaimana siap demo**.
> Pemilik tunggal: arsitektur, struktur kode, skema DB, keputusan teknis, daftar env var, kesiapan demo.
> Bukan tempat untuk: perilaku sistem (→ SRS), kontrak endpoint (→ API-SPEC).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.8 |
| Updated | 2026-12-11 |
| Derived from | SRS 1.4, PROMPT-AWAL 1.0 |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft |
| 0.2 | 2026-12-10 | ADR-11: Supabase lokal selama pengembangan, project cloud dibuat saat menjelang submit; §9.1, §9.3, §9.4 disesuaikan |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-10 | Q-TDD-1 Closed: npm; §9.3 perintah diisi |
| 1.2 | 2026-12-10 | §4 disesuaikan dengan migrasi: tabel serapan_bulanan, kolom snapshot nama (jejak, progres, laporan), lokasi desa, sumber dana; §9 akun seed lewat script + `SEED_PASSWORD`, port lokal 553xx, `npm run db:reset` |
| 1.3 | 2026-12-10 | §4 view `v_laporan_publik` untuk laporan di detail proyek publik (API-04), disetujui user |
| 1.4 | 2026-12-10 | ADR-02 dan env var: service role juga untuk lacak tiket (baca kolom publik satu laporan + signed URL foto), keputusan user |
| 1.5 | 2026-12-10 | ADR-07 dan §4: fungsi kunci akun security definer (tanpa service role), keputusan user |
| 1.6 | 2026-12-10 | ADR-12 pengecilan foto di browser untuk batas body Vercel, keputusan user |
| 1.8 | 2026-12-11 | Derived from SRS 1.4; §8 foto seed: sumber Unsplash dicantumkan di halaman Tentang (tanpa kredit per fotografer) |
| 1.7 | 2026-12-11 | Derived from SRS 1.3; §4 policy Storage (admin unggah/hapus foto progres, DEC-28; admin baca foto laporan desanya, DEC-31); ADR-09 signed URL foto laporan di area admin dibuat dengan sesi admin, keputusan user |

---

## 1. Architecture

Monolit Next.js App Router di Vercel: Server Component membaca data lewat service layer, aksi tulis dan form memanggil route handler `/api/v1/*`, data dan file di Supabase.

```mermaid
flowchart TD
    U["Warga / Admin / Pengawas<br/>(Browser)"] -->|HTTPS| FE["Next.js App Router<br/>pages + client components"]
    FE -->|"fetch /api/v1"| API["Route handlers<br/>validasi + peran"]
    FE -->|server render| SVC["Services<br/>RULE-xx"]
    API --> SVC
    SVC --> REPO["Repositories<br/>Supabase client"]
    REPO --> DB[("Supabase Postgres<br/>RLS, view, trigger")]
    REPO --> ST[("Supabase Storage<br/>foto")]
    API --> AUTH["Supabase Auth"]
    SVC -->|"F-18, Could"| AI["Claude API"]
    FE --> OSM["Ubin OpenStreetMap"]
```

### 1.1 Layers

| Layer | Responsibility | Location |
|---|---|---|
| UI / Controller | Halaman, komponen, route handler, validasi input (zod), cek sesi | `src/app/`, `src/components/` |
| Service | Business logic RULE-01 s.d. RULE-12, format data untuk UI | `src/server/services/` |
| Repository | Query Supabase, Storage, Auth, Claude API | `src/server/repositories/` |

### 1.2 Sequence Diagrams

#### 1.2.1 Kirim laporan — FR-06, FR-07

```mermaid
sequenceDiagram
    actor W as Warga
    participant FE as Halaman Lapor
    participant API as POST /api/v1/laporan
    participant DB as Postgres
    participant ST as Storage

    W->>FE: Isi form, kirim
    FE->>API: multipart (API-05)
    API->>DB: hitung laporan per hash IP 60 menit
    alt lebih dari 5
        API-->>FE: 429 RATE_LIMITED
    else validasi gagal
        API-->>FE: 400 VALIDATION_ERROR + fields
        FE-->>W: Error per isian
    else valid
        API->>ST: simpan foto (bucket privat)
        API->>DB: insert laporan, ambil nomor tiket (RULE-03)
        DB-->>API: TD-2612-0418
        API-->>FE: 201 tiket
        FE-->>W: Layar terkirim + nomor tiket
    end
```

#### 1.2.2 Ubah realisasi pos — FR-13, FR-21

```mermaid
sequenceDiagram
    actor A as Admin desa
    participant FE as Kelola anggaran
    participant API as PATCH /api/v1/admin/anggaran/pos/:id
    participant DB as Postgres

    A->>FE: Ubah realisasi
    FE->>API: { realisasi } (API-14)
    API->>API: cek sesi + peran admin_desa + desa sama
    alt bukan desanya
        API-->>FE: 403 FORBIDDEN
    else realisasi > anggaran
        API-->>FE: 400 VALIDATION_ERROR
    else valid
        API->>DB: update pos_anggaran
        DB->>DB: trigger tulis jejak (lama, baru)
        API-->>FE: 200 pos + dana terpakai proyek
        FE-->>A: Toast sukses
    end
```

#### 1.2.3 Masuk dengan kunci akun — FR-09, FR-10

```mermaid
sequenceDiagram
    actor P as Admin / Pengawas
    participant API as POST /api/v1/auth/login
    participant DB as Postgres
    participant AU as Supabase Auth

    P->>API: email, password (API-09)
    API->>DB: cek terkunci_sampai
    alt masih terkunci
        API-->>P: 423 ACCOUNT_LOCKED
    else
        API->>AU: signInWithPassword
        alt gagal
            API->>DB: gagal_masuk + 1 (≥ 5 → kunci 15 menit)
            API-->>P: 401 INVALID_CREDENTIALS
        else berhasil
            API->>DB: reset gagal_masuk
            API-->>P: 200 peran + tujuan, cookie sesi
        end
    end
```

## 2. Components

| Component | Layer | Responsibility | Ref |
|---|---|---|---|
| `portalService` | Service | Beranda: alarm lintas desa, peringkat | FR-01 |
| `desaService` | Service | Ringkasan APBDes, bidang, skor | FR-02, FR-23 |
| `proyekService` | Service | Daftar, detail, peta, slider, QR, tambah/ubah, progres | FR-03–FR-05, FR-14–FR-16, FR-22 |
| `alarmService` | Service | Hitung alarm dan alasannya (baca view) | FR-20 |
| `skorService` | Service | Skor dan komponen per desa (baca view) | FR-23 |
| `laporanService` | Service | Kirim, batas kirim, lacak, daftar admin, ubah status, balas | FR-06–FR-08, FR-17, FR-18 |
| `anggaranService` | Service | Tabel bidang → pos, tambah/ubah/hapus pos | FR-13 |
| `jejakService` | Service | Daftar jejak publik per desa | FR-21 |
| `authService` | Service | Masuk, kunci akun, sesi, peran | FR-09–FR-11 |
| `dasborService` | Service | Dasbor admin dan pengawas | FR-12, FR-19 |
| `ringkasanService` | Service | Ringkasan AI dengan cadangan | FR-24 |
| `supabaseRepo`, `storageRepo`, `aiRepo` | Repository | Akses Postgres, Storage, Claude API | — |
| `ui/*` | UI | Komponen sendiri sesuai `docs/DESIGN.md` dan MAP.md | NFR-09 |

## 3. Tech Stack

| Area | Technology | Reason |
|---|---|---|
| Language | TypeScript | Satu bahasa frontend dan backend |
| Framework | Next.js App Router | Ditetapkan PROMPT-AWAL; render server untuk halaman publik cepat (NFR-03) |
| Styling | Tailwind CSS dengan token dari DESIGN.md | Ditetapkan PROMPT-AWAL; komponen dibuat sendiri (ADR-05) |
| Database | Supabase Postgres | Ditetapkan PROMPT-AWAL; RLS, view, trigger |
| Auth | Supabase Auth (email + kata sandi) | Hash kata sandi dan sesi bawaan (NFR-05) |
| Storage | Supabase Storage | Foto progres dan laporan |
| Peta | Leaflet + OpenStreetMap | Ditetapkan PROMPT-AWAL; gratis tanpa kunci |
| Grafik | Recharts | Ditetapkan PROMPT-AWAL |
| QR | Library pembuat QR (PNG/SVG) | FR-16 |
| Validasi | zod | Satu skema untuk client dan server |
| AI (Could) | Claude API | FR-24 |
| Hosting | Vercel | Ditetapkan PROMPT-AWAL |

## 4. Data Schema

```mermaid
erDiagram
    WILAYAH ||--o{ DESA : punya
    DESA ||--o{ PENGGUNA : admin
    WILAYAH ||--o{ PENGGUNA : pengawas
    DESA ||--o{ APBDES : punya
    APBDES ||--o{ POS_ANGGARAN : berisi
    BIDANG ||--o{ POS_ANGGARAN : kelompok
    POS_ANGGARAN ||--o| PROYEK : mendanai
    DESA ||--o{ PROYEK : punya
    PROYEK ||--o{ PROGRES : riwayat
    PROGRES ||--o{ FOTO : bukti
    DESA ||--o{ LAPORAN : menerima
    PROYEK ||--o{ LAPORAN : terkait
    LAPORAN ||--o{ FOTO : bukti
    DESA ||--o{ JEJAK : mencatat
```

### 4.1 Tabel

| Table | Kolom utama | Constraints |
|---|---|---|
| `wilayah` | `id` uuid, `nama` text, `kabupaten` text | PK `id` |
| `desa` | `id` uuid, `wilayah_id` uuid, `nama` text, `slug` text, `inisial` text, `lat`, `lng` | `slug` unique; FK wilayah |
| `pengguna` | `id` uuid (= auth.users.id), `nama`, `jabatan`, `peran` enum(`admin_desa`,`pengawas`), `desa_id` uuid null, `wilayah_id` uuid null, `gagal_masuk` int default 0, `terkunci_sampai` timestamptz null | check: admin → desa_id not null; pengawas → wilayah_id not null |
| `apbdes` | `id`, `desa_id`, `tahun` int, `pendapatan` bigint | unique (`desa_id`,`tahun`) |
| `bidang` | `id` smallint 1–5, `nama` text | seed tetap 5 baris |
| `pos_anggaran` | `id`, `apbdes_id`, `bidang_id`, `nama`, `keterangan`, `anggaran` bigint, `realisasi` bigint | check `0 ≤ realisasi ≤ anggaran` |
| `proyek` | `id`, `desa_id`, `pos_id` uuid unique, `nama`, `lokasi`, `lat` numeric null, `lng` numeric null, `tanggal_mulai` date, `target_selesai` date, `pelaksana`, `kode_papan` text, `sumber_dana` text, `progres` int, `update_terakhir` timestamptz | unique (`desa_id`,`kode_papan`); check `progres` 0–100, `target_selesai ≥ tanggal_mulai` |
| `progres` | `id`, `proyek_id`, `progres` int, `catatan` text, `dibuat_oleh` uuid null, `oleh_nama` text, `dibuat_pada` timestamptz | check 0–100; insert memperbarui `proyek.progres` dan `update_terakhir` (trigger) |
| `foto` | `id`, `progres_id` null, `laporan_id` null, `path` text, `mime` text, `ukuran` int | check tepat satu pemilik; `ukuran ≤ 5242880` |
| `laporan` | `id`, `tiket` text, `desa_id`, `proyek_id` null, `kategori` enum, `keterangan` text, `lat`, `lng`, `lokasi_label`, `nama` null, `whatsapp` null, `status` enum(`diterima`,`ditinjau`,`ditanggapi`,`selesai`), `diterima_pada`, `ditinjau_pada`, `ditanggapi_pada`, `selesai_pada`, `balasan` text null, `dibalas_oleh` uuid null, `dibalas_nama` text null, `ringkasan_ai` text null | `tiket` unique |
| `nomor_tiket` | `periode` text (YYMM), `terakhir` int | PK `periode`; dipakai fungsi `ambil_nomor_tiket()` |
| `jejak` | `id`, `desa_id`, `waktu`, `pelaku_id` null, `pelaku_nama`, `pelaku_jabatan`, `aksi` text, `jenis` enum(`anggaran`,`proyek`,`laporan`), `objek_tipe`, `objek_id`, `objek_nama`, `nilai_lama` text, `nilai_baru` text, `satuan` enum(`rupiah`,`persen`,`status`,`teks`) | tanpa policy update/delete (RULE-09) |
| `batas_laporan` | `ip_hash` text, `waktu` timestamptz | index (`ip_hash`,`waktu`) |
| `serapan_bulanan` | `desa_id`, `bulan` date, `realisasi` bigint | PK (`desa_id`,`bulan`); data seed untuk grafik dasbor (§8) |

- **Views:** `v_proyek_status` (dana terpakai, alarm + alasan per RULE-01, keterlambatan), `v_desa_skor` (tiga komponen + skor + tingkat per RULE-02), `v_desa_ringkasan` (belanja, realisasi, serapan, sisa, rata-rata progres), `v_laporan_publik` (tiket, desa, proyek, kategori, status, tanggal tiap langkah, penanda pelapor anonim/bernama; tanpa nama, WhatsApp, keterangan, lokasi, balasan, ringkasan AI, RULE-10).
- **Functions (RULE-05, ADR-07):** `cek_kunci(email)` → jam terkunci atau null (email tak dikenal = null), `catat_gagal_masuk(email)`, `reset_gagal_masuk()`.
- **Storage policy:** bucket `foto-progres` publik baca; `admin_unggah_progres` (INSERT) dan `admin_hapus_progres` (DELETE) hanya untuk admin desa pemilik proyek (folder pertama = id proyek, DEC-28). Bucket `foto-laporan` privat; `admin_baca_foto_laporan` (SELECT) hanya untuk admin desa yang laporannya memuat foto itu (DEC-31). Lacak tiket publik tetap lewat service role (ADR-02).
- **Relations:** proyek 1–1 pos_anggaran (dana terpakai = realisasi pos, RULE-07); laporan opsional ke proyek.
- **Migrations:** Supabase CLI, folder `supabase/migrations/`; seed di `supabase/seed.sql`.

## 5. Decisions

| ID | Decision | Reason | Alternatives |
|---|---|---|---|
| ADR-01 | Monolit Next.js: Server Component membaca lewat service; semua tulis lewat route handler `/api/v1` | Satu kontrak (API-SPEC) untuk tulis, render server cepat untuk baca | Server actions saja; backend terpisah |
| ADR-02 | Supabase dengan RLS: baca publik lewat view tanpa data pribadi; tulis internal memakai sesi pengguna; service role hanya untuk insert laporan publik, nomor tiket, batas laporan, serta lacak tiket (baca satu laporan per tiket tanpa nama, WhatsApp, ringkasan AI, dan membuat signed URL foto laporan) | Least privilege, aturan desa/wilayah ditegakkan di database juga (NFR-06) | Semua lewat service role |
| ADR-03 | Alarm dan skor dihitung di view saat dibaca, tidak disimpan | Selalu cocok dengan data dan tanggal hari ini (RULE-01, RULE-02) | Kolom tersimpan + cron |
| ADR-04 | Jejak ditulis trigger Postgres pada `pos_anggaran`, `proyek`, `progres`, `laporan` (kolom status) | Tidak ada perubahan yang lolos dari jejak (RULE-08, RULE-09) | Tulis jejak di service |
| ADR-05 | Komponen UI dibuat sendiri dengan Tailwind; tanpa UI kit atau template dasbor. Library fungsional boleh: Leaflet, Recharts, QR, zod | Aturan dilarang template (99-LOMBA §3, Q-LOMBA-4) | shadcn/ui, template admin |
| ADR-06 | Seed menghitung tanggal relatif terhadap hari seed dijalankan (hari ini = hari "8 Des 2026" di sampel) | Cerita demo (lewat 8 hari, 43 hari tanpa update) tetap benar kapan pun demo direkam | Tanggal tetap |
| ADR-07 | Kunci akun disimpan di `pengguna` dan dicek di route handler sebelum memanggil Supabase Auth, lewat fungsi security definer `cek_kunci(email)`, `catat_gagal_masuk(email)` (anon) dan `reset_gagal_masuk()` (sesi sendiri); setelah kunci habis hitungan mulai dari nol | Supabase Auth tidak punya kunci per akun dengan durasi 15 menit (RULE-05) | Rate limit bawaan saja |
| ADR-08 | Batas laporan memakai hash SHA-256 dari IP + `IP_HASH_SALT`, data > 24 jam dihapus saat insert | Tidak menyimpan IP mentah (NFR-08) | Simpan IP |
| ADR-09 | Foto progres di bucket publik; foto laporan di bucket privat, dikirim sebagai signed URL 60 menit di lacak tiket (service role) dan area admin (sesi admin lewat policy `admin_baca_foto_laporan`) | Foto laporan bisa memuat hal pribadi | Semua publik |
| ADR-10 | Ringkasan AI lewat Claude API, model dari `ANTHROPIC_MODEL` (default `claude-opus-5-5`); hasil disimpan di `laporan.ringkasan_ai`; gagal → pakai yang tersimpan atau pesan tidak tersedia. Dikerjakan setelah Must dan Should | F-18 Could, ditunda (PRD Q-PRD-1) | Teks tetap (mock) |
| ADR-11 | Pengembangan memakai Supabase lokal (Supabase CLI + Docker); project Supabase cloud baru dibuat menjelang submit (target 16–17 Des) lalu diisi dari migrations dan seed yang sama | Project cloud gratis bisa di-pause bila lama tidak dipakai; lokal tidak berbatas dan semua skema tetap di `supabase/` | Pakai cloud sejak awal |
| ADR-12 | Foto yang lolos batas 5 MB diperkecil di browser (sisi terpanjang 1600 px, JPEG 0,85) sebelum dikirim, di form lapor dan update progres; server tetap memeriksa tipe dari isi berkas dan menolak > 5 MB | Batas body fungsi Vercel ~4,5 MB, sedangkan form mengizinkan beberapa foto 5 MB; EXIF/GPS kamera ikut terbuang | Unggah langsung ke Storage dengan signed upload URL (lebih banyak kode) |

## 6. Security

- **Authentication:** Supabase Auth email + kata sandi, sesi cookie httpOnly lewat helper SSR Supabase; kunci akun ADR-07.
- **Authorization:** roles per SRS §2; cek peran dan desa/wilayah di setiap route handler internal + RLS (ADR-02).
- **Secrets:** env vars only (§9.2), never in code; `SUPABASE_SERVICE_ROLE_KEY` dan `ANTHROPIC_API_KEY` hanya di server.
- **Input validation:** di route handler dengan skema zod per FR-xx; unggah dicek tipe MIME dan ukuran ≤ 5 MB di client dan server.
- **Privacy:** respons publik tidak pernah memuat `nama`, `whatsapp`, atau IP (RULE-10, NFR-08).

## 7. Integrations

| Service | Purpose | Auth | If it fails |
|---|---|---|---|
| Supabase (Postgres, Auth, Storage) | Data, sesi, foto | Anon key (client), service role (server) | Halaman menampilkan state error + coba lagi |
| OpenStreetMap tiles via Leaflet | Peta proyek dan peta skor desa | Tanpa kunci | Daftar tetap tampil, peta menampilkan pesan gagal muat |
| Claude API | Ringkasan AI laporan (F-18) | `ANTHROPIC_API_KEY` | Ringkasan tersimpan atau pesan tidak tersedia; laporan tetap bisa diproses |

## 8. Mocked / Simplified

| Area | What is mocked / simplified | Reason | Real version would |
|---|---|---|---|
| Data desa | 3 desa fiktif Kecamatan Mekarsari dari seed (`00-INVENTORY` §C) | Tidak ada akses data resmi | Integrasi Siskeudes / input perangkat desa |
| Kabar WhatsApp | Nomor pelapor hanya disimpan, tidak ada pesan terkirim | Waktu dan biaya gateway | Kirim status lewat WhatsApp Business API |
| Akun | Dibuat lewat seed; tanpa daftar mandiri, lupa kata sandi, kelola pengguna | Scope lomba | Undangan akun oleh kecamatan |
| Foto | Foto seed dari Unsplash dengan sumber dicantumkan di halaman Tentang | Tidak ada foto proyek sungguhan | Foto bukti lapangan dari perangkat desa |
| Koordinat | Titik proyek dan desa fiktif di sekitar satu kecamatan | Data fiktif | Titik GPS dari lapangan |
| Tanggal | Tanggal seed relatif ke hari seed dijalankan (ADR-06) | Cerita demo tetap benar | Tanggal asli |
| Grafik serapan bulanan | Realisasi per bulan dari seed | Tidak ada transaksi bulanan | Dihitung dari transaksi realisasi |

## 9. Demo Readiness

### 9.1 Environment

| Env | URL / Location | Hosting |
|---|---|---|
| Local | `localhost:3000` + Supabase lokal (`supabase start`) | Docker di laptop (ADR-11) |
| Demo | — (dibuat saat deploy, lihat Q-TDD-2) | Vercel + Supabase cloud, dibuat menjelang submit (ADR-11) |

### 9.2 Environment Variables

| Variable | Secret | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | No | URL project Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Anon key untuk client (dibatasi RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server saja: insert laporan publik, nomor tiket, batas laporan, lacak tiket (kolom publik + signed URL foto), seed |
| `NEXT_PUBLIC_SITE_URL` | No | URL dasar untuk isi QR papan proyek |
| `IP_HASH_SALT` | Yes | Garam hash IP batas laporan (ADR-08) |
| `ANTHROPIC_API_KEY` | Yes | Claude API untuk ringkasan AI (F-18) |
| `ANTHROPIC_MODEL` | No | Model ringkasan AI, default `claude-opus-5-5` |
| `SEED_PASSWORD` | Yes | Kata sandi akun seed untuk `scripts/seed-akun.mjs`; lokal dan saat isi cloud, tidak pernah di repo |

### 9.3 Run & Seed

Package manager npm (Q-TDD-1). Perintah sama dengan AGENTS.md §1 Commands:

```bash
npm install
supabase start      # Supabase lokal, port 553xx (54321 dipakai project lain)
npm run db:reset    # migrations + seed + akun (scripts/seed-akun.mjs)
npm run dev
```

- **Seed data:** 1 wilayah (Kecamatan Mekarsari), 3 desa (Mekarjaya 88, Sukamaju 72, Sidoluhur 54), APBDes 2026, pos Bidang 2 dan 4 Sukamaju, 5 proyek Sukamaju dengan riwayat progres dan foto, 3 laporan (TD-2612-0417, TD-2611-0389, TD-2611-0352), jejak contoh, akun: 3 admin desa + 1 pengawas `*@terangdesa.test` dibuat `scripts/seed-akun.mjs` (kata sandi `SEED_PASSWORD` di `.env.local`, tidak di repo); foto seed dari `supabase/seed-foto/` diunggah ke bucket saat `supabase start`/reset, kreditnya di `supabase/seed-foto/KREDIT.md`. Dipakai di semua langkah Demo Script PRD §6.

### 9.4 Pre-Demo Checklist

- [ ] Project Supabase cloud dibuat, `supabase link`, lalu `supabase db push --include-seed` dengan `--linked` (CLI v2) atau `--remote` (CLI v3), coba `--dry-run` dulu; jalankan `npm run db:akun` dengan env cloud; unggah foto seed (`supabase seed buckets --linked`)
- [ ] Akun admin dan pengawas dibuat di project cloud; foto seed diunggah ke Storage cloud
- [ ] Env Vercel diisi nilai project cloud (bukan nilai lokal); `NEXT_PUBLIC_SITE_URL` = URL demo
- [ ] Demo env deployed and reachable
- [ ] Seed data loaded (tanggal relatif sesuai hari demo)
- [ ] Full Demo Script (PRD §6) run end-to-end without errors
- [ ] Tested on target device/browser (SRS NFR-01, NFR-02): Chrome desktop 1440 + HP 360
- [ ] QR papan proyek dipindai dari HP membuka detail proyek di URL demo
- [ ] Web demo dibuka rutin sampai pengumuman finalis dan final agar project cloud tidak di-pause
- [ ] `.agent/rules/security.md` §3 dan `.agent/rules/launch.md` §3 dijalankan

### 9.5 Fallback

- Recorded video: video demo lengkap di Google Drive (deliverable 99-LOMBA §4) direkam sebelum 18 Des.
- Local run: `localhost:3000` dengan Supabase lokal dan seed yang sama.

---

## 10. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-TDD-1 | Package manager yang dipakai (npm, pnpm, bun)? Diputuskan saat scaffold | No | Closed | npm (keputusan user 2026-12-10) |
| Q-TDD-2 | Nama domain / URL demo di Vercel? | No | Open | — |
