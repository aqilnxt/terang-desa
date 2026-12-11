# 06 — API-SPEC — Terang Desa

> API Specification. Menjawab: **kontrak** antara client dan server.
> Pemilik tunggal: endpoint, request/response, kode error.
> Bukan tempat untuk: aturan validasi (→ SRS FR-xx), teks error untuk user (→ UI-UX §5.1), implementasi (→ TDD).
> Ditulis **sebelum** UI-UX (urutan tulis: … 04 → 06 → 05).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.1 |
| Updated | 2026-12-10 |
| Derived from | SRS 1.3, TDD 1.7 |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-11 | Disinkronkan ke SRS 1.3 / TDD 1.7: API-05 batas keterangan dan foto, API-19 catatan wajib dan foto 1–5, API-22 signed URL foto dengan sesi admin |

---

## 1. Overview

| Env | Base URL |
|---|---|
| Local | `http://localhost:3000/api/v1` |
| Demo | `<URL demo>/api/v1` (TDD Q-TDD-2) |

- **Versioning:** `/api/v1`
- **Format:** JSON; unggah foto memakai `multipart/form-data`

## 2. Conventions

- **Auth:** cookie sesi Supabase (httpOnly) dari API-09; endpoint `/admin/*` butuh peran `admin_desa`, `/pengawas/*` butuh `pengawas`; endpoint publik tanpa auth.
- **Naming:** path kebab-case; field JSON camelCase.
- **Uang:** bilangan bulat rupiah (`185000000`); format tampilan diatur UI-UX.
- **Dates:** ISO 8601; tanggal saja `YYYY-MM-DD`, waktu dengan offset `+07:00`.
- **Pagination:** `?page=1&limit=20` → `meta: { page, limit, total }`
- **Success:** `{ "data": { }, "meta": { } }`
- **Error:** `{ "error": { "code": "…", "message": "…", "fields": { } } }`

## 3. Error Codes

| Code | HTTP | Meaning |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Input fails FR rules; `fields` berisi isian yang salah |
| `INVALID_CREDENTIALS` | 401 | Email atau kata sandi salah (FR-09) |
| `UNAUTHORIZED` | 401 | Tanpa sesi / sesi kedaluwarsa |
| `FORBIDDEN` | 403 | Peran atau desa/wilayah tidak diizinkan (RULE-11, RULE-12) |
| `NOT_FOUND` | 404 | Resource does not exist |
| `INVALID_TRANSITION` | 409 | Status laporan mundur (RULE-04) |
| `POS_IN_USE` | 409 | Pos terhubung ke proyek tidak bisa dihapus (FR-13) |
| `FILE_TOO_LARGE` | 413 | Foto > 5 MB |
| `UNSUPPORTED_FILE` | 415 | Foto bukan JPG/PNG |
| `ACCOUNT_LOCKED` | 423 | Akun terkunci 15 menit (RULE-05); `meta.lockedUntil` |
| `RATE_LIMITED` | 429 | Batas laporan per IP terlampaui (RULE-06); header `Retry-After` |
| `AI_UNAVAILABLE` | 503 | Layanan ringkasan AI gagal (FR-24) |
| `INTERNAL_ERROR` | 500 | Unexpected error |

## 4. Endpoints

### Publik

### API-01 — `GET /api/v1/desa`

- **Ref:** FR-01, FR-23
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Peringkat desa + proyek beralarm untuk beranda.
- **Response `200`:**
  ```json
  { "data": { "desa": ["DesaRingkas"], "perluDiperhatikan": ["ProyekRingkas"] } }
  ```
- **Errors:** `INTERNAL_ERROR`

### API-02 — `GET /api/v1/desa/{slug}`

- **Ref:** FR-02, FR-23
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Ringkasan APBDes tahun berjalan, bidang, skor dan komponennya, proyek beralarm.
- **Response `200`:**
  ```json
  { "data": { "desa": "DesaRingkas", "apbdes": { "tahun": 2026, "pendapatan": 1342500000, "belanja": 1318000000, "realisasi": 843600000, "serapan": 64, "sisa": 474400000, "rataProgres": 50 }, "bidang": [{ "id": 1, "nama": "string", "anggaran": 0, "realisasi": 0 }], "skor": "Skor", "proyekAlarm": ["ProyekRingkas"] } }
  ```
