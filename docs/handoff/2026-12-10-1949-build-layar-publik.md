---
status: picked-up
picked_up: 2026-12-10 19:51
created: 2026-12-10 19:49 WIB
source: code
project: terang-desa
class: B
focus: Commit langkah 6 (SCR-01 Beranda), lalu lanjut bangun layar langkah 7 dan seterusnya sesuai urutan eksekusi
---

# Handoff: Lanjut build Terang Desa dari langkah 7

## Tujuan
Menyelesaikan aplikasi Terang Desa sesuai urutan 29 langkah di bawah sampai submit Techcomfest 18 Des 2026 23.59 WIB. Langkah 1 sampai 6 sudah jadi; sesi berikutnya mulai dengan meng-commit langkah 6 lalu mengerjakan langkah 7 (SCR-02 Halaman desa) satu per satu, tiap langkah dicek di browser dan dicatat di progress.md.

## Keputusan
- Desain FIXED (V1 Hangat) dan semua docs Approved: BRD 1.0, PRD 1.0, SRS 1.1, TDD 1.2, API-SPEC 1.0, UI-UX 1.0, 99-LOMBA 1.0, DESIGN 3.3. MAP.md `Docs: WRITTEN`, jadi kode boleh ditulis.
- Package manager npm. Next.js 16.5 App Router + TypeScript + Tailwind 4, Supabase, Leaflet + OSM, Recharts, Vercel.
- Supabase lokal selama pengembangan; project cloud baru dibuat menjelang submit 16–17 Des (TDD ADR-11, checklist TDD §9.4).
- Komponen UI dibuat sendiri, tanpa UI kit atau template (TDD ADR-05, Q-LOMBA-4 Closed).
- Ringkasan AI (F-18) ditunda, tetap dibuat setelah fitur Must dan Should; dikerjakan di langkah 22 hanya kalau 1–21 beres.
- Ambang alarm dan rumus skor mengikuti SRS RULE-01 dan RULE-02 (sudah dipakai di view database).
- Kerja per langkah di branch fitur (aturan `.agent/rules/git.md`: lebih dari satu kontributor → branch). Commit hanya saat user minta.
- Urutan eksekusi yang disetujui user (dikerjakan satu per satu):
  - 7 SCR-02 desa · 8 SCR-03 proyek + peta · 9 SCR-04 detail + slider · 10 SCR-05 lapor + batas laporan · 11 SCR-06 lacak
  - 12 SCR-08 masuk + kunci akun + proteksi peran · 13 SCR-09 dasbor admin · 14 SCR-10 anggaran · 15 SCR-11 proyek + progres + QR · 16 SCR-12 laporan · 17 SCR-13 pengawas (checkpoint MVP 14 Des)
  - 18 SCR-07 jejak · 19 SCR-14 tentang + kredit foto · 20 cek responsif/aksesibilitas/motion · 21 checklist security.md §3 dan launch.md §3
  - 22 ringkasan AI bila sempat · 23 Supabase cloud + Vercel · 24 uji Demo Script di URL demo + scan QR · 25 feature freeze 16 Des 23.59
  - 26 rekam video · 27 README + repo · 28 submit 18 Des · 29 jaga project tetap aktif sampai 6 Jan

## Saran yang belum diputuskan
- Pembagian kerja 3 orang (fondasi/backend, layar publik, layar internal); peran anggota masih Q-BRD-1.
- Merge `chore/scaffold` dan `feat/beranda` ke `main` belum ditanyakan ke user.

## Konteks dan batasan
- Stack dan struktur: AGENTS.md §1 (Commands sudah terisi), TDD §1 layer: halaman di `src/app`, logika di `src/server/services`, akses data di `src/server/repositories`, komponen di `src/components`.
- Cache Components aktif di next.config: data dinamis di Server Component harus di dalam `<Suspense>` (lihat `src/app/page.tsx`).
- Jangan beri nama spacing `xs`–`4xl` di `@theme`: bentrok dengan `max-w-*` Tailwind. Pakai skala angka (1=4px, 2=8, 3=12, 4=16, 6=24, 8=32, 12=48, 16=64).
- Kelas `hidden` kalah dari `inline-flex` bawaan Button; sembunyikan tombol per ukuran lewat wrapper div.
- `next.config.ts` mematikan `agentRules` dan `experimental.agentUpgrade`; tanpa itu `next dev` menyisipkan blok ke AGENTS.md.
- Supabase lokal di port 553xx (54321 dipakai project lain, lynko-mobile; jangan dimatikan). CLI terpasang v2, jadi push ke cloud memakai `--linked`.
- Teks dan struktur layar diambil dari kanvas FigCraft (`docs/design/terang-desa.figcraft`, frame di MAP.md). Skrip pembaca kanvas ada di `~/.cache/terang-desa-builder/` (lib.py, fc.py; FigCraft harus terbuka dengan `--control 47123`).
- Deadline submit 2026-12-18 23:59 WIB; feature freeze 2026-12-16 23:59.

