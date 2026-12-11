---
status: picked-up
picked_up: 2026-12-11 08:16
status_note: langkah 16 selesai; fokus langkah 17 belum dikerjakan
created: 2026-12-11 08:13 WIB
source: code
project: terang-desa
class: B
focus: Kerjakan langkah 16 SCR-12 Kelola laporan, lalu lanjut langkah 17 SCR-13 pengawas sebelum checkpoint MVP 14 Des
---

# Handoff: Lanjut build Terang Desa dari langkah 16

## Tujuan
Langkah 1 sampai 15 sudah di-commit di branch `feat/internal-auth`. Sesi berikutnya mengerjakan langkah 16 SCR-12 Kelola laporan (FR-17, FR-18, API-21 sampai API-23), dicek di browser, dicatat di progress.md, lalu menunggu user bilang "lanjut" sebelum langkah 17 SCR-13 pengawas (checkpoint MVP 14 Des).

## Keputusan
- Urutan 29 langkah dan aturan kerjanya sama dengan handoff `docs/handoff/2026-12-10-1949-build-layar-publik.md` (bagian Keputusan). Satu langkah per giliran, commit hanya saat user minta.
- DEC-28: foto progres diunggah memakai sesi admin lewat policy Storage `admin_unggah_progres` / `admin_hapus_progres` (migration `20261211000000_foto_progres_admin.sql`), bukan service role. ADR-02 tetap.
- DEC-29: form proyek ikut SRS FR-14 (Lokasi teks + Pelaksana), tanpa "Foto kondisi awal" dari kanvas.
- DEC-30: QR berisi `${NEXT_PUBLIC_SITE_URL}/proyek/{id}` (API-20), tanpa URL pendek `/p/...`.
- Kalau kanvas, SRS, dan API-SPEC bertentangan, tanya user dulu lewat pilihan (begitu cara DEC-26 sampai DEC-30 diputuskan).

## Saran yang belum diputuskan
- `npm run db:reset` untuk membuang data tes langkah 15 (lihat Status). Menghapus semua data lokal, jadi tunggu persetujuan user.
- Memperbarui TDD §4 (policy Storage baru) dan API-SPEC API-19 (`catatan` wajib menurut SRS 1.3). Perlu persetujuan user sebelum docs diubah.
- Merge `feat/beranda` dan `feat/internal-auth` ke `main` masih ditunda.

## Konteks dan batasan
- Stack: Next.js 16.5 App Router + TypeScript + Tailwind 4, Supabase lokal (API 127.0.0.1:55321), Leaflet + OSM, npm. Detail di AGENTS.md §1.
- Layer: halaman di `src/app` hanya memanggil service, service hanya repository, helper murni di `src/lib`. Ikuti pola langkah 14/15: validasi bersama di `src/lib/*.ts` (form + server), `_jawab.ts` per grup route, `cekApi(peran)` di service auth, komponen klien satu file per layar (`TabelAnggaran.tsx`, `KelolaProyek.tsx`).
- Komponen siap pakai: Overlay (modal, drawer, konfirmasi; prop `className` untuk lebar 560 = `max-w-140`), Toast (dengan baris `isi`), Segmented, ChipStatus (sudah punya status laporan), KosongState.
- `?param=1` dari dasbor: jangan pakai `key` untuk memasang ulang komponen (toast hilang). Pakai penyesuaian state saat prop berubah seperti di `KelolaProyek.tsx`.
- Teks kanvas: FigCraft MCP tidak tersambung. Baca langsung dari `docs/design/terang-desa.figcraft` (zip berisi `document.json`). Node instance punya `source` dan teksnya di `kind.characters`; skrip pembaca contoh ada di scratchpad sesi lalu (tidak tersimpan), tulis ulang kecil saja.
- Tes browser: Playwright MCP pakai Firefox. `browser_resize` dan `setViewportSize` macet; untuk 360 buat context baru (`browser.newContext({ viewport })`). Klik di tabel kadang macet, pakai `dispatchEvent('click')`. Jangan ketik kata sandi seed ke browser; login lewat curl lalu pindahkan cookie ke context. Hapus folder `.playwright-mcp/` setelah tes (tidak di-.gitignore).
- Tes di build produksi port 3100 (`npx next start -p 3100`); port 3000 milik user.
- Shell zsh: variabel berisi opsi curl tidak dipecah, jalankan skrip tes dengan `bash`. psql tidak ada, pakai `docker exec -i supabase_db_terang-desa psql -U postgres`.
- Deadline submit 2026-12-18 23:59 WIB; feature freeze 2026-12-16 23:59; checkpoint MVP 14 Des.

## Dokumen terkait
- `AGENTS.md`, `progress.md` (entri 2026-12-11 langkah 14 dan 15, tabel Decisions DEC-26 sampai DEC-30).
- `docs/design/MAP.md`: baris S-12, S-12a (frame `S-12-laporan`, route `/admin/laporan`).
- `docs/03-SRS.md` FR-17, FR-18, RULE-04, RULE-08, RULE-10, RULE-11.
- `docs/06-API-SPEC.md` API-21, API-22, API-23, schema `LaporanRingkas`, `LaporanDetail`.
- `docs/05-UI-UX.md` SCR-12, §5.1 (`INVALID_TRANSITION`), §6.4 langkah 4.
- `docs/04-TDD.md` ADR-02, ADR-09 (foto laporan privat, signed URL 60 menit di area admin).
- Kode acuan: `src/server/repositories/laporan.ts` (signed URL), `src/server/repositories/admin.ts` (`ambilLaporanDesaAdmin`), trigger `laporan_status_maju` dan `jejak_laporan` di `supabase/migrations/20261210000000_skema_awal.sql`.