- **Errors:** `NOT_FOUND`

### API-03 — `GET /api/v1/desa/{slug}/proyek`

- **Ref:** FR-03, FR-05
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Daftar proyek + jumlah per status + titik peta.
- **Query:** `q`, `status` (`semua` | `alarm` | `berjalan` | `selesai`)
- **Response `200`:**
  ```json
  { "data": ["ProyekRingkas"], "meta": { "jumlah": { "semua": 5, "alarm": 2, "berjalan": 2, "selesai": 1 } } }
  ```
- **Errors:** `VALIDATION_ERROR`, `NOT_FOUND`

### API-04 — `GET /api/v1/proyek/{id}`

- **Ref:** FR-04, FR-20, FR-22
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Detail proyek untuk halaman detail dan tujuan QR.
- **Response `200`:**
  ```json
  { "data": { "proyek": "ProyekDetail", "riwayat": [{ "id": "uuid", "progres": 25, "catatan": "string", "dibuatPada": "2026-11-28T14:12:00+07:00", "oleh": "Sudarto, Sekretaris Desa", "foto": ["url"] }], "sebelumSesudah": { "sebelum": { "url": "string", "tanggal": "2026-09-01" }, "sesudah": { "url": "string", "tanggal": "2026-11-28" } }, "laporan": [{ "tiket": "TD-2612-0417", "kategori": "pekerjaan_mangkrak", "status": "ditanggapi", "dibalasPada": "2026-12-03" }] } }
  ```
- **Errors:** `NOT_FOUND`
- **Notes:** `sebelumSesudah` null bila < 2 entri berfoto; laporan tanpa identitas pelapor (RULE-10).

### API-05 — `POST /api/v1/laporan`

- **Ref:** FR-06, FR-07
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Kirim laporan warga (`multipart/form-data`).
- **Request body:** `proyekId?`, `kategori`, `keterangan` (20–1000 karakter), `lat`, `lng`, `nama?`, `whatsapp?`, `foto[]?` (0–3, JPG/PNG ≤ 5 MB)
- **Response `201`:**
  ```json
  { "data": { "tiket": "TD-2612-0418", "status": "diterima", "diterimaPada": "2026-12-08T10:05:00+07:00" } }
  ```
- **Errors:** `VALIDATION_ERROR`, `FILE_TOO_LARGE`, `UNSUPPORTED_FILE`, `RATE_LIMITED`, `NOT_FOUND` (proyekId)
- **Notes:** `desaId` diambil dari proyek; tanpa proyek, dari `?desa=<slug>` (wajib bila `proyekId` kosong).

### API-06 — `GET /api/v1/laporan/{tiket}`

- **Ref:** FR-08
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Lacak tiket.
- **Response `200`:**
  ```json
  { "data": { "tiket": "TD-2612-0417", "kategori": "pekerjaan_mangkrak", "status": "ditanggapi", "langkah": { "diterima": "2026-12-02", "ditinjau": "2026-12-03", "ditanggapi": "2026-12-03", "selesai": null }, "proyek": "ProyekRingkas", "balasan": { "isi": "string", "oleh": "Sudarto, Sekretaris Desa", "pada": "2026-12-03" }, "keterangan": "string", "lokasi": { "lat": 0, "lng": 0, "label": "Dusun Krajan, RT 03/RW 01" }, "pelapor": "anonim", "foto": ["signed-url"] } }
  ```
- **Errors:** `VALIDATION_ERROR` (format tiket), `NOT_FOUND`
- **Notes:** `pelapor` hanya `anonim` atau `bernama` (RULE-10); foto signed URL 60 menit (ADR-09).

### API-07 — `GET /api/v1/desa/{slug}/jejak`

