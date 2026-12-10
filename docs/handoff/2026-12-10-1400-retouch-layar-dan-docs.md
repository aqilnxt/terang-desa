---
status: done
done: 2026-12-10 19:17
picked_up: 2026-12-10 14:03
created: 2026-12-10 14:00 WIB
source: code
project: terang-desa
class: B
focus: Lanjut cek dan retouch layar Terang Desa yang belum ditinjau (S-01 bawah hero, S-08 sampai S-13), lalu tulis docs (vibe Step 3 second pass + 4B)
---

# Handoff: Retouch layar sisa + tulis docs Terang Desa

## Tujuan
Semua layar di kanvas FigCraft sudah ditinjau user dan di-retouch bila perlu, lalu dokumen BRD/PRD/SRS/TDD/API-SPEC/UI-UX ditulis dari desain yang sudah fix sehingga MAP.md bisa ditandai `Docs: WRITTEN`. Kode belum boleh ditulis sebelum itu (AGENTS.md §5.2d).

## Keputusan
- Lomba Techcomfest 2027 Web App, Sub-tema 1 (SDG 16), deadline 18 Des 2026 23.59 WIB. Tim 3 orang. Tanpa template.
- Alur `/vibe`: code mode, kanvas FigCraft, kelas B, add-on lomba, platform web. Design dulu, docs sesudahnya.
- Desain FIXED di V1 Hangat. DESIGN.md sekarang 2.4 (dibaca dari variabel kanvas, entri komponen ditambah per retouch).
- Warna: oranye mandarin terang, tanpa oranye gelap; teks di atas oranye selalu charcoal. Gradien hanya untuk scrim foto.
- Cara kerja redesign: draft langsung di page 02 Screens di samping layar aslinya (bukan page terpisah), user pilih, lalu jadikan komponen dulu di 01 Components, baru dipasang ke semua ukuran. Draft sisa dihapus. (Juga tersimpan di memori Claude.)
- Uang di layar publik pakai format pendek (Rp185 jt, Rp157,25 jt, Rp1,32 M). Ini sudah diterapkan di S-03, S-04, S-07.
- Foto: Unsplash (lisensi bebas; Q-LOMBA-6 masih Open, tidak blocking). Foto sawah hanya di banner Lapor footer; hero beranda pakai foto udara desa; tiap tempat punya foto sendiri.
- Retouch yang sudah disetujui dan dikerjakan hari ini: navbar mobile (tombol Lapor SM), S-02 isi (komponen Isi desa = Draft B + kotak uang terpakai dari Draft C), S-03 (filter status, legenda peta, pin titik, 1920 tiga kolom, peta sticky, kartu alarm tanpa border merah), S-04 (komponen Laporan proyek, kartu Anggaran dibuang, slider 16:9), S-05 (form 3 bagian, kolom Setelah kirim, Proyek terpilih), S-06 (Isi laporan, kartu proyek, contoh nomor tiket), S-07 (jejak urut terbaru per bulan, selisih, objek link).

## Saran yang belum diputuskan
- Variasikan foto jalan beton yang dipakai di banner Judul proyek, kartu proyek default, timeline, dan slider sesudah (semua proyek Rabat beton, jadi masih wajar).
- Masukkan data contoh baru ke `docs/design/00-INVENTORY.md`: keterangan laporan TD-2612-0417 ("Jalan di depan rumah sudah tiga minggu dibiarkan setengah jadi...") dan selisih di jejak perubahan.
- Cek format uang di layar internal (S-09 sampai S-13); tabel anggaran S-10 wajar tetap angka penuh.

## Konteks dan batasan
- Stack rencana: Next.js App Router, TypeScript, Tailwind, Supabase, Leaflet + OSM, Recharts, Vercel (lihat AGENTS.md §1).
- Aturan khusus: AGENTS.md (§5.2d design gate, §5.9 auto-log progress.md via log-skill-lomba). Ubah DESIGN.md hanya atas permintaan user, bump versi +0.1 dan tambah baris Change Log.
- Deadline: 18 Des 2026 23.59 WIB.
- FigCraft 0.20: app harus jalan dengan `--control 47123` dan jendelanya terlihat (kalau tidak, muncul error "timed out waiting for the UI"). MCP figcraft di `~/.claude.json` pakai `figcraft-cli mcp --attach 47123`.
- Skrip pembangun ada di `~/.cache/terang-desa-builder/` (fc.py klien MCP dengan retry, lib.py, draftlib.py, d02.py, isi_desa.py, s03fix.py s.d. s07fix.py). Export pratinjau ke `compare/` di folder itu.
- Saat sebuah layar jadi lebih tinggi, geser baris frame di bawahnya agar jarak tetap minimal 200 px (sudah dilakukan untuk S-02, S-05).

