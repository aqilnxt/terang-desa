---
status: done
done: 2026-12-10 19:17
picked_up: 2026-12-10 17:42
created: 2026-12-10 17:41 WIB
source: code
project: terang-desa
class: B
focus: Jalankan /vibe Step 3 second pass + Step 4B untuk menulis BRD, PRD, SRS, TDD, API-SPEC, UI-UX dari desain yang sudah fix, sampai MAP.md Docs: WRITTEN
---

# Handoff: Tulis docs Terang Desa lewat /vibe

## Tujuan
Desain sudah fix dan semua layar S-01 sampai S-14 sudah ditinjau, diaudit, dan di-commit. Sesi berikutnya menjalankan `/vibe` (Step 3 second pass + 4B) untuk menulis docs dari kanvas sampai `docs/design/MAP.md` bertanda `Docs: WRITTEN`. Kode belum boleh ditulis sebelum itu (AGENTS.md §5.2d).

## Keputusan
- Lomba Techcomfest 2027 Web App, Sub-tema 1 (SDG 16), deadline submit 18 Des 2026 23.59 WIB, feature freeze internal 16 Des 2026 23.59. Tim 3 orang, nama tim **freelabs.id**.
- Desain FIXED di V1 Hangat. DESIGN.md sekarang **3.3**; semua retouch hari ini tercatat di Change Log-nya dan di progress.md (2026-12-10).
- Layar final: S-01 s.d. S-13 plus layar baru **S-14 Tentang Terang Desa** (satu halaman: tentang, pengelola & kontak, kebijakan privasi, kredit & sumber data). Footer publik punya tautan Kebijakan privasi.
- **Q-LOMBA-6 Closed** (99-LOMBA 0.4): aset berlisensi bebas boleh (Unsplash, Lucide ISC, Inter OFL); kredit foto wajib dicantumkan di S-14 dan/atau README.
- Satu pemilik angka: Dana terpakai/realisasi pos diubah hanya di S-10 (Anggaran); form Update progres S-11 menampilkannya baca-saja.
- Tabel anggaran S-10 bertingkat bidang → pos (varian Tabel Row Terbuka, Row Pos). Uang di tabel admin angka penuh, di layar publik dan kartu 360 format pendek (Rp185 jt, Rp1,32 M). Papan proyek S-01 pengecualian angka penuh.
- Badge sidebar hanya untuk hal yang perlu ditindak (Laporan, Alarm). Navigasi sesuai peran: varian Sidebar Rail Pengawas dan Bottom bar Aktif=Wilayah untuk S-13.
- Gagal login S-08: satu banner "Email atau kata sandi salah" tanpa error per kolom; kunci akun 15 menit setelah 5 kali gagal (catat sebagai RULE di SRS).
- Alarm di S-01 bagian "Perlu diperhatikan" (Draft B, komponen Kartu proyek lebar).
- Elemen yang disembunyikan (visible off) di frame bukan bagian desain; jangan dibuat di docs maupun kode.

## Saran yang belum diputuskan
- Kriteria alarm "selisih dana vs fisik > 30 poin atau > 30 hari tanpa update" pernah ditulis Claude di draft (dibuang). Angka ambang alarm belum diputuskan user; tanyakan saat menulis SRS.
- Posisi garis "Hari ini" di Jadwal proyek dihitung di kode dari tanggal mulai, target, dan hari ini (di kanvas posisinya tetap).

## Konteks dan batasan
- Stack: Next.js App Router, TypeScript, Tailwind, Supabase (Postgres, Auth, Storage), Leaflet + OSM, Recharts, Vercel (AGENTS.md §1).
- Aturan khusus: AGENTS.md (§2 urutan tulis docs, §5.2d design gate, §5.9 auto-log via log-skill-lomba). DESIGN.md diubah hanya atas permintaan user.
- FigCraft 0.20 harus jalan dengan `--control 47123` dan jendela terlihat. Skrip pembangun di `~/.cache/terang-desa-builder/` (fc.py, lib.py, tidy02.py untuk merapikan page 02 Screens).
- Keterbatasan FigCraft: mengikat variabel warna ke teks di dalam instance tidak berlaku (warna kembali ke main); teks merah memakai hex token error-text #B42A20. Di kode tetap pakai token.