- **Ref:** FR-21
- **Demo:** ✓
- **Auth / Roles:** publik
- **Description:** Jejak perubahan urut terbaru.
- **Query:** `jenis` (`semua` | `anggaran` | `proyek` | `laporan`), `q`, `page`, `limit` (default 20)
- **Response `200`:**
  ```json
  { "data": ["Jejak"], "meta": { "page": 1, "limit": 20, "total": 37, "sejak": "2026-01-01" } }
  ```
- **Errors:** `VALIDATION_ERROR`, `NOT_FOUND`

### Auth

### API-09 — `POST /api/v1/auth/login`

- **Ref:** FR-09, FR-10
- **Demo:** ✓
- **Auth / Roles:** publik
- **Request body:**
  ```json
  { "email": "string", "password": "string" }
  ```
- **Response `200`:**
  ```json
  { "data": { "peran": "admin_desa", "nama": "Sudarto", "tujuan": "/admin" } }
  ```
- **Errors:** `VALIDATION_ERROR`, `INVALID_CREDENTIALS`, `ACCOUNT_LOCKED`
- **Notes:** set cookie sesi; pesan gagal tidak membedakan email atau kata sandi.

### API-10 — `POST /api/v1/auth/logout`

- **Ref:** FR-11
- **Demo:** —
- **Auth / Roles:** `admin_desa`, `pengawas`
- **Response `204`:** tanpa body
- **Errors:** `UNAUTHORIZED`

### Admin desa

### API-11 — `GET /api/v1/admin/dasbor`

- **Ref:** FR-12
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Response `200`:**
  ```json
  { "data": { "alarm": { "jumlah": 2, "proyek": ["ProyekRingkas"] }, "serapan": { "persen": 64, "realisasi": 843600000, "belanja": 1318000000 }, "serapanBulanan": [{ "bulan": "2026-11", "realisasi": 0 }], "laporanBaru": ["LaporanRingkas"], "targetTerdekat": "ProyekRingkas", "proyek": ["ProyekRingkas"] } }
  ```
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`

### API-12 — `GET /api/v1/admin/anggaran`

- **Ref:** FR-13
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Response `200`:**
  ```json
  { "data": { "tahun": 2026, "bidang": [{ "id": 2, "nama": "Pelaksanaan Pembangunan Desa", "anggaran": 586000000, "realisasi": 372900000, "pos": ["Pos"] }] } }
  ```
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`

### API-13 — `POST /api/v1/admin/anggaran/pos`

- **Ref:** FR-13
- **Demo:** —
- **Auth / Roles:** `admin_desa`
- **Request body:**
  ```json
  { "bidangId": 2, "nama": "string", "keterangan": "string", "anggaran": 0, "realisasi": 0 }
  ```
- **Response `201`:** `{ "data": "Pos" }`
- **Errors:** `VALIDATION_ERROR`, `UNAUTHORIZED`, `FORBIDDEN`
- **Notes:** menulis jejak (RULE-08).

### API-14 — `PATCH /api/v1/admin/anggaran/pos/{id}`

- **Ref:** FR-13
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Request body:**
  ```json
  { "anggaran": 185000000, "realisasi": 157250000 }
  ```
- **Response `200`:** `{ "data": { "pos": "Pos", "proyek": { "id": "uuid", "danaTerpakai": 85 } } }`
- **Errors:** `VALIDATION_ERROR`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`
- **Notes:** field opsional, minimal satu; menulis jejak.

### API-15 — `DELETE /api/v1/admin/anggaran/pos/{id}`

- **Ref:** FR-13
- **Demo:** —
- **Auth / Roles:** `admin_desa`
- **Response `204`:** tanpa body
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `POS_IN_USE`
- **Notes:** menulis jejak.

### API-16 — `GET /api/v1/admin/proyek`

- **Ref:** FR-14
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Query:** `q`, `status`
- **Response `200`:** `{ "data": ["ProyekRingkas"] }`
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`

### API-17 — `POST /api/v1/admin/proyek`

- **Ref:** FR-14
- **Demo:** —
- **Auth / Roles:** `admin_desa`
- **Request body:**
  ```json
  { "nama": "string", "bidangId": 2, "lokasi": "string", "lat": 0, "lng": 0, "anggaran": 0, "tanggalMulai": "2026-12-01", "targetSelesai": "2027-01-15", "pelaksana": "string" }
  ```