## Dokumen terkait
- `docs/design/terang-desa.figcraft`: kanvas (page 00 Design System, 01 Components, 02 Screens, 03 Logo).
- `docs/design/MAP.md`: status desain/docs, daftar komponen + node id, daftar layar + komponennya.
- `docs/DESIGN.md` 2.4: token + entri komponen (Isi desa, Filter status, Legenda peta, Laporan proyek, Proyek terpilih, Setelah kirim, Isi laporan, catatan halaman S-03 s.d. S-07).
- `docs/design/00-INVENTORY.md`: inventori layar, data contoh.
- `docs/99-LOMBA.md`: aturan lomba, Q-LOMBA-6.
- `progress.md`: log harian 2026-12-10 berisi tiap retouch beserta node id.
- `.agent/vibe-state.md`: status alur vibe.

## Dokumen yang perlu diperbarui
- `docs/design/00-INVENTORY.md`: data contoh baru (keterangan TD-2612-0417, selisih jejak) bila user setuju.

## Status
- Sudah: desain fix V1; semua retouch di atas terpasang di 5 ukuran + state terkait; DESIGN.md 2.4, MAP.md, progress.md diperbarui.
- Belum: tinjauan S-01 bagian bawah hero, S-08 masuk, S-09 sampai S-13 internal; vibe Step 3 second pass + Step 4B (BRD/PRD/SRS/TDD/API-SPEC/UI-UX); MAP masih `Docs: PENDING`; semua perubahan belum di-commit.

## Asumsi yang harus dicek di repo
- [ ] Branch `main`, perubahan belum di-commit (`docs/DESIGN.md` masih untracked, MAP/progress/99-LOMBA/vibe-state modified). Commit hanya bila user minta (lihat `.agent/rules/git.md`).
- [ ] Node id komponen di MAP.md masih cocok dengan kanvas (FigCraft bisa mengubah id kalau file dibuka ulang dari versi lain).
- [ ] FigCraft sedang terbuka dengan file `docs/design/terang-desa.figcraft` dan port 47123 aktif.

## Langkah berikutnya
1. Baca MAP.md, progress.md (entri 2026-12-10), dan DESIGN.md bagian komponen supaya paham pola retouch.
2. Tanya user layar mana yang mau dicek berikutnya (S-01 bawah hero atau S-08 sampai S-13). Untuk tiap layar: export 1440 + 360 dari FigCraft, beri penilaian singkat bernomor, tunggu persetujuan, baru kerjakan.
3. Saat mengerjakan: ubah/buat komponen dulu, pasang di semua ukuran, cek export, geser baris bawah bila tumpang, lalu catat DESIGN.md (+0.1), MAP.md, progress.md.
4. Setelah user bilang tinjauan selesai: jalankan `/vibe` di folder ini untuk Step 3 second pass + 4B, sampai MAP `Docs: WRITTEN`.

## Pertanyaan terbuka
- Q-LOMBA-6 (boleh aset pihak ketiga seperti foto Unsplash) masih Open, tidak blocking; jalur konfirmasi narahubung rulebook §K.
- Apakah data contoh baru dimasukkan ke 00-INVENTORY.
- Apakah foto jalan beton yang berulang perlu divariasikan.

## Suggested skills
- `vibe:vibe`: melanjutkan Step 3 second pass + 4B setelah tinjauan layar selesai.
- `aqil-better-interface`: menilai layar sebelum menyarankan retouch.
- `antislop-ui`: menghindari pola desain generik saat bikin draft.
- `humanize:humanize`: saat menulis teks docs lomba yang akan dibaca juri.

## Hasil pengecekan (pickup)
- [x] Branch `main`, satu commit (`c162458`); DESIGN.md, 00-INVENTORY, REFERENCES, kanvas, versions, handoff masih untracked; MAP/progress/99-LOMBA/vibe-state modified. Belum di-commit.
- [x] Node id komponen cocok dengan kanvas (dicek acak: Button 473, Hero beranda 44923, Isi laporan 53669, Sumber data 41038).
- [x] FigCraft terbuka di port 47123 dengan `docs/design/terang-desa.figcraft` (page aktif 02 Screens, tidak dirty).
- Perubahan sejak handoff: tidak ada commit baru.

## Progres setelah pickup
- Tinjauan + retouch selesai: S-08, S-01 bawah hero, S-09, S-10, S-11, S-12, S-13 (DESIGN.md 2.4 → 3.1; rincian di progress.md 2026-12-10).
- Saran yang belum diputuskan: data contoh baru masuk 00-INVENTORY (disetujui user); format uang internal dicek per layar; variasi foto jalan beton tidak dikerjakan.
- Sisa tujuan: `/vibe` Step 3 second pass + 4B sampai MAP `Docs: WRITTEN`. Status handoff tetap picked-up sampai itu selesai.

## Selesai
- Docs 01–06 ditulis lewat /vibe di sesi lain (commit `2f6fed9`), MAP `Docs: WRITTEN`.