## Dokumen yang perlu diperbarui
- `docs/04-TDD.md` §4: catat policy Storage foto-progres dari DEC-28 (setelah user setuju, bump versi).
- `docs/06-API-SPEC.md` API-19: `catatan` wajib 20 sampai 1000 karakter, `foto[]` 1 sampai 5 (SRS 1.3). API-SPEC dan UI-UX sudah stale terhadap SRS 1.3 / TDD 1.6.

## Status
- Sudah: langkah 1 sampai 15. Commit terakhir `25a7a66 feat: add project management, progress and QR` dan `f222e2d feat: add budget management` di `feat/internal-auth`, belum di-push.
- Sudah: migration `20261211000000_foto_progres_admin.sql` diterapkan ke DB lokal dengan `supabase migration up`.
- Belum: langkah 16 sampai 29. Belum diverifikasi dari langkah 15: hasil Cetak QR, tile peta OSM, tampilan 1024, form lapor SCR-05 setelah UploadFoto/PilihLokasi diberi prop baru.
- Data tes langkah 15 masih di DB lokal: proyek "Rabat beton jalan RT 05", "Drainase gang Melati", "Sumur bor RT 04"; progres Rabat beton RT 03 jadi 40%, Posyandu Melati jadi 70%.

## Asumsi yang harus dicek di repo
- [ ] Branch aktif `feat/internal-auth`, working tree bersih, HEAD `25a7a66`.
- [ ] Supabase lokal jalan (`supabase status`), migration 20261211000000 sudah ada di DB.
- [ ] `.env.local` berisi URL + kunci Supabase lokal, `IP_HASH_SALT`, `SEED_PASSWORD`, `NEXT_PUBLIC_SITE_URL`.
- [ ] Policy RLS `admin_ubah` dan `admin_foto_laporan` cukup untuk API-23 dan foto laporan di admin (signed URL perlu service role atau policy select storage; cek sebelum memilih, ini bisa jadi keputusan ADR-02 lagi).

## Langkah berikutnya
1. Baca AGENTS.md, progress.md (entri 2026-12-11), MAP.md baris S-12 dan S-12a. Laporkan sync check (commit belum di `main`, docs stale).
2. Tanya user soal `db:reset` dan pembaruan TDD/API-SPEC kalau belum diputuskan.
3. Langkah 16 SCR-12: baca teks frame `S-12-laporan` (360/1024/1440) dan detail S-12a dari file kanvas; buat repository + service + route API-21 GET daftar, API-22 GET detail (signed URL foto, nama/WhatsApp hanya untuk admin desa terkait), API-23 PATCH status maju + balasan (`INVALID_TRANSITION` 409); UI `/admin/laporan`. Uji di build produksi port 3100 di 360 dan 1440, typecheck, lint, build, catat progress.md, isi Code path di MAP.md.
4. Tunggu "lanjut" dari user, lalu langkah 17 SCR-13 dasbor pengawas.

## Pertanyaan terbuka
- Akses foto laporan privat di area admin: service role (perlu ubah ADR-02) atau policy Storage baru? Belum dibahas.
- Q-BRD-1 peran anggota tim; Q-TDD-2 URL demo; Q-UIUX-1 teks dan kredit halaman Tentang; Q-LOMBA-1 boleh data fiktif.

## Suggested skills
- `aqil-build-design`: menerjemahkan frame S-12 ke kode dengan token dan komponen yang ada.
- `antislop-ui`: menjaga tampilan tidak generik.
- `aqil-better-accessibility`: dipakai di langkah 20 (keyboard, fokus, kontras).

## Disensor
- `[DISENSOR: kata sandi akun seed]`: `SEED_PASSWORD` di `.env.local`.
- `[DISENSOR: kunci Supabase lokal]`: `.env.local` (dari `supabase status`).

## Hasil pengecekan (pickup)
- [x] Branch aktif `feat/internal-auth`, working tree bersih kecuali file handoff ini, HEAD `25a7a66`.
- [x] Supabase lokal jalan (API 127.0.0.1:55321); migration 20261210000000, 20261210130000, 20261210140000, 20261211000000 ada di DB.
- [x] `.env.local` berisi URL + kunci Supabase, `IP_HASH_SALT`, `SEED_PASSWORD`, `NEXT_PUBLIC_SITE_URL` (plus `ANTHROPIC_*`).
- [ ] Akses foto laporan di admin: policy Storage hanya `admin_unggah_progres` (INSERT) dan `admin_hapus_progres` (DELETE); tidak ada SELECT untuk bucket `foto-laporan`. Lacak tiket publik membuat signed URL dengan service role (`src/server/repositories/laporan.ts`). Untuk API-22 perlu keputusan: policy Storage baru atau service role.
- Perubahan sejak handoff: tidak ada (dibuat 3 menit sebelum pickup).

## Pickup ulang (2026-12-11)
- Tidak ada handoff `status: new`. Repo sudah satu langkah di depan handoff: langkah 16 selesai (kode di `src/app/admin/laporan/`, entri progres.md, docs TDD 1.7 / API-SPEC 1.1 / UI-UX 1.1), belum di-commit.
- Berikutnya: langkah 17 SCR-13 pengawas, setelah user bilang "lanjut".