- **Response `201`:** `{ "data": "ProyekDetail" }`
- **Errors:** `VALIDATION_ERROR`, `UNAUTHORIZED`, `FORBIDDEN`
- **Notes:** membuat pos anggaran terhubung + kode papan; menulis jejak.

### API-18 — `PATCH /api/v1/admin/proyek/{id}`

- **Ref:** FR-14
- **Demo:** —
- **Auth / Roles:** `admin_desa`
- **Request body:** field API-17, semua opsional
- **Response `200`:** `{ "data": "ProyekDetail" }`
- **Errors:** `VALIDATION_ERROR`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`

### API-19 — `POST /api/v1/admin/proyek/{id}/progres`

- **Ref:** FR-15
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Request body:** `multipart/form-data`: `progres`, `catatan` (20–1000 karakter), `foto[]` (1–5, JPG/PNG ≤ 5 MB)
- **Response `201`:** `{ "data": { "progres": 40, "updateTerakhir": "2026-12-08T09:30:00+07:00", "alarm": "Alarm" } }`
- **Errors:** `VALIDATION_ERROR`, `FILE_TOO_LARGE`, `UNSUPPORTED_FILE`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`
- **Notes:** dana terpakai tidak bisa diubah di sini (RULE-07); menulis jejak.

### API-20 — `GET /api/v1/admin/proyek/{id}/qr`

- **Ref:** FR-16
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Query:** `format` (`png` | `svg`, default `png`)
- **Response `200`:** gambar QR berisi `${NEXT_PUBLIC_SITE_URL}/proyek/{id}`
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`

### API-21 — `GET /api/v1/admin/laporan`

- **Ref:** FR-17
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Query:** `status`, `kategori`, `q`, `page`, `limit`
- **Response `200`:** `{ "data": ["LaporanRingkas"], "meta": { "jumlah": { "diterima": 0, "ditinjau": 1, "ditanggapi": 1, "selesai": 1 }, "page": 1, "limit": 20, "total": 3 } }`
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`

### API-22 — `GET /api/v1/admin/laporan/{id}`

- **Ref:** FR-17
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Response `200`:** `{ "data": "LaporanDetail" }`
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`
- **Notes:** foto = signed URL 60 menit dibuat dengan sesi admin (policy `admin_baca_foto_laporan`, TDD ADR-09); `nama` dan `whatsapp` hanya untuk admin desa laporan itu (RULE-10).

### API-23 — `PATCH /api/v1/admin/laporan/{id}`

- **Ref:** FR-18
- **Demo:** ✓
- **Auth / Roles:** `admin_desa`
- **Request body:**
  ```json
  { "status": "ditanggapi", "balasan": "string" }
  ```
- **Response `200`:** `{ "data": "LaporanDetail" }`
- **Errors:** `VALIDATION_ERROR`, `INVALID_TRANSITION`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`
- **Notes:** perubahan status menulis jejak.

### API-24 — `POST /api/v1/admin/laporan/{id}/ringkasan`

- **Ref:** FR-24
- **Demo:** —
- **Auth / Roles:** `admin_desa`
- **Response `200`:** `{ "data": { "ringkasan": "string", "sumber": "TD-2612-0417 dan data proyek", "tersimpan": false } }`
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `AI_UNAVAILABLE`
- **Notes:** F-18 Could, ditunda; bila AI gagal dan ada ringkasan tersimpan, kembalikan `tersimpan: true`.

### Pengawas

### API-25 — `GET /api/v1/pengawas/dasbor`