## Dokumen terkait
- `docs/design/MAP.md`: status, komponen + node id, layar S-01 s.d. S-14 + komponennya (Route dan Doc ref masih kosong, diisi saat docs).
- `docs/DESIGN.md` 3.3: token + catatan per halaman (S-01, S-03 s.d. S-14).
- `docs/design/00-INVENTORY.md`: inventori layar + data contoh (pos anggaran Bidang 2 dan 4, tanggal update proyek, ringkasan AI, kontak S-14).
- `docs/99-LOMBA.md` 0.4: aturan lomba, kriteria penilaian, Q-LOMBA lain yang masih Open.
- `progress.md`: log 2026-12-10 berisi setiap retouch dan keputusan.
- `docs/handoff/2026-12-10-1400-retouch-layar-dan-docs.md`: handoff sebelumnya (retouch selesai, bagian docs dilanjutkan di sini).

## Status
- Sudah: retouch S-01 s.d. S-13, layar baru S-14, audit design.audit (spacing ke token, font ke skala), cek export semua ukuran dan 47 footer, variasi foto S-04, Q-LOMBA-6 ditutup. Semua di-commit (terakhir `0e607ec`).
- Belum: `/vibe` Step 3 second pass + 4B; MAP.md masih `Docs: PENDING`; daftar kredit semua foto Unsplash yang dipakai belum dikumpulkan (dibutuhkan saat kode/README).

## Asumsi yang harus dicek di repo
- [ ] Branch `main`, working tree bersih, commit terakhir `0e607ec`.
- [ ] `.agent/vibe-state.md` menunjukkan posisi alur vibe (desain fixed, docs pending).
- [ ] FigCraft terbuka dengan `docs/design/terang-desa.figcraft` bila vibe perlu membaca kanvas.

## Langkah berikutnya
1. Baca AGENTS.md, progress.md (entri 2026-12-10), MAP.md, DESIGN.md bagian catatan halaman.
2. Jalankan `/vibe` di folder ini dan ikuti Step 3 second pass + 4B, urutan tulis 01 → 02 → 03 → 04 → 06 → 05 (AGENTS.md §2.1).
3. Masukkan keputusan di atas ke doc pemiliknya (mis. aturan kunci akun dan pemilik angka realisasi ke SRS, S-14 dan route ke UI-UX). Tanya user untuk ambang alarm.
4. Isi kolom Route dan Doc ref (SCR-xx) di MAP.md, lalu tandai `Docs: WRITTEN`; perbarui progress.md Documentation Status.

## Pertanyaan terbuka
- Ambang angka alarm (selisih poin dan hari tanpa update).
- Q-LOMBA lain di 99-LOMBA yang masih Open (mis. Q-LOMBA-1 data fiktif), cek saat menulis BRD.

## Suggested skills
- `anthropic-skills:vibe`: menjalankan Step 3 second pass + 4B.
- `anthropic-skills:humanize`: merapikan teks docs yang dibaca juri.
- `aqil-better-writing`: menulis copy dan teks error di UI-UX.

## Hasil pengecekan (pickup)
- [x] Branch `main`, commit terakhir `0e607ec`; working tree bersih kecuali file handoff ini (untracked).
- [ ] `.agent/vibe-state.md`: Stage masih `5C.3 components gate`; belum mencatat gate "fix V1" walau MAP.md sudah `Design status: FIXED`, `Docs: PENDING`.
- [ ] FigCraft: tidak dicek; skill `vibe` tidak terpasang di sesi ini (hanya ada salinan lama di `~/.claude/skills/.trash/`), jadi Step 3 second pass + 4B belum bisa dijalankan.
- Perubahan sejak handoff: tidak ada (dibuat 1 menit sebelum pickup).

## Selesai
- Docs 01–06 ditulis lewat /vibe di sesi lain (commit `2f6fed9`), MAP `Docs: WRITTEN`.