## Dokumen terkait
- `AGENTS.md`: aturan kerja, Commands, struktur folder.
- `docs/design/MAP.md`: frame terpilih per layar, route, komponen + Code path.
- `docs/05-UI-UX.md` §5.1 teks error, §7 SCR-xx; `docs/06-API-SPEC.md` endpoint API-xx; `docs/03-SRS.md` FR dan RULE.
- `docs/04-TDD.md` §4 skema, §9.4 checklist pindah ke cloud.
- `progress.md`: log tiap langkah 2026-12-10 (apa yang dibuat, dependency, yang belum terverifikasi).
- `supabase/migrations/20261210000000_skema_awal.sql`, `supabase/seed.sql`, `scripts/seed-akun.mjs`, `supabase/seed-foto/KREDIT.md`.

## Status
- Sudah: langkah 1–5 di-commit di branch `chore/scaffold` (389e2a7, 9753b7b). Langkah 6 SCR-01 Beranda selesai di branch `feat/beranda` tetapi BELUM di-commit (16 file berubah, termasuk hapus blok Next.js dari AGENTS.md).
- Belum: commit langkah 6; navbar melayang SCR-01 belum terverifikasi (panel browser tersembunyi saat tes); langkah 7–29.

## Asumsi yang harus dicek di repo
- [ ] Branch aktif `feat/beranda` dengan perubahan langkah 6 belum di-commit; `main` masih di 9843818.
- [ ] Supabase lokal jalan (`supabase status` di folder project, API di 127.0.0.1:55321); kalau tidak, `supabase start` lalu `npm run db:reset`.
- [ ] `.env.local` ada dan berisi URL serta kunci Supabase lokal, `IP_HASH_SALT`, `SEED_PASSWORD`.
- [ ] Konfigurasi preview browser ada di `/home/aqilnxt/my-computer/01-projects/.claude/launch.json` (nama `terang-desa`, port 3000), di luar repo.

## Langkah berikutnya
1. Baca AGENTS.md, progress.md (entri 2026-12-10), MAP.md baris S-02.
2. Tanya user commit langkah 6 di `feat/beranda`; setelah commit, cek navbar melayang dengan panel browser terlihat (scroll melewati hero, kapsul muncul).
3. Kerjakan langkah 7 SCR-02 Halaman desa (Judul desa + Isi desa, API-02): ambil teks dari frame `S-02-desa/1440` dan `/360`, buat repository + service + route handler, cek 360–1920 di browser, lint, typecheck, build, catat progress.md, isi Code path di MAP.md.
4. Lanjut langkah berikutnya sesuai urutan, satu per satu, menunggu "lanjut" dari user.

## Pertanyaan terbuka
- Q-BRD-1 peran anggota tim; Q-SRS-1 batas jumlah foto dan panjang teks; Q-SRS-2 pilihan bidang di form Tambah proyek; Q-TDD-2 URL demo; Q-UIUX-1 teks dan kredit halaman Tentang; Q-LOMBA-1 boleh data fiktif.

## Suggested skills
- `aqil-build-design`: membangun layar dari frame FigCraft dengan token dan komponen yang sudah ada.
- `anthropic-skills:built-in-browser`: cek tiap layar di browser pane pada 360 sampai 1920.
- `antislop-ui`: menjaga tampilan tidak generik saat menerjemahkan desain ke kode.
- `aqil-better-accessibility`: langkah 20, cek keyboard, fokus, dan kontras.

## Disensor
- `[DISENSOR: kata sandi akun seed]`: ada di `SEED_PASSWORD` di `.env.local`.
- `[DISENSOR: kunci Supabase lokal]`: ada di `.env.local` (dibuat dari `supabase status`).

## Hasil pengecekan (pickup)
- [x] Branch aktif `feat/beranda`, perubahan langkah 6 belum di-commit; `main` di 9843818.
- [x] Supabase lokal jalan, API di 127.0.0.1:55321 (imgproxy dan pooler mati; tidak dipakai).
- [x] `.env.local` ada: URL + kunci Supabase, `IP_HASH_SALT`, `SEED_PASSWORD` (plus `ANTHROPIC_*`, `NEXT_PUBLIC_SITE_URL`).
- [x] `launch.json` ada dengan nama `terang-desa`, port 3000.
- Perubahan sejak handoff: tidak ada commit baru.
- Sync check: commit langkah 1–5 (389e2a7, 9753b7b) ada di `chore/scaffold`, belum di `main`. Docs stale menurut Derived from: TDD 1.2, API-SPEC 1.0, UI-UX 1.0 (diturunkan dari SRS 1.0, SRS sekarang 1.1).

## Hasil pengecekan (pickup ulang 2026-12-11)
- [x] Handoff sudah `picked-up` 2026-12-10 19:51; status dibiarkan, tujuan (langkah 1–29) belum selesai.
- [ ] Branch `feat/beranda` sudah tidak aktif: sekarang `feat/internal-auth`.
- Perubahan sejak handoff: langkah 6–13 sudah di-commit (e3472f0 … 633d932, plus 1dabdcc docs Q-SRS-1/2). Langkah 14 SCR-10 Kelola anggaran selesai dan terverifikasi menurut progress.md, belum di-commit. Berikutnya langkah 15 SCR-11.
- Sync check: commit langkah 6–14 belum ada di `main` (merge ditunda). Stale: 06-API-SPEC dan 05-UI-UX (diturunkan dari SRS 1.0 / TDD 1.0; sekarang SRS 1.3, TDD 1.6).