- **Ref:** FR-19
- **Demo:** ✓
- **Auth / Roles:** `pengawas`
- **Response `200`:**
  ```json
  { "data": { "wilayah": { "nama": "Kecamatan Mekarsari", "belanja": 3409500000, "serapan": 61 }, "desa": ["DesaRingkas"], "alarm": ["ProyekRingkas"], "laporan": ["LaporanRingkas"] } }
  ```
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`
- **Notes:** `LaporanRingkas` di sini memuat nama pelapor bila ada, tanpa nomor WhatsApp (RULE-10).

## 5. Shared Schemas

### `DesaRingkas`

```json
{ "id": "uuid", "slug": "sukamaju", "nama": "Sukamaju", "inisial": "SM", "skor": 72, "tingkat": "sedang", "peringkat": 2, "belanja": 1318000000, "serapan": 64, "rataProgres": 50, "alarmAktif": 2, "lat": 0, "lng": 0 }
```

### `Skor`

```json
{ "nilai": 72, "tingkat": "sedang", "kelengkapan": 90, "kebaruan": 60, "tindakLanjut": 66, "peringkat": 2, "dari": 3 }
```

### `Alarm`

```json
{ "aktif": true, "selisihPoin": 60, "terlambatHari": 8, "hariTanpaUpdate": 10, "alasan": ["selisih", "terlambat"] }
```

### `ProyekRingkas`

```json
{ "id": "uuid", "desaSlug": "sukamaju", "nama": "Rabat beton jalan RT 03", "lokasi": "Dusun Krajan, RT 03/RW 01", "lat": 0, "lng": 0, "anggaran": 185000000, "danaTerpakai": 85, "progres": 25, "status": "berjalan", "alarm": "Alarm", "targetSelesai": "2026-11-30", "updateTerakhir": "2026-11-28T14:12:00+07:00", "fotoUtama": "url" }
```

### `ProyekDetail`

```json
{ "...ProyekRingkas": "", "tanggalMulai": "2026-09-01", "pelaksana": "TPK Desa Sukamaju", "kodePapan": "RBT-03", "sumberDana": "Dana Desa 2026", "realisasi": 157250000, "posId": "uuid" }
```

### `Pos`

```json
{ "id": "uuid", "bidangId": 2, "nama": "Rabat beton jalan RT 03", "keterangan": "Proyek · Dusun Krajan", "anggaran": 185000000, "realisasi": 157250000, "serapan": 85, "proyekId": "uuid" }
```

### `LaporanRingkas`

```json
{ "id": "uuid", "tiket": "TD-2612-0417", "desaSlug": "sukamaju", "proyek": "Rabat beton jalan RT 03", "kategori": "pekerjaan_mangkrak", "status": "ditinjau", "diterimaPada": "2026-12-02T08:10:00+07:00", "pelapor": "anonim" }
```

### `LaporanDetail`

```json
{ "...LaporanRingkas": "", "keterangan": "string", "lokasi": { "lat": 0, "lng": 0, "label": "string" }, "nama": null, "whatsapp": null, "foto": ["signed-url"], "langkah": { "diterima": "2026-12-02", "ditinjau": "2026-12-03", "ditanggapi": null, "selesai": null }, "balasan": null, "ringkasanAi": null, "proyekData": { "danaTerpakai": 85, "progres": 25, "targetSelesai": "2026-11-30" } }
```

### `Jejak`

```json
{ "id": "uuid", "waktu": "2026-11-28T14:12:00+07:00", "pelaku": "Sudarto", "jabatan": "Sekretaris Desa", "aksi": "mengubah realisasi", "jenis": "anggaran", "objek": { "id": "uuid", "nama": "Rabat beton jalan RT 03", "tipe": "proyek", "alarm": true }, "nilaiLama": "120000000", "nilaiBaru": "157250000", "satuan": "rupiah", "selisih": "37250000" }
```

## 6. Demo Flow

1. `API-01` beranda → `API-02` desa Sukamaju → `API-03` proyek (status `alarm`) → `API-04` Rabat beton
2. `API-05` kirim laporan → tiket baru
3. `API-06` lacak TD-2612-0417
4. `API-09` login admin Sukamaju → `API-11` dasbor
5. `API-12` anggaran → `API-14` ubah realisasi Rabat beton
6. `API-16` proyek → `API-19` update progres → `API-20` QR
7. `API-21` laporan → `API-22` detail → `API-23` ubah status + balas
8. `API-07` jejak publik (perubahan baru di atas)
9. `API-10` keluar → `API-09` login pengawas → `API-25` dasbor pengawas

---

## 7. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-API-1 | — | No | Closed | Tidak ada pertanyaan terbuka saat ini |
