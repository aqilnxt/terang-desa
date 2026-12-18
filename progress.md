# progress.md

> Current Status, Documentation Status, Unfinished, Blockers: replace on every update.
> Decisions, Known Issues, Log: append only (log-skill-lomba).

---

## Current Status

- **Phase**: Build (docs ditulis, siap scaffold)
- **Active task**: Langkah 16 SCR-12 Kelola laporan selesai (branch feat/internal-auth, belum di-commit); berikutnya langkah 17 SCR-13 dasbor pengawas
- **Deadline**: 2026-12-18 (7 days left) — mirror of BRD §7
- **Feature freeze**: 2026-12-16 23:59 — mirror of 99-LOMBA §1
- **Last updated**: 2026-12-11

### Documentation Status

| Document | Status | Version | Derived from | Blocking Q |
|---|---|---|---|---|
| 00-PROMPT-AWAL | Approved | 1.0 | — | 0 |
| DESIGN | Approved | 4.4 | versions/V1-hangat.md 1.0 | 0 |
| 01-BRD | Approved | 1.1 | PROMPT-AWAL 1.0, DESIGN 3.3, 99-LOMBA 1.0 | 0 |
| 02-PRD | Approved | 1.1 | BRD 1.0, PROMPT-AWAL 1.0, DESIGN 3.3, MAP (Design FIXED V1 Hangat) | 0 |
| 03-SRS | Approved | 1.4 | PRD 1.0, DESIGN 3.3 | 0 |
| 04-TDD | Approved | 1.8 | SRS 1.4, PROMPT-AWAL 1.0 | 0 |
| 06-API-SPEC | Approved | 1.1 | SRS 1.3, TDD 1.7 | 0 |
| 05-UI-UX | Approved | 1.8 | PRD 1.0, SRS 1.4, API-SPEC 1.1, DESIGN 3.9 | 0 |
| 99-LOMBA | Approved | 1.1 | PROMPT-AWAL 1.0, PRD 1.0, TDD 1.0 | 0 |

### Unfinished

- 06-API-SPEC dan 05-UI-UX: Derived from TDD 1.0 / SRS 1.0, sekarang TDD 1.6 dan SRS 1.3 (stale, belum dicek isinya)
- (selesai 2026-12-15) `feat/internal-auth` (berisi `feat/beranda`) di-merge fast-forward ke `main`, di-push ke `aqilnxt/terang-desa`

### Blockers

- (none)

---

## Decisions

| ID | Date | Decision | Reason | Ref |
|---|---|---|---|---|
| DEC-1 | 2026-12-08 | Hijau & merah hanya versi terang (success #34D27B, error #FF5C5C); teks di atasnya dan teks status/validasi charcoal | Permintaan user | versions/V1-hangat.md 0.6 |
| DEC-2 | 2026-12-08 | orange-500 = #F36823 (secondary, accent-strong); teks di atasnya tetap charcoal | Permintaan user | versions/V1-hangat.md 0.7 |
| DEC-3 | 2026-12-08 | Tipografi skala ringkas: h1 22, h2 18, h3 16, kpi 28, display 32; label & nav Medium; caption tetap #5E636D | Spec user; display/h2/ukuran mobile/warna caption dipilih user dari opsi | versions/V1-hangat.md 0.8 |
| DEC-4 | 2026-12-09 | orange-500 = #FF7F2A (menggantikan DEC-2); teks di atasnya tetap charcoal (6.77:1) | Permintaan user | versions/V1-hangat.md 0.9 |
| DEC-5 | 2026-12-09 | orange-700 #B8500E (color/text-accent) hanya untuk teks aksen di atas putih; pengecualian dari 0.4 | Label Header kolom oranye seperti referensi tanpa gagal kontras; user menyerahkan pilihan ke Claude dan menyetujui | versions/V1-hangat.md 0.10 |
| DEC-6 | 2026-12-09 | Nav aktif/hover: accent-strong = orange-600 #C95000 dengan teks & ikon putih (4.53:1); pengecualian kedua dari 0.4 | Permintaan user (teks terang seperti R-01); user memilih opsi oranye lebih tua agar lolos AA, bukan putih di #FF7F2A (2.52:1) | versions/V1-hangat.md 0.11 |
| DEC-7 | 2026-12-09 | Nav aktif/hover: accent-strong kembali ke orange-500 #FF7F2A dengan teks putih (2.52:1, gagal AA); menggantikan DEC-6, orange-600 dihapus | Permintaan user: pakai oranye yang sudah ada, #C95000 terlalu gelap; risiko kontras sudah dijelaskan sebelumnya | versions/V1-hangat.md 0.12 |
| DEC-8 | 2026-12-09 | orange-500 = #F97D37 (menggantikan DEC-4); orange-700 & text-accent dihapus (menggantikan DEC-5), label Header kolom pakai color/secondary | Permintaan user | versions/V1-hangat.md 0.13 |
| DEC-9 | 2026-12-09 | Nav aktif/hover lembut: accent-strong = orange-50 #FFF5EE, teks & ikon charcoal (15.89:1), batang aksen oranye; Lapor jadi satu-satunya pill oranye solid. Menggantikan DEC-7 | User memilih "Nav aktif lembut" dari opsi saran A #7 | versions/V1-hangat.md 0.14 |
| DEC-10 | 2026-12-09 | Tanggal "hari ini" di semua sampel data = Selasa, 8 Des 2026 | Pilihan user (saran A #4) | canvas |
| DEC-11 | 2026-12-09 | Foto sementara dari Unsplash, diganti foto sendiri sebelum submit | Pilihan user; Rulebook §G.4 aset harus milik peserta | canvas |
| DEC-12 | 2026-12-09 | Label Header kolom charcoal (text-primary), ikon tetap oranye. Menggantikan bagian label di DEC-8 | User memilih dari saran C #25 (oranye di putih 2,62:1 gagal AA) | versions/V1-hangat.md 0.15 |
| DEC-13 | 2026-12-09 | Design FIXED: V1 Hangat; DESIGN.md 1.0 dari variables kanvas; 26 frame terpilih di MAP.md | Perintah user "fix v1" | docs/design/MAP.md, docs/DESIGN.md 1.0 |
| DEC-14 | 2026-12-10 | Supabase lokal selama pengembangan; project cloud dibuat menjelang submit (16–17 Des) | Project cloud gratis bisa di-pause kalau lama tidak dipakai | TDD 0.2 ADR-11 |
| DEC-15 | 2026-12-10 | Format pendek miliar dibulatkan biasa (Rp1.318.000.000 → Rp1,32 M) | Keputusan user, sesuai UI-UX §3 | KI-1 |
| KI-2 | 2026-12-10 | Nomor tiket berurutan (RULE-03) mudah ditebak: siapa pun bisa melihat keterangan dan foto laporan orang lain lewat lacak (nama dan WhatsApp tetap tersembunyi). Diterima user untuk lomba, mitigasi diputuskan nanti | Open | RULE-03, FR-08 |
| DEC-16 | 2026-12-10 | Strip skor SCR-02: Tindak lanjut laporan tanpa keterangan "x dari y" | Keputusan user; jumlah laporan tidak terbaca publik (RLS), tanpa ubah skema | FR-23 |
| DEC-17 | 2026-12-10 | View `v_laporan_publik` (tanpa data pribadi) untuk laporan di halaman publik | Persetujuan user; API-04 butuh laporan publik, ADR-02 minta lewat view | TDD 1.3 §4 |
| DEC-18 | 2026-12-10 | Laporan warga: maks 3 foto, keterangan maks 1000 karakter | Keputusan user (Q-SRS-1 bagian laporan) | SRS 1.2 FR-06 |
| DEC-19 | 2026-12-10 | Teks SCR-05 mengikuti RULE-10: WhatsApp tidak dipakai mengirim pesan; janji "paling lambat 3 hari kerja" dibuang | Keputusan user; kanvas menjanjikan hal yang tidak dilakukan sistem | RULE-10, S-05 |
| DEC-20 | 2026-12-10 | Lacak tiket memakai service role di server: baca satu laporan per tiket (tanpa nama, WhatsApp, ringkasan AI) + signed URL foto 60 menit | Keputusan user; foto laporan di bucket privat butuh kunci untuk ditandatangani | TDD 1.4 ADR-02 |
| DEC-21 | 2026-12-10 | Kunci akun lewat fungsi SQL security definer (`cek_kunci`, `catat_gagal_masuk`, `reset_gagal_masuk`), bukan service role | Keputusan user; RULE-05 dicek sebelum ada sesi | TDD 1.5 ADR-07 |
| DEC-22 | 2026-12-10 | Update progres: foto wajib 1–5, catatan wajib 20–1000 karakter (ikut kanvas S-11b) | Keputusan user, Q-SRS-1 Closed | SRS 1.3 FR-15 |
| DEC-23 | 2026-12-10 | Form Tambah proyek punya pilihan bidang, bawaan Bidang 2 | Keputusan user, Q-SRS-2 Closed | SRS 1.3 FR-14 |
| DEC-24 | 2026-12-10 | Nama proyek tetap 3–120 karakter (SRS + DB); petunjuk "Maksimal 80 karakter" di kanvas S-11a tidak dipakai | Keputusan user | SRS FR-14 |
| DEC-25 | 2026-12-10 | Foto diperkecil di browser sebelum dikirim (lapor + progres), server tetap batas 5 MB | Keputusan user; batas body Vercel ~4,5 MB | TDD 1.6 ADR-12 |
| DEC-26 | 2026-12-11 | Ubah realisasi tanpa isian "Alasan perubahan" (kanvas S-10a); modal hanya anggaran + realisasi + pratinjau jejak | Keputusan user; SRS FR-13, API-14, dan tabel jejak tidak punya alasan | SRS FR-13 |
| DEC-27 | 2026-12-11 | Kelola anggaran tanpa tab Pendapatan (kanvas S-10); total pendapatan di kartu angka atas | Keputusan user; pendapatan hanya satu angka total | S-10 |
| DEC-28 | 2026-12-11 | Foto progres diunggah dengan sesi admin lewat policy Storage baru (`admin_unggah_progres`, `admin_hapus_progres`: folder pertama = proyek desa admin), bukan service role | Keputusan user; ADR-02 tetap utuh | migration 20261211000000, FR-15 |
| DEC-29 | 2026-12-11 | Form proyek ikut SRS FR-14: isian Lokasi (teks) + Pelaksana ditambah, titik peta opsional, "Foto kondisi awal" kanvas S-11a tidak dipakai | Keputusan user; foto masuk lewat Update progres | SRS FR-14, API-17 |
| DEC-30 | 2026-12-11 | QR papan berisi `${SITE_URL}/proyek/{id}` (API-20), bukan URL pendek `/p/RBT-03` di kanvas S-11c | Keputusan user; tanpa route baru | API-20, FR-16 |
| DEC-31 | 2026-12-11 | Foto laporan di area admin dibaca dengan sesi admin lewat policy Storage `admin_baca_foto_laporan`, bukan service role | Keputusan user; ADR-02 tetap utuh | TDD 1.7 ADR-09, API-22 |

---

## Known Issues

| ID | Date | Issue | Status | Ref |
|---|---|---|---|---|
| KI-1 | 2026-12-10 | `rupiahPendek` membulatkan miliar ke bawah (Rp1.318.000.000 → "Rp1,31 M"), UI-UX §3 dan kanvas menulis "Rp1,32 M". Diperbaiki: dibulatkan biasa (DEC-15) | Fixed | UI-UX §3, FR-02 |

---

## Log Archive Summary

- (empty until first compaction)

---

## Log

### 2026-12-06

#### `chore` — Setup: project initialization
- AGENTS.md, CLAUDE.md, .agent/rules/*, .agent/skills/log-skill-lomba, .agent/skills/icon-search, docs/00-PROMPT-AWAL.md, docs/99-LOMBA.md (pass 1), docs/design/MAP.md, progress.md, .gitignore added
- **Commit**: `chore: initialize project`
- **Verification**: n/a

### 2026-12-08

#### `design` — Design system: hijau & merah terang (ref: DEC-1)
- Canvas FigCraft: primitive green-700, red-600, red-700 diganti green-400, red-300/400/500; success/error terang, on-success/on-error/error-text → charcoal, token baru success-text, error-hover, error-active; swatch halaman 00 disinkron
- Komponen: teks chip Selesai & tren KPI → success-text; ikon/garis error di input, alarm, chip → error; tombol Danger hover/pressed → error-hover/error-active
- docs/design/versions/V1-hangat.md → 0.6
- **Commit**: belum di-commit
- **Verification**: manual — nilai variabel 3 mode dicek dari file tersimpan, tidak ada layer berwarna hijau/merah tua; screenshot belum (jendela FigCraft tidak terlihat)

#### `design` — Logo A "Matahari desa" dipasang
- Draft logo SVG di docs/design/logo-drafts/ (A–E dibuat, user pilih A; B, C, D dihapus; E disimpan sebagai cadangan)
- Canvas: halaman "03 Logo draft"; komponen Logo (Size=24/36, warna di-bind ke color/secondary + color/primary) di halaman 01 Components
- Placeholder logo diganti instance Logo di Header publik (4 varian), Footer publik (2), Kartu QR, Sidebar internal (3); S-09 ikut lewat instance sidebar
- **Commit**: belum di-commit
- **Verification**: manual — screenshot header desktop, footer, sidebar, Kartu QR; file tersimpan

#### `design` — Semua screen S-01–S-13 responsif di canvas
- Halaman "02 Screens": 71 frame. Publik S-01–S-07 di 360/768/1024/1440/1920; internal S-08–S-13 di 360/1024/1440; state & overlay (S-05a/b, S-06a, S-08a, S-10a, S-11a/b/c, S-12a) di 360 + 1440
- S-01 diperluas jadi landing: hero + "Cara kerja" (3 langkah) + peringkat desa; tidak ada halaman landing terpisah
- Dibangun dari script figcraft-cli (komponen + token V1); S-09/1440 buatan tangan diganti versi script
- Didetach dari komponen (lebar bar tidak bisa di-override): Kartu proyek, Progress ganda di S-04, Jadwal mobile S-04, Baris jejak 360, Grafik serapan 360, Kartu QR 360, semua overlay (isi slot)
- **Commit**: belum di-commit
- **Verification**: manual — render headless tiap screen dicek visual, tidak ada id/command gagal; canvas dibuka ulang di app

#### `design` — Halaman logo dirapikan
- Logo E dihapus (canvas + SVG), halaman jadi "03 Logo"
- **Commit**: belum di-commit
- **Verification**: manual — screenshot halaman logo

#### `design` — orange-500 diganti ke #F36823 (ref: DEC-2)
- Canvas: primitive/orange-500 → #F36823 (3 mode); secondary & accent-strong ikut lewat alias; label swatch & catatan komponen disinkron; SVG logo + lembar halaman 03 Logo ikut
- docs/design/versions/V1-hangat.md → 0.7
- **Commit**: belum di-commit
- **Verification**: manual — nilai 3 mode dicek dari file tersimpan; render S-01 & S-09 1440 dicek; kontras charcoal di atas #F36823 5.54:1

#### `design` — Tipografi baru ke semua komponen & screen (ref: DEC-3)
- Token font display/h1/h2/h3/kpi diganti (3 mode); weight & letter-spacing diubah di layer teks: h1 SemiBold -1.5%, display -2%, kpi -2% + tnum, label-sm SemiBold → Medium, label nav → Medium; instance ikut dari komponen
- Spesimen tipografi di halaman 00 disinkron
- docs/design/versions/V1-hangat.md → 0.8
- **Commit**: belum di-commit
- **Verification**: manual — hitung gaya teks per token dari file tersimpan; render S-01 & S-09 1440 dicek

#### `design` — Item nav sidebar jadi pill
- Semua Nav di Sidebar internal (Admin, Pengawas, Rail) + Nav item sidebar (4 state): cornerRadius → radius/full; screen internal ikut lewat instance
- **Commit**: belum di-commit
- **Verification**: manual — screenshot grup Menu utama sidebar

#### `design` — Item nav sidebar disamakan dengan referensi (radius + indikator)
- Revisi dari pill: item nav jadi radius/md (12px); padding kiri-kanan sidebar 24; indikator aktif jadi garis 5×28 menempel di tepi kiri sidebar, sudut kanan bulat (Admin, Pengawas, Rail, Nav item sidebar); indikator tersembunyi di item tidak aktif, tampil di item aktif tiap screen; clip item nav dimatikan
- **Commit**: belum di-commit
- **Verification**: manual — render headless S-11 1440, S-13 1440, S-12 1024 (rail), komponen State=Active; percobaan pertama ketimpa versi lama oleh app saat dibuka ulang, dipasang ulang dan dicek md5 + screenshot app

#### `design` — Tombol ikon top bar disamakan dengan referensi
- Komponen Top bar internal (Desktop, 1024, Mobile): Tombol external-link & Tombol bell dari lingkaran → radius/lg (16) + corner smoothing 0.6; ikon 18 → 16; titik notifikasi 9 → 8, digeser ke bahu kanan atas lonceng (x21 y9); screen ikut lewat instance
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + instance di screen; nilai dicek dari file tersimpan

#### `design` — Menu mobile Header publik disamakan dengan nav sidebar
- Komponen Header publik Size=Mobile menu: 4 item nav dari pill → radius/md (12); indikator Aksen 5×28 di tepi kiri (tampil di item aktif Proyek, tersembunyi di lainnya); clip dimatikan. Varian ini belum dipakai di screen mana pun
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen; nilai dicek dari file tersimpan

#### `design` — Tombol "Update progres" top bar bukan pill lagi
- Komponen Top bar internal (Desktop, 1024): Update progres dari radius/full → radius/lg (16) + corner smoothing 0.6, senada dengan tombol ikon di sebelahnya; screen ikut lewat instance
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + instance S-09/1024; nilai dicek dari file tersimpan

#### `design` — Kolom pencarian top bar bukan pill lagi
- Komponen Top bar internal Size=Desktop: Search radius/full → radius/lg (16) + smoothing 0.6, padding kanan 6 → 8; ikon 18 → 16; chip Ctrl K padding 4/8 (tinggi 24) + smoothing 0.6; screen ikut lewat instance
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + instance S-09/1440; nilai dicek dari file tersimpan

#### `design` — Semua kontrol jadi kotak membulat halus + nav lebih mirip referensi
- Halaman 01 + salinan lepas di 02: Button (semua varian), Icon button, Field input/select/search, tombol ikon (calendar, ellipsis, jam, detail, menu, search, Close), tab nav Header publik (Desktop/Tablet), Pilih desa, Periode, container Segmented → radius/lg (16); item Segmented → radius/md (12); semua + corner smoothing 0.6. Chip status, progress, avatar, badge, titik, tag foto tetap pill
- Nav (sidebar Admin/Pengawas, menu mobile Header publik, Nav item sidebar): padding kiri 16, gap 12, ikon 20/18 → 16, label body-md → body-lg (16px); padding sidebar 24 → 20 (indikator x -20)
- Warna ikon nav: aktif → on-accent-strong, tidak aktif → text-secondary (sebelumnya tertukar di sebagian screen)
- **Commit**: belum di-commit
- **Verification**: manual — render headless S-11 1440, S-01 1440, S-10 360, S-12 1024, menu mobile; file dipasang via cp (md5 sama); app FigCraft tidak merespons saat buka ulang

### 2026-12-09

#### `design` — Sudut frame semua screen membulat
- 71 frame di halaman 02 Screens: cornerRadius → radius/xl (20) + corner smoothing 0.6 (clip sudah aktif); cuma tampilan presentasi di canvas, bukan bagian UI aplikasi
- **Commit**: belum di-commit
- **Verification**: manual — 71/71 frame dicek dari file tersimpan; render S-09 1440 & S-02 360, piksel pojok transparan; versi terbaru (kontrol membulat) terkonfirmasi kebuka di app

#### `design` — Titik grafik serapan lebih besar dan rapat
- Komponen Grafik serapan bulanan (Desktop Tooltip Off/On, Mobile) + salinan lepas di S-09/360: titik diperbesar sampai menempel (24 → 27,5; mobile 20 → 24; S-09/360 18,2 → 21,9), jarak baris disamakan dengan jarak kolom; grid, tick, label bulan, garis bulan, tooltip, dan tinggi Plot ikut disesuaikan (+24 desktop, +32 mobile). Skala tetap 1 titik = Rp5 jt
- **Commit**: belum di-commit
- **Verification**: manual — render headless komponen Desktop Off/On, Mobile, S-09/360; md5 file sama setelah dibuka ulang; screenshot app

#### `design` — Button: varian Subtle + ikon kanan, dipasang di S-10
- Komponen Button: properti baru Icon (Left/Right, default Left); Type baru Subtle (dari Outline: teks & ikon text-secondary, label Medium, ikon +; Hover/Pressed teks gelap) 7 varian; Icon=Right (ikon chevron-down, setelah label) untuk Primary, Outline, Subtle × MD/SM, state Default saja; catatan komponen Button diperbarui
- S-10 Kelola anggaran 1440 & 1024: Toolbar kanan → Primary Icon=Right "Semua bidang ▾" (saring tabel per bidang) + Subtle "+ Catat realisasi" (buka S-10a)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot varian baru + toolbar S-10 1440/1024; struktur dicek dari file tersimpan

#### `design` — Semua tombol disamakan dengan referensi "New Project / Add Widget"
- 84 tombol (48 varian komponen Button + 36 salinan lepas di 01/02): label Regular (Accent tetap SemiBold), gap ikon-teks 8 → 12, tombol tinggi ≥44 radius/xl (20), SM radius/lg (16); Outline & Subtle latar transparan kecuali state Focus (cincin fokus berupa efek, butuh latar)
- **Commit**: belum di-commit
- **Verification**: manual — render headless set Button, toolbar S-10, overlay S-10 form 1440; md5 file sama setelah dibuka ulang; screenshot app

#### `design` — Halaman 01 Components dirapikan (tumpang tindih)
- 35 bagian disusun ulang dari atas: isi tiap bagian (label, catatan, set) tetap, jarak antar bagian 80; set Bar internal dipindah ke bawah Top bar internal (sebelumnya menabrak bagian Grafik serapan); bagian Button yang membesar tidak lagi menutup Icon button. Hanya posisi y yang berubah
- **Commit**: belum di-commit
- **Verification**: manual — cek otomatis 0 tumpang tindih antar elemen tingkat atas; screenshot app bagian Button/Icon button dan Top bar/Grafik serapan; md5 file sama setelah dibuka ulang

#### `design` — Komponen Kartu daftar + dipasang di S-09 dan S-13
- Komponen baru "Kartu daftar" (halaman 01, bagian baru di bawah): judul h3 + filter (Button Primary SM + Subtle SM, ikon disembunyikan) · pemisah · header kolom ikon secondary (orange-500, lolos 3:1 grafis) + teks text-secondary · 3 baris: avatar 36 bulat primary-subtle berisi inisial atau ikon user (Anonim), nama body-strong, keterangan caption; kolom 1 & 2 fill, kolom 3 80px
- Ikon baru lucide:user (SVG Lucide ISC, stroke 1.75)
- S-09 (1440/1024/360): kartu "Laporan baru" diganti instance → Laporan warga terbaru · filter Semua/Baru · Pelapor/Proyek/Status; di kartu sempit (1440: 336px, 360) kolom Proyek disembunyikan dan nama proyek jadi keterangan, judul "Laporan terbaru". Tombol "Lihat semua laporan" dan teks "1 laporan menunggu ditinjau" ikut hilang
- S-13 (1440/1024/360): blok "Peringkat desa" (tabel/kartu) diganti kartu (detach, ikon header landmark/wallet/chart-pie) · filter Semua/Ada alarm (360: Alarm) · Desa/Belanja/Serapan; 360 tanpa kolom Belanja. Bar serapan di tabel lama tidak ada lagi
- **Commit**: belum di-commit
- **Verification**: manual — render headless komponen + 6 kartu terpasang; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama); app FigCraft tidak merespons saat dipasang

#### `design` — Button Ghost Subtle + Icon=Both, dipasang di S-11 dan S-12
- Ikon baru lucide:square-user-round dan square-funnel (gaya Lucide, stroke 1.75, kotak rx 4 menyesuaikan referensi)
- Komponen Button: Type baru Ghost Subtle (7 varian dari Ghost: teks & ikon text-secondary, Hover/Pressed text-primary, ikon square-user-round); Icon=Both untuk Ghost Subtle MD/SM Default (square-funnel + label + chevron-down); catatan Button diperbarui
- S-12 Kelola laporan: Toolbar 1440 → "Pelapor" + "Kategori ▾"; 1024 → "Kategori ▾" saja (kolom cari terlalu sempit)
- S-11 Kelola proyek: Toolbar 1440 & 1024 → "Lokasi ▾"
- Halaman 01 disusun ulang lagi (set Button membesar); 0 tumpang tindih
- **Commit**: belum di-commit
- **Verification**: manual — render set Button + toolbar S-11/S-12 1440/1024; file dipasang via cp (md5 sama); app tidak merespons saat dibuka ulang

#### `design` — Icon button Outline + header grafik pakai komponen
- Komponen Icon button: properti Type baru (Ghost = lama, Outline = baru). Outline: garis tepi color/border 1px, ikon text-secondary; Default/Hover/Focus/Disabled
- Button Outline & Subtle: tinggi garis tepi tidak lagi dihitung di auto layout (46 → 44px, sama dengan tombol lain)
- Grafik serapan bulanan (Desktop Tooltip Off/On, Mobile) + salinan lepas di S-09/360: "Periode" → Button Subtle Icon=Right, "Tombol ellipsis" → Icon button Outline, "Tombol calendar" → Icon button Outline yang di-detach dengan ikon lucide:calendar (teks periode kini tipis abu seperti referensi)
- S-09/360 (salinan grafik diperkecil 91%): periode pakai Subtle SM, ⋯ 36px, padding dirapatkan agar judul tetap satu baris
- **Commit**: belum di-commit
- **Verification**: manual — render set Icon button, header grafik Desktop/Mobile, S-09 1440/360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — Button Subtle Icon=Share + tombol Bagikan di S-04
- Ikon baru lucide:share-2 (SVG Lucide, stroke 1.75, text-secondary)
- Komponen Button: Icon=Share untuk Subtle MD/SM Default (label "Bagikan", ikon bagikan di kanan); catatan Button diperbarui
- S-04 Detail proyek: "Bagikan" di sebelah kiri "Lapor kejanggalan" (1440, 1024); 360: tombol lebar penuh di bawah "Lapor kejanggalan"
- **Commit**: belum di-commit
- **Verification**: manual — render varian + Judul proyek 1440/1024/360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — orange-500 jadi #FF7F2A (ref: DEC-4)
- Variabel primitive/orange-500 = #FF7F2A di mode Desktop/Mobile/Tablet → secondary, accent-strong dan 2.761 layer terikat ikut berubah
- Logo A (03 Logo): 42 layer warna mentah #F36823 kini diikat ke primitive/orange-500
- Teks catatan di canvas (swatch Design System, catatan Sidebar & Nav item) diperbarui ke #FF7F2A / 6.77:1
- versions/V1-hangat.md 0.9: token, teks arah visual, kontras, Change Log
- **Commit**: belum di-commit
- **Verification**: manual — 0 sisa warna/teks #F36823 di file; render S-09/1440, S-01/360, Logo A; file dipasang via cp (md5 sama); app FigCraft tidak merespons saat dipasang

#### `design` — Bottom bar internal (HP) dua mode, ganti Bar internal
- Komponen baru "Bottom bar internal" menggantikan set Bar internal (dihapus): Mode=Tertutup → bar mengambang (surface, border, radius xl + smoothing, shadow-soft) berisi 4 tab ikon + label, ditambah tombol bulat ⋯ terpisah; Mode=Terbuka → panel grid 4 kolom menu lainnya (Jejak perubahan, QR papan proyek, Halaman publik, Panduan pakai, Keluar; kotak ikon primary-subtle) + tombol bulat ✕
- Properti Aktif: Dasbor / Anggaran / Proyek / Laporan → latar samar netral (primary-subtle), teks SemiBold text-primary; tab lain Medium text-secondary. Arah dari referensi Pinterest user; pilihan user: bar terang, label tetap, aktif netral
- Dipasang di 10 screen HP (S-09, S-10 + form, S-11 + form/progres/qr, S-12 + detail, S-13) sesuai tab aktif masing-masing; tinggi bar 75 → 94
- Catatan komponen diperbarui; halaman 01 disusun ulang, 0 tumpang tindih
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + bawah S-09/S-11/S-12 360; 0 instance lama tersisa; file dipasang via cp (md5 sama); app tidak merespons saat dibuka ulang

#### `design` — Bottom bar internal dilonggarkan
- Feedback user: terlalu dempet dan bantet. Tab: padding 10 atas/bawah (dari 8), jarak ikon–label 4 (dari 2), padding kiri/kanan 2; padding luar kiri/kanan 12 (dari 16) supaya bar lebih lebar; tombol bulat ⋯/✕ 64 (dari 68); tinggi bar 94 → 98
- Diubah di komponen; 10 screen HP ikut lewat instance
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + bawah S-11/360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — Bottom bar internal: label aktif Medium, tombol bulat 56
- Feedback user: "Anggaran" aktif terlalu sesak. Saran diterima user: label tab aktif tidak lagi SemiBold (tetap Medium, aktif ditandai latar primary-subtle + text-primary) dan tombol bulat ⋯/✕ 64 → 56 agar bar lebih lebar
- Diubah di komponen; 10 screen HP ikut lewat instance; catatan komponen diperbarui
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + bawah S-10/360; file dipasang via cp (md5 sama); app tidak merespons saat dibuka ulang

#### `design` — Bottom bar internal: bar kapsul + kapsul di belakang ikon
- Feedback user: kotak aktif diganti pil seperti referensi. Kapsul penuh pada tab berlabel (63×62) jadi lingkaran dan memotong label, jadi user memilih kapsul hanya di belakang ikon
- Bar luar radius/full; tiap tab kini punya frame "Indikator" 52×32 radius/full (aktif: primary-subtle) berisi ikon, label di bawah tanpa latar; tab tanpa fill dan sudut 0, padding 8/2, jarak 4; tinggi bar 74 → 80
- Diubah di komponen; 10 screen HP ikut lewat instance; catatan komponen diperbarui
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + bawah S-09/S-10 360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama); app tidak merespons saat dibuka ulang

#### `design` — Bottom bar internal: tab ikon saja, label hanya di tab aktif
- Permintaan user: tanpa teks, teks muncul saat "hover". Asumsi: di HP tidak ada hover, jadi label tampil di tab aktif
- Tab aktif: kapsul primary-subtle melebar (tinggi 44, padding 14) berisi ikon + label SemiBold; tab lain ikon saja di area 44×44, label disembunyikan; padding tab 4; tombol bulat ⋯/✕ 64 (setinggi bar); tinggi bar 80 → 64
- Diubah di komponen; 10 screen HP ikut lewat instance; catatan komponen diperbarui (aria-label wajib di kode)
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + bawah S-10/360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — Komponen Judul halaman + dipasang di S-03 dan S-07
- Komponen baru "Judul halaman" (Size: Desktop 1200 / Mobile 328, mode variabel Mobile): judul h1 + ikon info circle-help 18 text-secondary (opsional) · deskripsi body text-secondary dipotong "…" (maxLines Desktop 1, Mobile 2); label + catatan di halaman 01
- Mengganti 10 frame "Judul halaman" manual: S-03 Proyek dan S-07 Jejak perubahan (360/768/1024/1440/1920), teks asli dipertahankan
- **Commit**: belum di-commit
- **Verification**: manual — render set + S-03 1440/360, S-07 1024/360; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — Komponen Avatar + Grup avatar, dipasang di top bar dan Kartu daftar
- Komponen baru "Avatar" (Size SM 32 / MD 40 / LG 56 × Isi Inisial / Anonim / Foto placeholder): cincin surface + garis tepi border, isi radius full primary-subtle (Foto: surface-muted + ikon image)
- Komponen baru "Grup avatar": 3 Avatar SM bertumpuk (gap −8) SD/RN/AH dengan isi secondary/info/success-subtle + "+N" tersembunyi
- Top bar internal Desktop: tumpukan avatar manual → Grup avatar
- Kartu daftar (komponen): 3 avatar → Avatar MD (Anonim / Inisial RS / Anonim), S-09 ikut lewat instance; 3 kartu S-13 (detach): 9 avatar → Avatar MD Inisial MJ/SM/SL
- Label & catatan baru di halaman 01; label/catatan Judul halaman diberi nama yang benar; halaman 01 disusun ulang, 0 tumpang tindih
- Belum diganti: avatar di Baris jejak dan profil Sidebar internal
- **Commit**: belum di-commit
- **Verification**: manual — render set Avatar + Grup avatar, top bar & kartu S-09/1440, kartu S-13; file dipasang via cp (md5 sama) dan dibuka ulang di app

#### `design` — Foto avatar dari Unsplash di Avatar Foto dan Grup avatar
- Permintaan user: pakai foto Unsplash untuk avatar. Server Unsplash claude.ai ditolak (email akun belum dikonfirmasi), dipakai server `unsplash` lain
- Foto (Unsplash License, potong muka 240px): SD = images.unsplash.com/photo-1654468668044-456a46def352 · RN = photo-1583451888125-258fa2c22242 · AH = photo-1542909168-6296a31d7689 (juga default varian Foto)
- Avatar Foto SM/MD/LG: isi = foto AH, ikon placeholder disembunyikan. Grup avatar: 3 avatar diganti ke varian Foto (SD/RN/AH), "+N" tetap inisial → top bar admin ikut
- Avatar inisial/anonim di Kartu daftar tidak diubah (pelapor warga & desa tetap tanpa foto)
- **Commit**: belum di-commit
- **Verification**: manual — render set Avatar, Grup avatar, top bar S-09/1440; file dipasang via cp (md5 sama); app tidak merespons saat dibuka ulang

#### `design` — Grup avatar setinggi tombol top bar
- Feedback user: avatar terlalu kecil di samping tombol 40. Grup avatar: 3 avatar diganti ke Avatar MD Foto (40, foto tetap), "+N" ke MD Inisial, tumpukan −10; catatan diperbarui → top bar admin ikut (spacer menyesuaikan)
- **Commit**: belum di-commit
- **Verification**: manual — render top bar S-09/1440; 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama); app FigCraft tidak merespons saat dipasang

#### `design` — Jadwal proyek disamakan dengan referensi + bar responsif
- Komponen Jadwal proyek (3 varian): garis tepi oranye di bar dibuang, arsiran opacity 45% → 100% (+ diskala agar menutup bar lebar), garis tegak baru di titik mulai, judul h2, label body text-secondary, tanggal h3 SemiBold; Normal Desktop: label "Hari ini" di kanan garis. Teks di atas oranye tetap gelap (aturan desain)
- Pre-existing diperbaiki: isi kartu dulu fixed 592px sehingga di S-04/1024 (596) "Hari ini" terpotong dan di 768/1440/1920 bar tidak selebar kartu. Area kini auto layout (Ruang atas · Jalur · Baris bawah, fill); varian Terlambat: penanda hari ini masuk alur (label + garis di ujung kanan, garis kedua di ujung jalur). Override ukuran/posisi/constraint di instance tidak didukung FigCraft, jadi diselesaikan di komponen
- Belum: salinan lepas Jadwal proyek di S-04/360 tidak ikut; varian Normal (belum dipakai di screen) penanda hari ini masih posisi tetap
- **Commit**: belum di-commit
- **Verification**: manual — render set komponen + 4 instance S-04 (768/1024/1440/1920); 0 tumpang tindih di halaman 01; file dipasang via cp (md5 sama); app FigCraft tidak merespons saat dipasang

#### `chore` — FigCraft 0.5.1 → 0.20.0
- Backup semua .figcraft (40 file) + ~/.config/FigCraft + shortcut lama di ~/figcraft-backup-2026-12-09-sebelum-0.20/ (checksum dicek); 0.20.0 dipasang di ~/Applications/figcraft-0.20.0/ (checksum rilis cocok), 0.5.1 tetap ada
- Shortcut FigCraft diarahkan ke 0.20 dengan FIGCRAFT_CONTROL_PORT=47123 (tanpa port, MCP tidak bisa terhubung)
- Dites di salinan terang-desa: file terbaca dan ter-render di CLI 0.20; ukuran layer di dalam instance kini bisa di-override; posisi masih tidak; properti instanceSwap tersedia
- Temuan: 128 salinan komponen lepas (detached) di halaman Screens, mis. Progress ganda 30, Segmented 26, Kartu proyek 25 — kandidat dikembalikan jadi instance, menunggu keputusan user
- **Commit**: belum di-commit
- **Verification**: manual — render salinan, uji perintah di salinan; file asli tidak diubah (md5 855389a4ab1f)

#### `design` — Salinan lepas dikembalikan jadi instance: Kartu proyek, Segmented, Progress ganda
- Komponen dulu: Segmented (747) dapat item ke-3 dan ke-4 (instance Segmented item, default tersembunyi); tampilan komponen tidak berubah (dicek per piksel)
- Screens: 25 Kartu proyek (S-03), 26 Segmented (S-03/07/10/11/12), 5 Progress ganda (S-04) diganti instance + override (teks, varian chip, lebar bar, foto, visibilitas, ukuran); 25 Progress ganda lain ikut beres karena ada di dalam Kartu proyek. Sisa salinan lepas ketiganya: 0
- File kini berformat FigCraft 0.20 (disimpan lewat CLI 0.20); salinan format 0.5.1 di ~/figcraft-backup-2026-12-09-sebelum-0.20/terang-desa-sebelum-reinstance-0.5.1.figcraft
- **Commit**: belum di-commit
- **Verification**: manual — render sebelum/sesudah 36 screen terdampak: 0 piksel beda; uji ubah warna komponen utama di salinan → ikut berubah di screen; app tidak terhubung (port kontrol), file dipasang via cp (md5 2d8907ee72d3)

#### `chore` — FigCraft 0.5.1 dihapus
- ~/Applications/figcraft-0.5.1/ dan AppImage 0.5.1 dihapus; MCP server figcraft di ~/.claude.json diarahkan ke CLI 0.20 (cadangan claude.json di folder backup)

#### `design` — Salinan lepas tahap 2: Grafik bidang + Avatar
- Jadi instance: Grafik bidang S-02 768/1024/1440/1920 (4), Avatar lama 36px di S-06 (5) dan di dalam Baris jejak S-07/360 (5) → Avatar MD Inisial ukuran 36
- Beda yang disengaja (komponen yang benar, salinan yang melenceng): angka Grafik bidang kini tabular (tnum); latar Avatar inisial abu netral, bukan oranye muda
- Dibiarkan lepas (33): Tabel 11 (tabel utuh, komponennya cuma baris — bukan salinan), Overlay 10 (isi beda per screen; perlu slot), Baris jejak 5 + Grafik bidang/Grafik serapan/Kartu QR/Jadwal proyek di 360 (tata letak khusus HP; instance merusak), Kartu daftar 3 (ikon tidak bisa diganti di instance)
- **Commit**: belum di-commit
- **Verification**: manual — render sebelum/sesudah tiap screen terdampak, beda yang tersisa dicek visual; file dipasang via cp (md5 lihat file), app tidak terhubung

#### `design` — Icon button: properti Icon (Ellipsis / Plus)
- Set Icon button (500) dapat properti varian Icon: 8 varian lama jadi Icon=Ellipsis, 8 varian baru Icon=Plus (Ghost & Outline × Default/Hover/Focus/Disabled); ikon lucide:plus, warna stroke mengikuti variabel ikon ⋯ di tiap state; catatan komponen diperbarui
- Halaman 01: semua elemen di bawah Icon button digeser +136 px; belum dipasang di screen
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set; 55 instance lama tetap Icon=Ellipsis; 0 tumpang tindih di halaman 01; disimpan dari app lewat MCP

#### `design` — Sidebar internal: jarak judul grup ke item
- Judul grup (Menu utama / Lainnya, varian Admin & Pengawas) padding bawah 4 → 12 px; jarak judul ke item pertama 10 → 18 px. Spacer menyerap tambahan tinggi, tinggi sidebar tetap 900
- Screens ikut otomatis: 15 instance (9 Admin, 1 Pengawas, 5 Rail — Rail tidak punya judul grup)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + render S-09-admin/1440; disimpan dari app

#### `design` — Sidebar internal: tombol « di blok Brand
- Tombol chevrons-left (Admin & Pengawas) 28 → 32 px, ikon tetap 16 px di tengah; warna ikon text-primary → text-secondary, sama seperti tombol Outline. Logo tetap tanpa lingkaran gelap (logo resmi)
- Screens ikut lewat 10 instance Expanded
- **Commit**: belum di-commit
- **Verification**: manual — screenshot blok Brand kedua varian; disimpan dari app

#### `design` — Top bar internal: judul halaman lebih besar
- Judul halaman di 3 varian top bar (Desktop/1024/Mobile) font/h3 (16/24) → font/h1 (22/28 desktop, 20/28 mobile), sesuai referensi judul besar + konteks kecil; padding atas-bawah 14 → 12 agar tinggi top bar tetap 69
- Screens ikut lewat 25 instance; judul terpanjang "Dasbor wilayah" muat di 360
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set top bar + render S-12/1440 dan S-13/360; disimpan dari app

#### `design` — Sidebar internal: kartu pengguna pakai komponen Avatar
- Avatar inisial gaya lama (frame lepas, latar oranye muda) di blok User diganti instance Avatar 36 px: Admin & Rail → Foto (foto Sudarto, sama dengan top bar), Pengawas → Inisial "FN"
- Ikon keluar tetap gelap (oranye di putih 2,52:1 < 3:1); baris kedua tetap peran, bukan email
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + render kartu pengguna S-09-admin/1440 dan S-13-pengawas/1440; disimpan dari app

#### `design` — Top bar internal: judul dikembalikan ke ukuran semula
- Atas permintaan user: judul halaman 3 varian top bar balik ke font/h3 (16/24), padding atas-bawah balik ke 14; tinggi top bar tetap 69. Membatalkan entri "Top bar internal: judul halaman lebih besar"
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set top bar; disimpan dari app

#### `design` — Komponen Header kolom (ikon + label)
- Komponen baru `Header kolom` (set 24623) dari kolom header Kartu daftar: ikon 16 oranye (color/orange-500) + label body-md text-secondary; varian Icon = Pengguna / Proyek / Status / Lokasi (lucide map-pin, baru). Label tidak oranye (kontras 2,52:1). Label + catatan di halaman 01 setelah Grup avatar
- Kartu daftar: Kolom 1/2/3 diganti instance Header kolom; override "Proyek tersembunyi" di S-09/1440 dan /360 dipasang ulang
- Belum: header komponen Tabel (teks saja) dan 3 Kartu daftar lepas di S-13 belum pakai Header kolom
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set + Kartu daftar; render S-09 1440/1024/360 sebelum/sesudah: 0 piksel beda; 0 tumpang tindih halaman 01; disimpan dari app

#### `design` — Header kolom dipakai di Kartu daftar S-13
- Komponen dulu: Header kolom dapat varian Icon = Desa (landmark) / Belanja (wallet) / Serapan (chart-pie)
- S-13 1440/1024/360: kolom header di 3 Kartu daftar lepas diganti instance Header kolom (Belanja tetap tersembunyi di 360). Header Tabel sengaja tidak diberi ikon (tabel data padat)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set; render S-13 tiga ukuran sebelum/sesudah: 0 piksel beda; 0 tumpang tindih halaman 01; disimpan dari app

#### `design` — Label Header kolom jadi oranye (token baru orange-700)
- Variabel baru: primitive/orange-700 #B8500E (5,01:1 di atas putih) dan color/text-accent (alias ke orange-700); label 7 varian Header kolom diikat ke color/text-accent; ikon tetap orange-500; catatan komponen diperbarui
- Keputusan diserahkan user ("gw serahin ke elu"). **Bentrok dengan keputusan lama**: V1-hangat.md 0.4 menghapus oranye gelap 600–900 atas permintaan user dan aturannya "skala oranye berhenti di orange-500". V1-hangat.md belum diubah — menunggu konfirmasi user (pertahankan → bump 1.0? / batalkan → label balik text-secondary)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set + Kartu daftar; disimpan dari app

#### `docs` — V1-hangat.md 0.10: orange-700 / text-accent (ref: DEC-5)
- Keputusan pending dari entri "Label Header kolom jadi oranye" ditutup: user ikut saran → dipertahankan. Primitive orange-700, semantic text-accent, mapping, kontras 5.01:1, aturan "skala oranye berhenti di orange-500" diberi pengecualian khusus teks aksen; Version 0.9 → 0.10 + Change Log
- **Commit**: belum di-commit
- **Verification**: manual — nilai cocok dengan variabel kanvas (VariableID:110/111)

#### `design` — Komponen Sel header tabel (urut) + header Tabel
- Komponen baru `Sel header` (set 24778): label body-md text-secondary + panah lucide arrow-down/arrow-up 16 (text-secondary) di ujung kanan; varian Urut = Tidak / Turun / Naik. Label + catatan di halaman 01 setelah Header kolom
- Komponen Tabel, baris Header: 5 sel teks diganti instance Sel header (Proyek = Turun sebagai kolom aktif, lainnya Tidak; lebar kolom sama seperti sebelumnya)
- Belum: 11 tabel di screen (S-10/S-11/S-12) adalah frame tabel utuh, bukan instance, jadi header-nya belum ikut
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set + komponen Tabel; 0 tumpang tindih halaman 01; disimpan dari app

#### `design` — Sel header: kondisi aktif + 11 tabel screen pakai Sel header
- Komponen dulu: Sel header dapat varian Urut=Bisa (lucide arrow-up-down, abu text-secondary); Turun/Naik jadi kolom aktif (label + panah text-primary). Header komponen Tabel: Proyek = Turun, kolom lain = Bisa. Catatan komponen diperbarui
- Screens: 52 sel header di 11 tabel (S-10 1024/1440/form-1440, S-11 1024/1440/form/progres/qr, S-12 1024/1440/detail) diganti instance Sel header; lebar & fill sama seperti sebelumnya. Kolom aktif: S-10 Anggaran, S-11 Proyek, S-12 Masuk (Turun); kolom aksi ⋯ tidak diubah
- **Commit**: belum di-commit
- **Verification**: manual — screenshot komponen + render header S-10/1024, S-11/1440, S-12/1024; dikerjakan headless lalu dipasang (file.close → cp → file.open, md5 a53cf4094b0b)

#### `design` — S-09 dilengkapi dari R-01: judul halaman, tombol +, tooltip, jadwal, tabel proyek
- Komponen dulu: Judul halaman (Desktop) dapat properti boolean `Aksi kanan` (Bagikan + ⋯ Outline) dan `Baris aksi` (Primary ▾, Outline +, Ghost Subtle orang, Ghost Subtle filter ▾), default off → S-03/S-07 tidak berubah. Button dapat varian Outline Icon=Plus. Top bar internal (Desktop) dapat `Tombol tambah` (Icon button Outline Plus 40) default off. Jadwal proyek Mobile: garis & label "Hari ini" constraint right (sebelumnya scale, label terpotong di lebar < 360)
- S-09/1440: Judul halaman "Ringkasan Desa Sukamaju" + aksi (Tambah data ▾, Catat realisasi, Pelaksana, Semua bidang), Tombol tambah on, Grafik serapan Tooltip=On; Baris grafik jadi Kolom kiri (grafik + kartu "Proyek berjalan": Tabel header Sel header + 3 baris, kolom Anggaran disembunyikan) & Kolom kanan (Laporan terbaru + Jadwal proyek Mobile); frame tinggi ikut isi (1608)
- S-09/1024: Judul halaman + aksi, Tooltip=On, Baris bawah (Laporan warga terbaru + Jadwal proyek), kartu Proyek berjalan dengan kolom Anggaran; tinggi ikut isi. Top bar 1024 tanpa grup avatar → tanpa tombol +
- S-09/360: Judul halaman Mobile + Jadwal proyek di bawah Laporan terbaru (tanpa tabel; grafik mobile sudah punya panel Bulan terpilih)
- Data tabel mengikuti S-11 (anggaran, dana, fisik, dusun)
- Tidak dikerjakan: ikon surat di top bar (tidak ada fitur pesan). Tombol + belum punya arti di PRD (mis. undang perangkat desa) — perlu diputuskan sebelum docs
- Temuan lama, tidak diubah: S-01-beranda/360 dan S-02-desa/360 bertumpuk di halaman 02 (y 2353–2713); grafik S-09/1024 tetap 760 (tidak selebar konten 904)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot S-09 1440/1024/360; render CLI S-03/1440, S-03/360, S-07/1024, S-10/1440, S-12/1440 sebelum vs sesudah = 0 piksel beda; cek tumpang tindih halaman 02

#### `design` — Jarak baris halaman Screens + grafik S-09/1024 selebar konten
- Halaman 02: baris S-02 sampai S-13 digeser ke bawah supaya jarak antar baris minimal 400 (S-01/360 tidak lagi menumpuk S-02/360; baris S-10+ ikut turun karena S-09 bertambah tinggi). Hanya posisi, isi frame tidak berubah
- Komponen dulu: Grafik serapan bulanan dapat varian `Size=1024, Tooltip=On` (lebar 904, plot 856): titik, label bulan, garis bulan digeser proporsional (×1,218, ukuran titik tetap), garis grid 804, tooltip ikut garis Nov. Set varian diatur jadi 4 kolom × 1 baris agar tidak menumpuk komponen di bawahnya
- S-09/1024: grafik pakai varian 1024, fill 904
- Tombol + di top bar: dipertahankan, kegunaannya diputuskan nanti (keputusan user)
- **Commit**: belum di-commit
- **Verification**: manual — render CLI S-09/1024; 0 tumpang tindih halaman 01 dan 02; dikerjakan headless lalu dipasang (file.close → cp → file.open, md5 51b4eb2392d5; backup28)

#### `design` — Jadwal proyek: garis "Hari ini" tidak putus-putus
- Komponen Jadwal proyek (semua varian): garis hari ini & garis mulai 1,5 → 2 px (tajam, tidak blur setengah piksel); garis hari ini yang memotong arsiran (Normal Desktop/Mobile) diberi stroke luar 2 px color/surface supaya arsiran terputus rapi di sekitarnya. Ikut otomatis di S-04, S-09 1440/1024/360
- **Commit**: belum di-commit
- **Verification**: manual — screenshot zoom S-09/360, S-09/1440, varian Normal Desktop

#### `design` — S-04 dicek: Jadwal proyek 360 pakai komponen
- S-04 768/1024/1440/1920 (instance Terlambat Desktop): garis hari ini merah di luar arsiran, rapi — tidak diubah
- Komponen dulu: Jadwal proyek dapat varian `Status=Terlambat, Size=Mobile` (dari Terlambat Desktop, lebar 360, padding 16)
- S-04/360: salinan lepas lama (arsiran pucat, bar bergaris tepi, tanpa garis mulai, garis hari ini menabrak ujung bar) diganti instance varian baru, fill 328
- **Commit**: belum di-commit
- **Verification**: manual — screenshot Jadwal proyek di S-04 360/768/1024/1440/1920; set varian Jadwal proyek disusun 4 kolom × 1 baris; 0 tumpang tindih halaman 01 & 02

#### `design` — Kartu proyek & Progress ganda gaya referensi (foto inset, bar pil tebal)
- Komponen Progress ganda (Normal & Alarm): track 8 → 32 px pil, isian dengan knob putih 24 (color/surface) di ujung; persen tetap di baris label (sempat dicoba di dalam bar, dibatalkan karena menabrak isian di 85–100%)
- Komponen Kartu proyek (Default/Hover/Alarm): padding kartu 12 → foto jadi inset dengan sudut radius/md; Body padding 16/8/8/8; judul h3 → h2 (18/26)
- Ikut otomatis: S-03 semua ukuran (25 kartu), S-04 semua ukuran (kartu Anggaran & progres); nilai persen per proyek tetap
- Tidak diambil dari referensi: ikon ⓘ di judul (kartu sudah satu tautan; tombol di dalam tautan = interaksi bertumpuk), chip pilihan persen, kartu profil
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set Kartu proyek & Progress ganda; render CLI S-03/1440, S-03/360, S-04/1440

#### `design` — Kartu proyek: foto contoh per proyek + arsiran di sisa bar progres
- Foto contoh dari Unsplash (lisensi Unsplash; bukan foto proyek asli, ganti dengan foto bukti sungguhan di aplikasi): jalan/rumah (Rabat beton, juga default di komponen), lampu tenaga surya, bangunan bata dikerjakan (Posyandu), singkong (UMKM), saluran beton di sawah (Talud). Disimpan di file kanvas; ikon placeholder di thumbnail disembunyikan
- Komponen Kartu proyek: thumbnail ketiga varian berisi foto Rabat beton. S-03 semua ukuran: 20 kartu lain diberi foto sesuai proyek lewat override isi (image.replace di dalam instance tidak tersimpan; node.set fills berhasil)
- Komponen Progress ganda: sisa bar diberi arsiran seperti Jadwal proyek (Dana: color/secondary, Fisik: color/primary-disabled), latar track jadi transparan
- Perbaikan: 66 layer isian & knob di instance membawa ukuran lama (bar 100% di Talud tipis, knob gepeng) → isian sizingV fill, knob 24×24
- **Commit**: belum di-commit
- **Verification**: manual — render CLI S-03/1440, S-03/360, S-04/1440; screenshot Progress ganda Talud 100%

#### `design` — Nav aktif: teks putih di oranye tua
- Variabel baru primitive/orange-600 #C95000; color/accent-strong di-alias ke orange-600, color/on-accent-strong ke putih (semua mode). Satu perubahan token, otomatis ke Nav item sidebar, Sidebar internal (Admin/Pengawas, Expanded/Rail), Header publik (Desktop/Tablet/Mobile menu), dan semua screen yang memakainya
- Hover nav juga memakai token yang sama (tetap identik dengan aktif, seperti sebelumnya)
- versions/V1-hangat.md → 0.11 (token, primitif, mapping, kontras, aturan, Change Log); DEC-6
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set Sidebar internal dan Header publik

#### `design` — Nav aktif: kembali ke oranye brand, teks tetap putih
- color/accent-strong di-alias balik ke primitive/orange-500 #FF7F2A (semua mode); color/on-accent-strong tetap putih; variabel primitive/orange-600 dihapus (tidak dipakai lagi)
- Kontras putih di atas #FF7F2A 2.52:1 (gagal WCAG AA), keputusan user mengikuti R-01
- versions/V1-hangat.md → 0.12; DEC-7 (menggantikan DEC-6)
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set Sidebar internal dan Header publik

#### `design` — Footer publik: 3 draft di page baru
- Page baru "04 Draft Footer" (belum masuk komponen): A Kolom terstruktur (brand + 3 kolom link + baris bawah disclaimer & waktu pembaruan), B Ajakan melapor (kartu secondary-subtle + tombol Lapor kejanggalan/Lacak tiket, di bawahnya footer satu baris), C Gelap + info data (latar primary, kartu info data desa, 2 kolom link)
- Warna diikat ke variabel; ukuran teks pakai nilai skala tapi belum diikat ke variabel font. Desktop 1440 saja, versi mobile setelah user memilih
- **Commit**: belum di-commit
- **Verification**: manual — screenshot ketiga draft

#### `design` — Footer publik: Draft D (foto desa + watermark), arah referensi Fincrest
- Page "04 Draft Footer": Draft D / 1440 dan / 360. Hero foto saluran irigasi sawah (contoh Unsplash) + gradasi gelap, chip "Lapor tanpa perlu akun", judul ajakan, tombol Lapor kejanggalan (Accent) & Lacak tiket (Outline, latar surface); kolom link seperti Draft A; baris bawah disclaimer + waktu pembaruan; watermark "Terang Desa" besar warna background (neutral-100), terpotong di bawah
- User memilih referensi #2 (Fincrest) dari 3 gambar; #1 (newsletter, gradasi biru) dan #3 (portofolio, huruf hitam raksasa) tidak dipakai
- **Commit**: belum di-commit
- **Verification**: manual — render CLI dan screenshot kedua ukuran

#### `design` — Footer publik diganti Draft D; page draft dihapus
- Komponen Footer publik (Desktop 1673, Mobile 1687): isi lama dihapus, diganti isi Draft D (hero foto + ajakan lapor, kolom link, baris bawah, watermark). Semua 41 instance di S-01–S-07 ikut otomatis (768/1024 memakai varian Mobile seperti sebelumnya)
- Page "04 Draft Footer" dihapus (Draft A–C ikut terhapus)
- Footer lebih tinggi (Desktop +771, Mobile +611): baris screen di 02 Screens digeser turun kumulatif, komponen di bawah Footer di 01 Components digeser +1382; dicek tidak ada tumpukan di kedua page
- Backup sebelum perubahan: scratchpad terang-desa.backup29-sebelum-footer-baru.figcraft
- **Commit**: belum di-commit
- **Verification**: manual — screenshot set Footer publik; render CLI S-01/1440 dan S-04/768; cek overlap otomatis 0 di 01 Components & 02 Screens

#### `design` — orange-500 jadi #F97D37, orange-700 dihapus
- primitive/orange-500 → #F97D37 (semua mode); semua yang memakainya ikut (secondary, accent-strong, logo, progres, grafik, nav aktif)
- primitive/orange-700 dan color/text-accent dihapus; 7 label Header kolom diikat ke color/secondary (orange-500)
- Teks di kanvas diperbarui: swatch orange-500 di 00 Design System, catatan Sidebar internal, Nav item sidebar, Header kolom
- Kontras: charcoal di atas oranye 6.52:1; putih di atas oranye (nav aktif) & oranye di atas putih (label Header kolom) 2.62:1, gagal AA
- versions/V1-hangat.md → 0.13; DEC-8
- **Commit**: belum di-commit
- **Verification**: manual — screenshot Header kolom dan Sidebar internal; cek tidak ada layer terikat ke variabel yang dihapus


#### `design` — Audit keterkaitan: komponen, screen, logo, jarak & sudut
- Overlay (Modal/Drawer) dapat slot "Isi"; 10 overlay lepas di screen diganti instance
- Nav item sidebar dibangun ulang dari menu Sidebar internal (Size Expanded/Rail × State, slot Ikon, properti Badge); 23 menu di Sidebar internal jadi instance; menu aktif & ikon per screen S-10–S-13 dipulihkan
- Tabel dapat properti Jenis (Proyek/Anggaran/Laporan × Header/Row Default/Row Hover); 60 baris di 11 tabel S-10/S-11/S-12 jadi instance. S-11 kini ikut spek Proyek (baris 61px seperti S-09); teks sel Proyek dibuat wrap
- Instance menggantikan salinan lepas: Baris jejak (varian Size Mobile, S-07/360), Grafik bidang (set Size Desktop/Mobile, S-02/360), Grafik serapan (S-09/360), Kartu daftar (S-13), Kartu QR (qr/360)
- Halaman 03 Logo memakai instance Logo (6 tanda); teks & latar diikat ke variabel (tile gelap #141518 tetap, tak ada token)
- Footer publik: ukuran font & line height diikat ke variabel tipografi (watermark tetap, tak ada token)
- Jarak: 2.796 nilai gap/padding yang sama dengan token diikat ke space/* (sebelumnya 0 terikat); radius sudah terikat kecuali ikon. Render sebelum/sesudah identik piksel
- 01 Components disusun ulang setelah set membesar; overlap 0 di semua page
- Toast sengaja tidak dipakai di screen (pola reuse, 00-INVENTORY)
- Backup: scratchpad terang-desa.backup30-sebelum-audit-fix.figcraft
- **Commit**: belum di-commit
- **Verification**: manual — render CLI S-10/S-11/S-12/S-13/S-09 sebelum-sesudah, diff piksel spacing 0, audit au.py ulang, cek overlap otomatis

#### `design` — Fix: watermark "Terang Desa" di footer tidak di tengah
- Penyebab: teks watermark selebar komponen (1440/360) dengan constraint center; di instance yang lebih lebar (1920, dan footer Mobile di 768/1024) posisinya tidak ikut, jadi menempel kiri
- Frame Watermark (Desktop 27856, Mobile 27896) diberi auto layout horizontal rata tengah, teks hug; tinggi frame tetap 163/43 (potongan huruf sama seperti sebelumnya)
- **Commit**: belum di-commit
- **Verification**: manual — render CLI footer di S-01/1440, S-02/1920, S-07/1024, S-04/768, S-05/360

#### `design` — Saran A: foto, peta, tanggal, nav lembut, CTA, chip status
- Foto Unsplash (sementara, DEC-11) di Slider sebelum-sesudah, Timeline item, Upload foto, Kartu proyek (Rabat beton kini foto pengecoran jalan, bukan pondok), foto laporan S-06 & S-12, riwayat 2 Okt S-04; ikon placeholder disembunyikan, latar tetap terikat variabel
- Peta S-03 (3 lebar) & komponen Pilih lokasi: gambar peta desa ilustrasi (sawah, sungai, jalan, rumah) dari warna token, garis jalan abu lama disembunyikan; atribusi peta tidak terpotong lagi
- Tanggal seragam 8 Des 2026 (DEC-10): sisa hari, jadwal (garis "Hari ini" dipindah), top bar, footer
- Inisial desa S-13 benar (MJ/SL); Kartu daftar dapat chip status di kolom 3
- Nav aktif lembut (DEC-9); Grup avatar dihapus dari Top bar internal
- CTA lapor dikurangi: kartu "Lapor" S-04 dan footer hero S-05/S-06 disembunyikan; link "Lihat proyek" di banner alarm S-04 disembunyikan
- Progress ganda: knob disembunyikan, arsir opacity 0.45
- versions/V1-hangat.md → 0.14
- Backup: scratchpad terang-desa.backup31-sebelum-saran-A.figcraft
- **Commit**: belum di-commit
- **Verification**: manual — render CLI S-01, S-03, S-04, S-05, S-06, S-10, S-11, S-12 di 1440; cek overlap otomatis (0 di semua page); audit au.py

#### `design` — Saran B: peta hero, alur QR, panel alarm, rincian skor, state, sticky, motion
- Komponen baru (01 Components): Peta kecamatan (Desktop/Mobile), Panel alarm (Desktop/Mobile), Papan proyek (QR asli ke /p/RBT-03), Langkah alur, Rincian skor (90/60/66 → 72), Perbandingan desa; Kartu QR dapat QR vektor asli
- S-01: hero pakai Peta kecamatan + "Rp3,41 M dana desa terpantau" (kartu Ringkasan lama disembunyikan); Cara kerja jadi alur papan QR → scan → lapor → lacak (5 lebar)
- S-04: Panel alarm "Kenapa ditandai alarm" (dana 85% vs fisik 25%, selisih 60 poin) di atas, banner alarm lama disembunyikan; 360 dapat Bar lapor sticky
- S-02: Rincian skor di bawah Grafik bidang (5 lebar); S-13: blok Wilayah (peta + perbandingan 3 desa) mengisi bagian bawah yang kosong
- S-08 desktop (1024, 1440, error/1440): layout split, panel brand foto desa + tagline | form
- State baru (1440): S-03b memuat (skeleton), S-12b kosong (empty state), S-11d toast progres tersimpan, S-10b konfirmasi hapus pos
- Catatan Motion & sticky di 01 Components (count-up, grafik bertahap, hover kartu, reduced-motion)
- Inisial S-13 (MJ/SL) dipasang ulang: mirror terbuat ulang waktu chip ditambah di Kartu daftar
- Data contoh baru: progres Mekarjaya 68% & Sidoluhur 31%, serapan 71/64/49 (perlu masuk 00-INVENTORY)
- Backup: scratchpad terang-desa.backup32-sebelum-saran-B.figcraft
- **Commit**: belum di-commit
- **Verification**: manual — screenshot/render S-01, S-02, S-04, S-08, S-13 dan 4 state baru; render layar pertama 360 S-01–S-04; cek overlap otomatis (0 di semua page)

#### `design` — Saran C: header kolom, S-09 lebih ringkas, sumber data
- Header kolom: teks label charcoal, ikon tetap oranye (DEC-12); semua instance ikut (dicek di S-09 dan S-13)
- S-09: Bagikan, menu ⋯, dan Catat realisasi disembunyikan (1024, 1440; masuk ke menu Tambah data); Grafik serapan bulanan dapat kalimat kesimpulan di bawah judul (4 varian komponen)
- Komponen baru Sumber data (properti Teks); dipasang di Peta kecamatan (S-01, S-13), S-02 (teks "data diperbarui" di subjudul diganti), S-04, dan sebagai layer opsional "Sumber" di Judul halaman (aktif di S-03, S-03b, S-07)
- Fix komponen Judul halaman Mobile: tinggi Deskripsi 80 → 40 (2 baris), celah kosong hilang
- Screen dari S-02 ke bawah digeser +100 karena S-01/360 bertambah tinggi
- versions/V1-hangat.md → 0.15
- **Commit**: belum di-commit
- **Verification**: manual — screenshot S-09/1440, Header kolom, Peta kecamatan; render CLI layar pertama 360 S-01–S-04 & S-07, S-07/1440; cek overlap otomatis (0 di semua page)

#### `design` — Sisa saran: tanggal mulai, kartu Anggaran S-04, dialog S-10b, data contoh, aturan aset
- Tanggal mulai Rabat beton seragam 1 Sep 2026 (pilihan user): Jadwal proyek (2 varian) & Slider sebelum-sesudah
- S-04 kartu Anggaran (5 lebar): bar dana/progres disembunyikan (sudah ada di Panel alarm), judul "Anggaran", label "Total anggaran proyek"
- S-10b: teks dialog hapus menyebut Bidang 4 · Pemberdayaan Masyarakat supaya nyambung dengan tabel bidang
- 00-INVENTORY §C: progres rata-rata 3 desa (68/50/31), total Rp3,41 M, rincian skor, tanggal hari ini, tanggal mulai proyek
- 99-LOMBA 0.2: Q-LOMBA-6 (foto/ikon/font pihak ketiga vs Rulebook §G.4), Blocking Yes
- **Commit**: belum di-commit
- **Verification**: manual — screenshot kartu Anggaran S-04 (360, 1440) & dialog S-10b; cari teks "2 Sep" di file (0 tersisa)

#### `docs` — Saran #27: aturan aset dicek dari rulebook asli
- Rulebook Web App §G.4 persisnya: "Icon, logo, font, dan aset lainnya disediakan oleh masing-masing peserta." Kata "sendiri" di 99-LOMBA ternyata salah kutip, sudah dibetulkan
- General Rulebook tidak mengatur aset maupun hak cipta; §G.1 Orisinalitas mengatur web app-nya, bukan aset
- 99-LOMBA 0.3: Q-LOMBA-6 tetap Open (konfirmasi ke narahubung §K), Blocking → No
- **Commit**: belum di-commit
- **Verification**: manual — pdftotext kedua rulebook, grep aset/icon/font/hak cipta/orisinal

#### `design` — Fix V1: Design status FIXED
- Cek kelengkapan: semua PAGE punya frame di semua ukuran platformnya (publik 5, internal 3), state/overlay 360 + 1440, 4 state pola reuse 1440; tidak ada frame alternatif
- Token V1-hangat.md dicocokkan dengan 96 variables kanvas (warna, primitive, spacing, radius, font, grid per mode): semua sama → V1-hangat.md 1.0 Approved, disalin ke docs/DESIGN.md 1.0
- MAP.md: Design status FIXED (V1 Hangat, 2026-12-09), 50 komponen + node id, 26 baris screen/state dengan ukuran dan komponen; Docs tetap PENDING
- 00-INVENTORY: tambah S-03b, S-10b, S-11d, S-12b
- **Commit**: belum di-commit
- **Verification**: script baca variables kanvas vs frontmatter (0 selisih), daftar frame per screen dari file canvas

#### `design` — Review kebingungan user (setelah fix V1)
- Grafik bidang Mobile: bar diskalakan ke lebar 288 (dulu memakai lebar desktop, bidang 1–2 terpotong dan tampak 100%)
- Header publik Mobile: ikon megafon diganti tombol berlabel "Lapor"
- S-01 hero: CTA "Lihat Desa Sukamaju" → "Lihat daftar desa" (portal kecamatan, 3 desa)
- Tanggal bentrok: Sumber S-03/S-04 "Diperbarui 30 Nov" → 28 Nov (sama dengan Update terakhir & riwayat); baris "Data diperbarui 8 Des 2026" di Footer publik disembunyikan; deskripsi footer tidak lagi menyebut Desa Sukamaju
- S-06: tiket sudah punya balasan tapi status Ditinjau → status & stepper Ditanggapi (3 Des); varian baru Stepper tiket Current=Ditanggapi, Layout=Vertical; tanggal Ditanggapi varian horizontal diisi
- Teks terpotong: helper Input sekarang wrap (komponen Input, semua varian); deskripsi Judul halaman Mobile tanpa batas 2 baris
- S-11a: label "Lokasi kejadian" → "Lokasi proyek"
- 00-INVENTORY: status TD-2612-0417 & umur update lampu jalan disesuaikan
- Components: elemen di bawah Stepper digeser +160
- Token tidak berubah → DESIGN.md tetap 1.0
- **Commit**: belum di-commit
- **Verification**: render CLI 360 S-01/S-05/S-06/S-07/S-04 + S-06/1440, screenshot komponen; cek overlap otomatis (0 di semua page)

### 2026-12-10

#### `design` — Audit komponen vs design system (FigCraft 0.20) + perbaikan
- FigCraft 0.20 dijalankan dengan `--control 47123` (MCP `--attach` butuh port ini)
- Audit 48+2 komponen (skrip + design.audit bawaan): warna, tipografi, font sudah 100% token; celah utama spacing
- Token baru space/2, space/6, space/10, space/14, space/20; 695 padding/gap komponen diikat ke space/*; nilai 1, 3, 7, 18, 22, 80, −10 dibiarkan (bentuk komponen)
- Diikat: radius per sudut Drawer & garis aksen nav (22), label Peta kecamatan radius/full (6), bayangan Papan proyek → shadow-soft
- Bug: rail Item timeline tinggi 0 (dot & garis hilang) → fill; Kartu daftar kolom Status 80 → 104 (chip Ditanggapi terpotong), header kolom ikut
- DESIGN.md 1.0 → 1.1 (spacing frontmatter + prosa + Change Log)
- Gradien Hero Footer publik: dibandingkan dengan versi flat (render PNG), user pilih gradien → DESIGN.md 1.2 mencatat scrim foto sebagai pengecualian
- Belum diputuskan: watermark footer di luar skala tipe
- **Commit**: belum di-commit
- **Verification**: design.audit ulang (layout.clipped 9 → 6, sisanya sengaja diklip; token.hardcoded-number di dalam komponen 7 → hanya nilai 18/22 yang tidak ada di skala); readback variables vs DESIGN.md: 0 selisih; screenshot Item timeline & Kartu daftar

#### `design` — Audit 02 Screens vs design system
- 75 frame screen, 17.713 layer terlihat; 86% di dalam instance komponen; frame "Tabel" = wadah instance (bukan detach)
- Warna, tipografi, font di level screen sudah token; teks 22px = font/h1-size mode Tablet (terikat)
- Diikat: 359 padding/gap level screen ke space/*; pill Eyebrow (Footer publik komponen + S-08) fill → surface (opasitas 15% tetap), radius → radius/full
- Bug: S-07-jejak/360 baris filter 365 px di wadah 328 (Semua terpotong kiri) → rata kiri + anotasi "geser horizontal"
- Panel brand S-08 = scrim foto 35% → 85% (pengecualian DESIGN.md 1.2)
- Padding section 40/56/72/120 → token baru section/sm|md|lg|xl (72 diikat); 320/400/560/640 dibiarkan (margin konten 1280 di 1440/1920); DESIGN.md 1.3
- **Commit**: belum di-commit
- **Verification**: design.audit Screens sebelum/sesudah (token.hardcoded-number 168 → 17, layout.clipped 1 = filter scroll beranotasi), screenshot filter S-07/360

#### `design` — Audit 03 Logo + perapian
- design.audit 03 Logo: skor 96, 0 high/medium; 6 instance Logo semua dari komponen, warna terikat token
- SVG logo-drafts (ikon, lockup) masih #F36823 → disamakan ke secondary #F97D37; geometri dicek sama dengan kanvas (×0,5625)
- Tile gelap app icon #141518 (di luar palet) → color/primary-hover; atap putih versi gelap primitive/neutral-0 → color/on-primary
- DESIGN.md 1.4: entri Logo (komponen, file SVG untuk kode, lockup Bold 22 / Medium 12 sebagai artwork, min 16 px; 00-semua-draft.svg = arsip)
- **Commit**: belum di-commit
- **Verification**: ekspor SVG komponen Logo vs SVG tulisan tangan (koordinat cocok), XML valid, screenshot 03 Logo

#### `design` — Redesign Hero S-01 (page 04 Redesign → komponen Hero beranda)
- Page baru 04 Redesign: salinan "Sekarang" S-01 Hero, S-02 Profil desa, S-04 Judul proyek + slot draft
- Hero: draft A/B/C dibuat lalu dihapus atas permintaan user; Draft fix = kartu foto + scrim, navbar transparan di dalam kartu, headline dua nada, sumber data + deretan desa (kipas kartu produk dihapus user)
- Navbar landing 2 state (transparan / kapsul melayang saat scroll) dibuat sebagai draft di 04 Redesign
- Token font/hero-size & font/hero-line (Desktop 68/80, Tablet 52/60, Mobile 38/44)
- Komponen baru Hero beranda (Size 1920/1440/1024/768/360) di 01 Components; S-01 ×5 ukuran: Header publik + Hero lama diganti instance Hero beranda
- DESIGN.md 1.5, MAP.md (komponen + S-01)
- Belum: navbar kapsul saat scroll belum jadi komponen; S-02 & S-04 belum diredesain
- **Commit**: belum di-commit
- **Verification**: render S-01/1440 & S-01/360 setelah diganti; headline 38/52/68 per mode

#### `design` — Navbar melayang (saat scroll)
- Komponen baru Navbar melayang (Size Desktop 1392 · 1024 976 · Tablet 736 · Mobile 344) dari draft kapsul di 04 Redesign; 1024 menu ringkas + Masuk avatar, Tablet/Mobile cari/Lapor/menu
- State baru S-01-beranda/scroll/1440 & /360 di 02 Screens (konten ter-scroll + navbar menempel) dengan anotasi perilaku (fixed, top 16/8, fade + turun 8 px 200 ms)
- DESIGN.md 1.6, MAP.md (komponen + baris S-01s)
- **Commit**: belum di-commit
- **Verification**: screenshot 4 varian + render state scroll 1440 & 360

#### `design` — Redesign S-02 Profil desa → komponen Judul desa
- 3 draft (A band ringkasan, B banner foto + kartu angka, C rapor desa); user pilih B
- Token font/page-title-size & -line (52/60 · 44/52 · 32/40); komponen Judul desa (Size 1920/1440/1024/768/360), 768 & 360 skor di atas + grid angka 4/2 kolom
- S-02 ×5 ukuran: Profil desa diganti instance Judul desa
- 04 Redesign: area S-01 Hero & S-02 Profil desa dihapus (sudah fix); tersisa S-04 Judul proyek & Navbar landing
- DESIGN.md 1.7, MAP.md
- **Commit**: belum di-commit
- **Verification**: render 1024/768/360 komponen + S-02/1440 setelah diganti; judul 32/44/52 per mode

#### `design` — Redesign S-04 Judul proyek → komponen Judul proyek; page 04 Redesign dihapus
- 3 draft (A banner foto + kartu angka, B split foto, C perbandingan dana vs fisik); user pilih A
- Komponen Judul proyek (Size 1920/1440/1024/768/360); S-04 ×5 ukuran: blok Judul proyek lama diganti instance
- Keterlambatan disamakan dengan isi halaman ("lewat 8 hari", hari ini 8 Des)
- Page 04 Redesign dihapus atas permintaan user; redesign berikutnya langsung di 02 Screens
- DESIGN.md 1.8, MAP.md
- **Commit**: belum di-commit
- **Verification**: render 1024/768/360 komponen + S-04/1440 setelah diganti; daftar page tinggal 00–03

#### `design` — Panel alarm S-04 diringkas (tidak dobel dengan Judul proyek)
- Komponen Panel alarm: bagian Perbandingan (bar dana 85% / fisik 25%) dihapus karena sudah ada di kartu Judul proyek; chip "Selisih 60 poin" pindah ke baris judul (Desktop) / baris sendiri di bawah judul (Mobile); penjelasan penuh lebar
- S-04/360: bar Lapor sticky dipindah ke dasar frame agar tidak menutupi konten (perilaku tetap: muncul saat tombol Lapor di kartu keluar layar)
- Token tidak berubah → DESIGN.md tetap 1.8; MAP.md baris Panel alarm
- **Commit**: belum di-commit
- **Verification**: render S-04/1440 & /360 setelah diringkas; screenshot panel mobile

### 2026-12-10 — Navbar mobile dilonggarkan
- Tombol Lapor di navbar mobile (Hero beranda Size=360, Navbar melayang Size=Mobile) turun dari Accent MD ke Accent SM (tinggi 36 px), label tetap "Lapor"
- Jarak Lapor ↔ menu ☰ jadi 8 px; padding kanan pill Hero 360 jadi 10 px. Header publik Mobile sudah SM, tidak diubah
- Token tidak berubah → DESIGN.md tetap 1.8
- **Commit**: belum di-commit
- **Verification**: screenshot Navbar melayang Mobile + export crop navbar Hero 360

### 2026-12-10 — Foto sawah tidak dipakai berulang lagi
- Foto sawah sekarang hanya di Hero beranda (+ latar presentasi Navbar melayang)
- Footer publik (banner Lapor, Desktop/Mobile): warga bersepeda di jalan desa (Unsplash 1602781935413)
- Judul desa (5 size): kampung beratap ijuk (Unsplash 1566205865731)
- S-08 masuk Panel brand (1024, 1440, error/1440): warga di acara 17 Agustus (Unsplash 1660746914014)
- Kartu proyek "Pelatihan UMKM olahan singkong" di S-03 (6 frame): singkong (Unsplash 1764143914716)
- Sumber foto: Unsplash (lisensi bebas; Q-LOMBA-6 masih Open, non-blocking). Token tidak berubah → DESIGN.md tetap 1.8
- **Commit**: belum di-commit
- **Verification**: scan ulang image fill (instance footer & judul desa ikut hash baru); export footer 1440/360, judul desa 1440, login 1440, kartu UMKM

### 2026-12-10 — Foto hero ↔ footer ditukar
- Permintaan user: foto sawah dipindah ke Footer publik (banner Lapor, Desktop/Mobile); Hero beranda (5 size) + latar Navbar melayang pakai foto warga bersepeda (Unsplash 1602781935413)
- Catatan: di Hero 1440 kepala pengendara terpotong crop; di 360 utuh
- **Commit**: belum di-commit
- **Verification**: export Hero 1440/360 dan Footer 1440; cek hash instance footer (sawah) & hero (warga bersepeda)

### 2026-12-10 — Foto Hero beranda diganti
- Hero beranda (5 size) + latar Navbar melayang: foto udara desa genteng oranye + sawah (Unsplash 1716731049987), menggantikan foto warga bersepeda yang terpotong di 1440
- Foto warga bersepeda kini tidak dipakai di mana pun; sawah tetap di Footer publik
- **Commit**: belum di-commit
- **Verification**: export Hero 1440, 360, scroll/1440

### 2026-12-10 — Draft redesign isi S-02 (A/B/C) + perbaikan foto Talud
- 3 draft isi S-02 (di bawah Judul desa) di 02 Screens, sebelah kanan S-02-desa/1920: Draft A Laporan naratif (49126), Draft B Proyek dulu (49852), Draft C Bento berhierarki (50313). Semua 1440
- Semua draft membuang baris KPI (Pendapatan/Belanja/Realisasi/Proyek) karena dobel dengan kartu angka Judul desa
- Perbaikan: foto singkong sebelumnya salah terpasang di kartu "Talud saluran irigasi" (S-03, 6 frame) → diganti foto saluran irigasi (Unsplash 1559932706); kartu UMKM memang sudah pakai foto singkong
- Menunggu user memilih draft; belum dijadikan komponen
- **Commit**: belum di-commit
- **Verification**: export ketiga draft 1440 @0.5x

### 2026-12-10 — S-02 isi diganti (Draft B + uang terpakai dari C)
- Komponen baru Isi desa (51740, Size 1920/1440/1024/768/360) di 01 Components: kotak gelap uang terpakai (dari Draft C) + proyek berfoto, proyek ringkas, grafik batang per bidang, strip skor (dari Draft B)
- Dipasang di kelima S-02 menggantikan frame Isi lama (baris alarm + KPI + dua kolom); ketiga draft dihapus
- S-02 kini hug tinggi (360: 4467, 1440: 3387); frame di bawah S-02 (S-03 dst., 89 frame) digeser turun 967 px agar tidak tumpang
- DESIGN.md 1.8 → 1.9 (entri Isi desa + Change Log); MAP.md baris komponen Isi desa + daftar komponen S-02
- **Commit**: belum di-commit
- **Verification**: export S-02/1440 dan /360 setelah dipasang; export varian 1440/768/360 komponen

### 2026-12-10 — Retouch S-03 daftar proyek
- Kartu proyek State=Alarm: border merah dibuang (komponen 1124)
- Pin peta Berjalan/Selesai jadi titik 18 px tanpa ikon (posisi instance di S-03 digeser ke pusat lama); komponen baru Legenda peta (52723) di pojok kiri atas tiap peta; pin yang tertutup popup dipindah ke atas popup
- Komponen baru Filter status (52733): Semua 5 · Alarm 2 · Berjalan 2 · Selesai 1; di samping kolom cari (1024+), baris geser sendiri di 768/360
- Ikon "?" di Judul halaman S-03 disembunyikan
- 1920: padding 320 → 160 (lebar 1600), daftar 3 kolom; peta dinamai "Peta · sticky", di 1440/1920 ditarik setinggi daftar; 1024 dan memuat/1440 tetap 980
- DESIGN.md 1.9 → 2.0; MAP.md baris Filter status + Legenda peta, daftar komponen S-03/S-03b
- **Commit**: belum di-commit
- **Verification**: export S-03 1920, 1440, 1024, 768, 360

### 2026-12-10 — Pin peta S-03 disebar ulang
- S-03/1440 dan /1920: 5 pin disebar ke seluruh tinggi peta (posisi relatif terhadap ukuran peta), popup tetap di atas pin Rabat beton tanpa menutupi pin lain, atribusi OSM di pojok kanan bawah
- 1920: peta diubah ke lebar fill (404) karena sebelumnya 480 melewati batas konten 1600
- **Commit**: belum di-commit
- **Verification**: export peta 1440 & 1920

### 2026-12-10 — Retouch S-04 detail proyek
- Kolom samping (5 size): kartu Anggaran (angka dobel dengan kartu angka) dan kartu Lapor tersembunyi dihapus, baris Target selesai di Info proyek dihapus; komponen baru Laporan proyek (52887: tiket TD-2612-0417 Ditanggapi + ajakan Lapor) dipasang; frame dinamai "Samping · sticky"
- Slider sebelum-sesudah: anak komponen diberi constraint (scale / topBottom / kanan), tag Sesudah dibungkus frame rata kanan; instance di S-04 selebar kartu rasio 16:9 (1920: 808, 360: 280); label tag 360 dipendekkan
- Judul proyek: kartu angka + sumber selebar konten (1920: 1280, 1024: 960, 768: 720)
- Format uang S-04 kini pendek semua (Rp185 jt, Rp157,25 jt) karena kartu Anggaran berformat penuh dibuang
- DESIGN.md 2.0 → 2.1; MAP.md baris Laporan proyek + daftar komponen S-04
- **Commit**: belum di-commit
- **Verification**: export S-04 1920, 1024, 360 dan slider 360/1920

### 2026-12-10 — Format uang S-03 diseragamkan
- Angka rupiah penuh diganti format pendek: komponen Kartu proyek (3 state) dan Pin peta Popup (Rp185 jt), serta override di semua S-03 + memuat (Rp48 jt, Rp64 jt, Rp22,5 jt, Rp92 jt)
- Scan ulang: tidak ada lagi format Rp###.###.### di S-03
- **Commit**: belum di-commit
- **Verification**: scan teks S-03; export daftar + peta 1440

### 2026-12-10 — Retouch S-05 lapor
- Komponen baru Proyek terpilih (53049) menggantikan select proyek; komponen baru Setelah kirim (53064: 4 Langkah alur + blok privasi)
- Form dibagi 3 bagian bernomor (Apa yang kamu lihat / Bukti / Identitas opsional), garis pemisah; kalimat penenang di bawah tombol Kirim laporan
- 1024+: form + kolom "Setelah kirim · sticky" berdampingan (lebar 1040); 768/360: kolom di bawah form. Diterapkan ke S-05 360/768/1024/1440/1920 dan error/360, error/1440 (state terkirim tidak diubah)
- Baris S-05 error dan terkirim digeser turun 120 px agar tidak tumpang
- DESIGN.md 2.1 → 2.2; MAP.md baris komponen baru + daftar komponen S-05/S-05a
- **Commit**: belum di-commit
- **Verification**: export S-05 1920, 1024, error/1440, 360 (teks terpotong di 360 diperbaiki: wrap)

### 2026-12-10 — Retouch S-06 lacak tiket
- Hasil tiket (5 size): subjudul tanpa nama proyek; kartu Proyek terpilih ("Proyek yang dilaporkan", link Lihat proyek, ikon pensil disembunyikan); catatan "Berikutnya" di bawah stepper; bagian Laporanmu dengan komponen baru Isi laporan (53669: kutipan keterangan + kategori/lokasi/pelapor anonim) di atas foto
- Petunjuk input "Format: TD-TTBB-NNNN" → "Contoh: TD-2612-0417" (5 size + tidak-ditemukan); teks tidak-ditemukan menjelaskan nomor ada di pesan konfirmasi
- Keterangan laporan TD-2612-0417 adalah data contoh baru (fiktif), belum ada di 00-INVENTORY
- DESIGN.md 2.2 → 2.3; MAP.md baris Isi laporan + daftar komponen S-06
- **Commit**: belum di-commit
- **Verification**: export S-06 1440, 360, tidak-ditemukan/1440

### 2026-12-10 — Retouch S-07 jejak perubahan
- Komponen Baris jejak (4 varian): kalimat aksi + objek link bergaris bawah + Chip alarm (boolean), pil Selisih (varian Angka), uang format pendek; varian Mobile: avatar sebaris, judul bertumpuk, waktu di dalam isi, diff membungkus
- 5 size: daftar diurutkan terbaru (1 Des, 28 Nov, 25 Nov, 20 Nov, 26 Okt) dengan judul bulan Desember/November/Oktober 2026; selisih +Rp37,25 jt, +15 poin, +Rp54,5 jt, +15 poin; chip Alarm di Rabat beton dan Lampu jalan
- Ikon "?" di Judul halaman disembunyikan; tab filter 360 selebar layar (Laporan tidak terpotong)
- DESIGN.md 2.3 → 2.4
- **Commit**: belum di-commit
- **Verification**: export daftar 1440 & 360, tab 360, frame 360

### 2026-12-10 — Pickup handoff + data contoh baru di 00-INVENTORY
- Handoff `docs/handoff/2026-12-10-1400-retouch-layar-dan-docs.md` diambil (status picked-up); asumsi cocok: branch main belum di-commit, node id komponen cocok, FigCraft aktif di 47123
- 00-INVENTORY §C (atas persetujuan user): keterangan laporan TD-2612-0417 (S-06) dan tabel jejak perubahan S-07 (5 baris, lama → baru, selisih, alarm)
- **Commit**: belum di-commit
- **Verification**: data dicocokkan dengan skrip s06fix.py / s07fix.py yang memasang teks di kanvas

### 2026-12-10 — Retouch S-08 masuk
- Komponen Input: varian baru Type=Password, State=Filled (54174) dengan ikon eye di kanan field; dipasang di S-08 360/1024/1440 dan error/360, error/1440
- S-08a: error hanya banner "Email atau kata sandi salah"; pesan "Kata sandi tidak cocok" + border merah di kolom kata sandi dibuang (tidak membocorkan kolom mana yang salah)
- Panel foto 1024/1440/error-1440: chip logo (Merek) dan eyebrow "Untuk perangkat desa dan pengawas" dihapus; isi panel diratakan ke bawah (mainAlign max) agar tetap di atas scrim
- Catatan untuk SRS: aturan kunci akun 15 menit setelah 5 kali gagal (copy banner) jadi RULE saat docs ditulis
- DESIGN.md 2.4 → 2.5; MAP.md baris Input
- **Commit**: belum di-commit
- **Verification**: export S-08 1440, 1024, 360, error/1440, error/360 dan varian Password

### 2026-12-10 — Retouch S-01 bawah hero
- Layer tersembunyi "Langkah" (kartu langkah lama) dihapus di 7 frame S-01 (5 size + 2 scroll); judul Cara kerja diganti pola judul + subjudul seperti Peringkat ("Dari papan proyek di lokasi sampai laporanmu ditanggapi.")
- Bagian baru "Perlu diperhatikan" (Draft B dipilih user) di antara Cara kerja dan Peringkat, 5 size: komponen baru Kartu proyek lebar (54391) untuk 768–1920 (Rabat beton RT 03, Lampu jalan tenaga surya), Kartu proyek Alarm biasa di 360; tombol Ghost "Lihat semua proyek". Frame scroll S-01s tidak diubah (bukan auto layout, bagian ini di luar viewport)
- Draft A dan B dihapus; semua frame dari baris S-02 ke bawah digeser turun 1304 px (jarak 328 px tetap)
- MAP.md: daftar komponen S-01 dibetulkan (Peta kecamatan tidak ada di beranda) + baris Kartu proyek lebar; 00-INVENTORY: S-01 dan F-13 mencakup alarm di beranda; DESIGN.md 2.5 → 2.6 (termasuk pengecualian angka penuh di Papan proyek)
- **Commit**: belum di-commit
- **Verification**: export bagian baru 1920, 1440, 1024, 768, 360, frame penuh 1440; lebar bar dicek ulang setelah layout

### 2026-12-10 — Retouch S-09 dasbor admin
- Alarm banner (360/1024/1440): "2 proyek dananya jauh di atas progres" + Rabat beton RT 03 dan Lampu jalan (desktop dengan angka dana/fisik, 360 nama saja)
- Ikon + di top bar 1440 disembunyikan; "Tambah data" Primary → Outline; filter Pelaksana dan Semua bidang disembunyikan
- Jadwal proyek → judul "Target terdekat", Lampu jalan tenaga surya 40%, 1 Okt–10 Des 2026 (data mulai baru, masuk 00-INVENTORY). Garis Hari ini tidak bisa digeser per instance (posisi dari komponen), dibiarkan ±92%; posisi tepat dihitung di kode
- Komponen Sidebar internal: badge Proyek (Expanded) dan dot Proyek (Rail) role Admin disembunyikan; override di S-11 (6 frame) ikut disembunyikan
- Tabel Proyek berjalan 1024: uang format pendek (Rp185 jt, Rp48 jt, Rp64 jt)
- DESIGN.md 2.6 → 2.7
- **Commit**: belum di-commit
- **Verification**: export S-09 1440, 1024, 360 dan Jadwal proyek; jarak ke baris S-10 375 px

### 2026-12-10 — Retouch S-10 anggaran
- Tabel 1440/1024/hapus/form: Realisasi angka penuh (Rp301.400.000 dst.); tombol "Semua bidang" dan "Catat realisasi" disembunyikan
- Draft A/B tabel pos; user pilih A. Komponen Tabel: Row Default/Hover Anggaran diberi chevron kanan dan menu disembunyikan; varian baru Row Terbuka (55941) dan Row Pos (55965, padding kiri space/3xl, menu tampil)
- Bidang 2 dibuka dengan 5 Row Pos di S-10 1440, 1024, hapus/1440, form/1440; frame desktop ditinggikan (1024: 1204, 1440: 1192)
- 360 dan form/360: chevron di tiap kartu bidang, Bidang 2 terbuka dengan daftar pos ringkas (surface-muted, menu …)
- Data pos Bidang 2 masuk 00-INVENTORY; draft dihapus; baris S-10a ke bawah digeser 200 px
- DESIGN.md 2.7 → 2.8; MAP.md baris Tabel
- **Commit**: belum di-commit
- **Verification**: export S-10 1440, 1024, form/1440, 360, varian komponen
- Susulan: S-10b hapus/1440 membuka Bidang 4 (Pelatihan UMKM + pos non-proyek) agar cocok dengan dialog hapus; tinggi frame kembali 1024; data pos Bidang 4 masuk 00-INVENTORY. Dicek: export hapus/1440 dan form/360

### 2026-12-10 — Retouch S-11 proyek admin
- Komponen Tabel Jenis=Proyek (Header, Row Default, Row Hover): kolom baru Update terakhir (130); di S-09 1024/1440 kolom itu disembunyikan
- S-11 1440/1024/sukses/form/progres/qr: isi Update terakhir per proyek (Lampu "26 Okt · 43 hari" merah); filter Lokasi disembunyikan; 1024 kolom Anggaran disembunyikan
- S-11d sukses: Rabat beton fisik 40% dan update "8 Des (hari ini)" sesuai toast
- 360 (4 frame): baris "Update terakhir …" per kartu, uang format pendek
- Tambah proyek 1440/360: Anggaran baris penuh, baris Tanggal mulai | Target selesai, helper kosong disembunyikan
- Update progres 1440/360: input Dana terpakai diganti blok baca-saja "Rp157,25 jt · 85%" + keterangan ubah di Anggaran (keputusan user: satu pemilik angka = S-10); kotak foto 360 jadi 88 agar tiga muat
- Catatan teknis: mengikat variabel warna ke teks di dalam instance tidak berlaku di FigCraft 0.20 (warna kembali ke main); teks merah memakai hex token error-text #B42A20
- DESIGN.md 2.8 → 2.9; MAP.md baris Tabel; 00-INVENTORY: tanggal update terakhir (Pelatihan UMKM 2 Des = data baru)
- **Commit**: belum di-commit
- **Verification**: export S-11 1440, 1024, sukses, form 1440/360, progres 1440/360, qr/1440, 360; S-09 1440 tetap tanpa kolom baru; jarak ke baris S-11a 260 px

### 2026-12-10 — Retouch S-12 laporan warga
- Detail 1440/360: keterangan TD-2612-0417 disamakan dengan S-06; ringkasan AI ditulis ulang (hanya tiket itu + data proyek, sumber disebut) karena versi lama mengklaim 3 laporan Rabat beton dari tiket proyek lain; baris Lokasi ditambah
- Filter Pelapor disembunyikan (1440, kosong/1440); state kosong: tab 0, teks Desa Sukamaju, tombol "Lihat QR papan proyek"
- 360 dan detail/360: empat tab (Semua, Ditinjau, Ditanggapi, Selesai), ikon sisa disembunyikan, lebar 322
- DESIGN.md 2.9 → 3.0; 00-INVENTORY: teks ringkasan AI
- **Commit**: belum di-commit
- **Verification**: export detail 1440/360, 360, kosong/1440, segmented 360

### 2026-12-10 — Retouch S-13 dasbor pengawas
- Avatar desa di Peringkat: MJ / SM / SL (sebelumnya "AN" salah salin)
- Sidebar internal Expanded Pengawas: badge Desa disembunyikan, badge Laporan 7 → 2 (sesuai Laporan terbuka); varian baru Size=Rail, Role=Pengawas (56797) dipasang di S-13/1024 yang sebelumnya memakai rail Admin
- Bottom bar internal: varian baru Mode=Tertutup, Aktif=Wilayah (56940; tab Dasbor, Desa, Laporan, Alarm) dipasang di S-13/360 yang sebelumnya memakai bar admin. Properti Role tidak bisa ditambah lewat addVariant, jadi dipakai nilai Aktif
- Komponen Peta kecamatan: angka Rp3,41 M dan label wilayah diganti judul "Peta skor desa" (h3) + keterangan "Kecamatan Mekarsari, 2026 · warna wilayah = skor transparansi" (360: tanpa keterangan warna)
- Sempat salah: override teks berdasarkan nama layer "Keterangan" ikut mengubah sub-baris peringkat dan subjudul grafik; sudah dikembalikan dan dicek di export
- DESIGN.md 3.0 → 3.1; MAP.md baris Sidebar internal, Bottom bar internal, Peta kecamatan
- **Commit**: belum di-commit
- **Verification**: export S-13 1440, 1024, 360 dan varian rail/bottom bar baru
- Tinjauan layar S-01 s.d. S-13 selesai; berikutnya /vibe Step 3 second pass + 4B

### 2026-12-10 — Page 02 Screens dirapikan
- Semua frame disusun ulang: 26 baris urut S-01 → S-13, tiap state langsung di bawah layar induknya (S-03b, S-10b, S-11d, S-12b sebelumnya terlempar ke bawah halaman); label di x −900 sejajar baris
- Kolom tetap per ukuran (360 x0, 768 x460, 1024 x1328, 1440 x2452, 1920 x3992); frame scroll S-01s di kanan 1920; jarak antar baris 200 px, y dibulatkan
- Skrip: ~/.cache/terang-desa-builder/tidy02.py (bisa dijalankan ulang setelah frame berubah tinggi)
- **Commit**: belum di-commit
- **Verification**: cek otomatis tanpa tumpang tindih per kolom; export ringkas baris S-01–S-04 dan S-08–S-13

### 2026-12-10 — Audit desain FigCraft (design.audit)
- 02 Screens: preset accessibility skor 95 (satu temuan: Filter status 360 terpotong = sengaja bisa digeser). Preset recommended: gradien = scrim foto (sesuai aturan), 9 ukuran font semua ada di skala DESIGN.md
- Diperbaiki: Grafik serapan bulanan S-09/360 padding/gap 14,58 (sisa skala) → 16 terikat space/lg; 56 nilai jarak 2/6/10/14/20 yang belum terikat diikat ke token space/*. Padding 3 Avatar dibiarkan (bentuk komponen)
- 01 Components: kontras rendah hanya di state Disabled (dikecualikan WCAG) dan watermark footer (dekoratif); kontras Persen di donut KPI salah deteksi (teks di lubang putih, dicek export); clip di track Progress ganda dan watermark = sengaja
- Ukuran font di luar skala (Isi desa 13 dan 64/48/36, Hero beranda Sub 17) diputuskan user untuk disamakan; lihat entri berikut
- **Commit**: lihat git log (chore: bind spacing tokens after audit)
- **Verification**: audit ulang + export donut

### 2026-12-10 — Ukuran font disamakan ke skala
- Komponen Isi desa: 15 teks 13 px → 12 (terikat font/label-sm); angka "uang terpakai" 64/48/36 → 68/52/38 dengan line 80/60/44 (skala hero desktop/tablet/mobile)
- Hero beranda: subjudul 17 → 16 (terikat font/body-lg)
- Audit ulang: ukuran font di 01 Components semua ada di skala kecuali watermark footer (56, 210, dekoratif); page 02 Screens dirapikan ulang (tidy02.py)
- DESIGN.md 3.1 → 3.2
- **Commit**: lihat git log (style: snap off-scale font sizes)
- **Verification**: export Isi desa 1440 dan S-02/360; audit type.sizes

### 2026-12-10 — Cek sisa export + perbaikan kecil
- Dicek penuh: S-01 768/1024/1920, S-10a/360, S-12a 360/1440, Hero beranda 1440 (subjudul 16 px) — rapi
- S-01/1024 Peringkat: dicoba 3 kolom (angka Belanja terpotong) dan kartu ketiga selebar baris (kosong); dikembalikan ke 2 + 1 seperti 768
- S-12a 1440/360: balasan disamakan dengan yang tampil di S-06 ("Terima kasih laporannya. TPK sudah cek lokasi hari ini: …"); kolom balasan tinggi tetap 112 (isi panjang bergulir di dalam kolom); 360: jarak antarbagian sheet 16 → 12 (space/md) agar "Minimal 20 karakter" tidak tertutup footer
- Page 02 Screens dirapikan ulang (tidy02.py)
- **Commit**: lihat git log (fix: align S-12a reply and sheet fit)
- **Verification**: export setiap frame di atas

### 2026-12-10 — Variasi foto Rabat beton + Q-LOMBA-6 ditutup
- S-04 (5 size): slider "Sesudah" dan foto pertama timeline November tidak lagi memakai foto banner; diganti foto Unsplash jalan beton jadi (OlcJJUMy1gw) dan truk molen semen (ITqFnikK1VU, cocok dengan catatan "Semen tahap 2 sudah datang"); file di ~/.cache/terang-desa-builder/photos/beton-jadi.jpg, molen-semen.jpg
- Rulebook Web App + General Rulebook dibaca ulang: tidak ada larangan aset pihak ketiga (§G.1 orisinalitas untuk web app, §G.4 aset disediakan peserta, §G.5 larangan template/SARA/hukum)
- 99-LOMBA 0.3 → 0.4: Q-LOMBA-6 Closed (keputusan user): aset berlisensi bebas boleh, kredit foto dicantumkan di halaman Tentang atau README
- **Commit**: lihat git log
- **Verification**: export S-04 1440 dan foto slider/timeline

### 2026-12-10 — Layar baru S-14 Tentang Terang Desa
- Keputusan user: satu halaman Tentang (bukan dua) berisi tentang aplikasi, pengelola & kontak, kebijakan privasi, kredit & sumber data; dibuat sebelum /vibe agar docs mencakupnya
- 5 size (dari kerangka S-07: header, breadcrumb, Judul halaman, footer); 1024+ daftar isi sticky di kiri; header tanpa menu aktif
- Footer publik (Desktop, Mobile): tautan "Kebijakan privasi" di kolom Tentang
- Isi kebijakan privasi mengikuti perilaku layar yang ada (identitas opsional, publik tanpa nama/HP, hapus identitas lewat email); kredit: Unsplash, Lucide, Inter, OpenStreetMap, data contoh
- Placeholder "[Nama tim]" di baris Pengembang menunggu nama tim dari user
- MAP.md baris S-14; 00-INVENTORY S-14 + data kontak contoh; DESIGN.md 3.2 → 3.3; label + baris S-14 di page 02 Screens (tidy02.py)
- **Commit**: lihat git log
- **Verification**: export S-14 360, 768, 1024, 1440, 1920 dan footer 360
- Susulan: nama tim dari user = freelabs.id; baris Pengembang S-14 (5 size) dan 00-INVENTORY diisi "Tim freelabs.id · Web App Techcomfest 2027"

### 2026-12-10 — Docs ditulis dari desain FIXED (/vibe Step 3 second pass + 4B)
- Jawaban Step 3 second pass: rekomendasi Claude dipakai untuk ambang alarm (RULE-01), rumus skor (RULE-02), tanpa UI kit (ADR-05, Q-LOMBA-4 Closed), WhatsApp hanya disimpan, akun dari seed, batas 5 laporan/jam/IP, isi jejak (RULE-08), milestone; Ringkasan AI ditunda tapi tetap dibuat (F-18 Could); tim freelabs.id: Laode Aqila Rafif Alkhumaini, Alan Mifza Ibrahim, Arfa Ghazi Amr Arumi (peran: Q-BRD-1)
- Ditulis: docs/01-BRD.md, 02-PRD.md (F-01–F-19, US-01–US-20, Demo Script 12 langkah), 03-SRS.md (FR-01–FR-25, RULE-01–RULE-12, NFR-01–NFR-11), 04-TDD.md (ADR-01–ADR-10, skema 13 tabel), 06-API-SPEC.md (API-01–API-25, tanpa API-08), 05-UI-UX.md (SCR-01–SCR-14), README.md, .env.example
- 99-LOMBA 0.4 → 0.5 (pass 2: Proof §2, §5–§8); AGENTS.md §1 Structure; code.md Decision Guide; MAP.md Docs: WRITTEN + Doc ref + Route; 00-INVENTORY Doc ref + F-19 (S-14)
- **Commit**: `docs: add design package`
- **Verification**: self-check ID antar-doc, placeholder, komentar AI

### 2026-12-10 — Keputusan: Supabase lokal dulu (ref: DEC-14)
- TDD 0.1 → 0.2: ADR-11, §9.1 Local/Demo, §9.3 `supabase start`, §9.4 checklist pindah ke cloud (link, db push dengan seed, akun, foto, env Vercel, jaga project tetap aktif)
- **Commit**: `docs: use local supabase until submission`
- **Verification**: perintah CLI dicek ke dokumentasi Supabase CLI (db push --remote, --include-seed, --dry-run)

### 2026-12-10 — Docs disetujui
- 01-BRD, 02-PRD, 03-SRS, 04-TDD, 06-API-SPEC, 05-UI-UX, 99-LOMBA → Approved 1.0 (tanpa Blocking Q terbuka); Derived from diselaraskan ke versi 1.0
- **Commit**: `docs: approve all docs`
- **Verification**: cek Blocking Q = 0 di semua doc

### 2026-12-10 — Langkah 1: scaffold Next.js (ref: Q-TDD-1)
- Package manager npm (jawab Q-TDD-1). create-next-app 16.5.1 (TypeScript, Tailwind 4, ESLint, App Router, src/, alias @/*) di folder sementara lalu dipindah ke repo; README, AGENTS.md, CLAUDE.md milik project tidak ditimpa
- Boilerplate dibuang: logo/aset Next & Vercel di public/, favicon bawaan, font Geist, isi halaman contoh; layout lang="id" + metadata Terang Desa; halaman / placeholder sampai SCR-01
- Dependency: next 16.5.1, react 19.3.1, react-dom 19.3.1; dev: tailwindcss 4.3.3, @tailwindcss/turbopack, eslint 10, eslint-config-next, typescript 5, @types/*
- TDD 1.0 → 1.1 (Q-TDD-1 Closed, §9.3 perintah npm); script typecheck = `next typegen && tsc --noEmit`; AGENTS.md §1 Commands diisi; .gitignore ditambah baris Next.js + Supabase lokal (aturan .env milik project tetap)
- **Commit**: belum
- **Verification**: npm run lint ✓, npm run typecheck ✓, npm run build ✓ (route / dan /_not-found statis)

### 2026-12-10 — Langkah 2–5: fondasi (token, Supabase lokal, seed, komponen dasar)
- Langkah 2: token DESIGN.md → `src/app/globals.css` (@theme: warna, radius, bayangan, breakpoint 768/1024/1440/1920, tipografi responsif hero/page-title/display/h1/kpi, utilitas `tnum`); font Inter (next/font), ikon `lucide-react`, favicon = logo ikon
- Langkah 3: `supabase init`; port lokal 553xx (54321 dipakai project lynko-mobile); signup dimatikan, sandi min 8; bucket foto-progres (publik) & foto-laporan (privat) 5 MiB JPG/PNG; migrasi `20261210000000_skema_awal.sql`: 14 tabel, view v_proyek_status (RULE-01), v_desa_ringkasan, v_desa_skor (RULE-02), nomor tiket (RULE-03), status hanya maju (RULE-04), trigger jejak (RULE-08/09), RLS per desa/wilayah (RULE-10–12)
- Langkah 4: `supabase/seed.sql` 3 desa (tanggal relatif, ADR-06), 12 foto progres + 2 foto laporan di `supabase/seed-foto/` (kredit di KREDIT.md), `scripts/seed-akun.mjs` (4 akun `*@terangdesa.test`, sandi dari `SEED_PASSWORD`), `npm run db:reset`
- Langkah 5: `src/lib` (format rupiah/tanggal, cx), `src/server/repositories/supabase.ts` (klien sesi, publik, layanan), komponen `ui/` (Button/ButtonLink, Field, Input+Password, Textarea, Select, ChipStatus, Feedback, SkorRing, ProgressGanda, Logo), `publik/` HeaderPublik + FooterPublik, `internal/` ShellInternal (sidebar expanded/rail, top bar, bottom bar); halaman / sementara jadi pratinjau komponen
- Dokumen: SRS 1.0 → 1.1 (RULE-02 kelengkapan diperjelas), TDD 1.1 → 1.2 (skema sesuai migrasi, SEED_PASSWORD, port lokal, perintah CLI v2), AGENTS.md Commands DB, .env.example + SEED_PASSWORD
- Dependency: lucide-react (ikon set DESIGN.md), @supabase/supabase-js + @supabase/ssr (klien Supabase TDD §3), server-only (cegah klien service role terbundel ke browser)
- Ditemukan & diperbaiki: token spacing bernama xs–4xl bentrok dengan `max-w-*` Tailwind (teks footer selebar 24 px) → dihapus, pakai skala angka
- **Commit**: belum
- **Verification**: view menghasilkan skor 88/72/54, serapan 71/64/49%, alarm 0/2/3, rata progres 68/50/31 sesuai 00-INVENTORY; tes sesi admin: ubah pos sendiri ✓ + jejak tercatat, ubah pos desa lain 0 baris, hapus jejak 0 baris, anon baca laporan 0 baris, status mundur ditolak INVALID_TRANSITION; pratinjau di browser 1440 & 360 tanpa scroll horizontal; lint ✓ typecheck ✓ build (lihat di bawah)
- Belum dicek: ShellInternal di browser (dipakai mulai langkah 12)

### 2026-12-10 — Langkah 6: SCR-01 Beranda (ref: FR-01, FR-20, FR-23, API-01)
- Branch `feat/beranda`. Data: `src/server/repositories/publik.ts` (desa+skor+ringkasan, proyek alarm, papan, foto terbaru), `src/server/services/portal.ts` (urut Perlu diperhatikan: selisih terbesar lalu hari tanpa update, maks 2), route `GET /api/v1/desa` (API-01)
- Komponen: HeroBeranda (foto + scrim, navbar transparan, eyebrow, headline dua nada, CTA accent + kaca, sumber data, deretan desa berjalan), NavBeranda (NavHero + NavMelayang via IntersectionObserver), CaraKerja (LangkahAlur + PapanProyek dengan QR asli ke /proyek/{id}), KartuProyek (biasa + lebar), KartuDesa; halaman `/` dengan Suspense + skeleton (Cache Components)
- Perubahan komponen dasar: ProgressGanda batang 32 px + track arsir (pola SVG, bukan gradien), Button varian `kaca`, rupiahPendek miliar 2 desimal (Rp1,10 M); next.config: remotePatterns Storage, `agentRules: false` + `experimental.agentUpgrade: false`
- Ditemukan & diperbaiki: `next dev` menyisipkan blok "nextjs-agent-rules" ke AGENTS.md (ikut ter-commit di 389e2a7) → dihapus dan generator dimatikan; tombol responsif ganda karena `hidden` kalah dari `inline-flex` → dibungkus wrapper
- Dependency: qrcode + @types/qrcode (QR papan proyek, FR-16)
- Disengaja tidak dibuat: tombol Cari di navbar hero (tidak ada fitur cari di PRD)
- MAP.md: kolom Code path diisi untuk 21 komponen yang sudah ada
- **Commit**: belum
- **Verification**: data tampil sesuai seed (skor 88/72/54, Perlu diperhatikan = Rabat beton + Lampu jalan); tanpa scroll horizontal di 360, 768, 1024, 1440, 1920; tinggi kartu hero 640 di 1920; foto Storage termuat; tombol kaca teks putih
- Belum terverifikasi: Navbar melayang (panel browser tersembunyi sehingga IntersectionObserver tidak berjalan)

### 2026-12-10 — Langkah 7: SCR-02 Halaman desa (ref: FR-02, FR-23, API-02)
- Langkah 6 di-commit dulu: `feat: add beranda public home` (e3472f0, branch `feat/beranda`)
- Data: repository `ambilDesa` (desa + v_desa_ringkasan + v_desa_skor + jumlah desa sewilayah), `ambilProyekDesa`, `ambilBidang` (realisasi per bidang); service `dataDesa` (alarm diurut seperti beranda, proyek lain berjalan dulu lalu selesai, proyek diam > 30 hari); route `GET /api/v1/desa/[slug]` (API-02, NOT_FOUND 404)
- Komponen dari kanvas S-02: JudulDesa (banner + kartu angka menumpang), IsiDesa (uang terpakai, proyek alarm, proyek lain, ke mana uangnya, strip skor), SumberData; halaman `/desa/[slug]` dengan Suspense + skeleton, judul tab per desa; `app/not-found.tsx` (UI-UX §5.1 NOT_FOUND desa/proyek)
- Teks dari data, bukan salinan kanvas: meta "4 proyek berjalan" (kanvas 5, padahal Talud selesai), "2 proyek diam, terlama 84 hari" (kanvas 1/43), alasan alarm per kartu (lewat target / update terakhir). Keterangan Kelengkapan hanya tampil bila 100; Tindak lanjut tanpa keterangan (DEC-16). Persen bidang dibulatkan ke bawah (sama dengan serapan FR-02), jadi 63% di tempat kanvas 64%
- Rounding token: angka 24/20 px kanvas → `text-h1` bold (22/20); angka besar 64/48/36 → `text-hero` (68/52/38, sesuai DESIGN.md Isi desa)
- MAP.md: Code path Judul desa, Isi desa, Sumber data
- `rupiahPendek` miliar dibulatkan biasa (DEC-15, KI-1)
- **Commit**: `feat: add desa page`
- **Verification**: API-02 Sukamaju belanja 1.318.000.000, serapan 64, skor 72 (FR-02 AC); slug salah → API 404 dan halaman "Halaman tidak ditemukan" (+noindex, HTTP 200 karena streaming); screenshot Firefox headless 360, 768, 1024, 1440, 1920 dibandingkan dengan frame S-02; typecheck, lint, build lulus
- Belum terverifikasi: fokus keyboard SCR-02

### 2026-12-10 — Browser cek pakai Firefox
- Playwright MCP (user scope) diarahkan ke Firefox (`--browser firefox`), build Playwright Firefox v1553 diunduh ke cache user; tanpa Chrome, tanpa sudo
- Navbar melayang SCR-01 terverifikasi di 1440: opacity 0 di atas, 1 setelah scroll melewati hero, kapsul tampil
- **Commit**: tidak ada (konfigurasi di luar repo)

### 2026-12-10 — Langkah 8: SCR-03 Proyek desa + peta (ref: FR-03, FR-05, API-03)
- `src/lib/proyek.ts`: saring (cari nama/lokasi tidak peka huruf besar + status), urut (alarm → berjalan → selesai), hitung per status; "Berjalan" di filter = berjalan tanpa alarm (sesuai angka kanvas 5/2/2/1). Self-check assert lulus (di scratchpad, project belum punya setup test)
- Service `dataProyekDesa`; route `GET /api/v1/desa/[slug]/proyek` (API-03: `q` maks 100, `status` enum → VALIDATION_ERROR 400 + `fields`; NOT_FOUND 404)
- Komponen: JudulHalaman, Segmented, FilterStatus (ui); DaftarProyek (client: cari, filter, tab Daftar/Peta di 360/768), PetaProyek (Leaflet + OSM, pin Alarm 36 berikon / titik 18 Berjalan & Selesai, legenda, popup dibangun lewat textContent, pesan "Peta belum bisa dimuat…" saat ubin gagal); halaman `/desa/[slug]/proyek` + skeleton S-03b; override CSS popup Leaflet di globals.css
- Dependency: leaflet 1.9.4 + @types/leaflet (peta OSM, FR-05; stack AGENTS.md, Q-LOMBA-4 library fungsional). Tanpa react-leaflet
- Penyimpangan kecil: kolom cari radius md 12 (DESIGN.md input) bukan lg 16 di kanvas; tombol zoom peta di kanan atas (kanvas tanpa zoom, kiri atas dipakai legenda); tinggi peta tab 360/768 = 480 (tidak digambar); peta sticky setinggi viewport di 1024+
- MAP.md: Code path Segmented, Segmented item, Pin peta, Filter status, Legenda peta, Judul halaman
- **Commit**: `feat: add desa project list and map`
- **Verification**: API-03 jumlah 5/2/2/1, filter alarm = Rabat beton + Lampu jalan (FR-03 AC), cari "KRAJAN" = 2, status salah 400, slug salah 404; Firefox (Playwright): 5 pin di 1024/1440/1920, filter Alarm → 2 pin + 2 kartu (FR-05 AC), cari tanpa hasil → state kosong, "Hapus filter" memulihkan 5, popup dibuka lewat klik dan keyboard (Enter), tab Peta di 360/768 → peta 328×480 / 720×480 dengan 5 pin, tanpa scroll horizontal, tanpa console error; typecheck, lint, build lulus
- Ubin OSM diblokir → pesan "Peta belum bisa dimuat…" tampil dan filter daftar tetap jalan (FR-05 AC 2)

### 2026-12-10 — Langkah 9: SCR-04 Detail proyek (ref: FR-04, FR-20, FR-22, API-04, DEC-17)
- Migration `20261210130000_v_laporan_publik.sql` (disetujui user, DEC-17): view laporan tanpa data pribadi + penanda `bernama`; TDD §4 → 1.3. Diterapkan ke DB lokal (migration up + `create or replace` lewat container karena kolom `bernama` ditambah setelahnya)
- Repository `ambilProyek`, `ambilRiwayat`, `ambilLaporanProyek`; service `dataProyek` (id bukan UUID → null/404, sebelum-sesudah = entri berfoto pertama vs terakhir, null bila < 2); route `GET /api/v1/proyek/[id]` (API-04, field `dibalasPada`)
- Komponen: JudulProyek, PanelAlarm (kalimat per alasan RULE-01), SliderSebelumSesudah (input range: mouse, sentuh, keyboard), JadwalProyek (jalur mulai→target, zona lewat target, garis hari ini), TimelineItem, LaporanProyek (RULE-10: anonim/bernama tanpa nama), BarLapor (360, muncul saat tombol Lapor atas keluar layar); halaman `/proyek/[id]` + skeleton, footer tanpa banner ajakan
- Penyimpangan: tanpa "±40 m dari 160 m" dan sub-judul riwayat ("pengecoran …") karena tidak ada di skema; tombol jam di Jadwal tidak dibuat (tanpa fungsi); arsir jalur Jadwal memakai `arsir-dana` (lebih pucat dari garis oranye kanvas); keterangan slider tanpa kata "jalan" (berlaku untuk semua proyek)
- MAP.md: Code path Judul proyek, Panel alarm, Slider sebelum-sesudah, Jadwal proyek, Timeline item, Laporan proyek
- **Commit**: `feat: add project detail page`
- **Verification**: API-04 Rabat beton dana 85, fisik 25, lewat 8 hari, selisih 60 (FR-04 AC); id salah / bukan UUID → 404 dan halaman tidak ditemukan; anon bisa baca v_laporan_publik, tabel laporan tetap kosong untuk anon; Firefox: 5 lebar tanpa scroll horizontal, slider digeser keyboard (50 → 70), bar Lapor 360 muncul setelah scroll, Talud tanpa panel alarm / slider / laporan sesuai States SCR-04, tanpa console error; typecheck, lint, build lulus

### 2026-12-10 — Langkah 10: SCR-05 Lapor + batas laporan (ref: FR-06, FR-07, API-05, RULE-03, RULE-06, RULE-10, DEC-18, DEC-19)
- Keputusan user dulu masuk docs: SRS 1.2 FR-06 (maks 3 foto, keterangan maks 1000, DEC-18); teks S-05 ikut RULE-10 dan tanpa janji 3 hari kerja (DEC-19)
- `src/lib/laporan.ts`: validasi bersama form + server, teks error UI-UX §5.1; self-check assert lulus (scratchpad)
- Server: repository `laporan.ts` (service role hanya insert laporan, nomor tiket, batas laporan, foto laporan; ADR-02), service `kirimLaporan` (tipe foto dari magic bytes, isi penuh dibaca setelah lolos ukuran, desa dari proyek atau `?desa`, IP di-hash SHA-256 + `IP_HASH_SALT`, laporan dihapus bila unggah foto gagal), route `POST /api/v1/laporan` (badan > 3×5 MB ditolak 413 sebelum dibaca)
- UI: FormLapor (3 bagian bernomor, banner error + fokus, pilih/ganti proyek, layar terkirim S-05b dengan fokus ke judul), UploadFoto, PilihLokasi (Leaflet, "Ubah titik" → ketuk/geser pin), StepperTiket, SetelahKirim; halaman `/lapor` (`?proyek`, `?desa`, atau pilih desa dulu); KartuDesa dapat prop `href`
- Foto yang lolos batas diperkecil di browser (sisi terpanjang 1600 px, JPEG 0,85) supaya kiriman muat di batas body fungsi Vercel ~4,5 MB; EXIF/GPS kamera ikut terbuang. Server tetap menolak > 5 MB
- Bug ditemukan saat tes & diperbaiki: `className` dinamis di div peta menimpa kelas Leaflet saat "Ubah titik" diklik → kelas dinamis dipindah ke pembungkus
- Keterbatasan: memindah titik lokasi belum bisa lewat keyboard (titik bawaan = lokasi proyek / desa); hitung-lalu-catat batas kirim tidak atomik (`shortcut:` di kode)
- MAP.md: Code path Upload foto, Pilih lokasi, Proyek terpilih, Setelah kirim, Stepper tiket
- **Commit**: `feat: add citizen report form`
- **Verification**: curl API-05: anonim valid → TD-2612-0418 (FR-06 AC1); keterangan 12 + foto 7,2 MB → 2 error isian (FR-06 AC2); GIF bernama .jpg → UNSUPPORTED_FILE; tanpa proyek & desa → 404; IP sama 6× → 201×5 lalu 429 (FR-07 AC1); catatan IP dimundurkan 61 menit → 201 (FR-07 AC2). Firefox: banner + fokus, AC2 di form, ubah titik tersimpan, layar terkirim + fokus judul, `/lapor` tanpa parameter → 3 kartu desa, `?desa` → pilihan proyek, proyek salah → tidak ditemukan, 360 tanpa scroll horizontal, tanpa console error. `npm run db:reset` lulus dari nol (view punya `bernama`), data uji terhapus, skor Sukamaju kembali 72. typecheck, lint, build lulus
- Security (baris yang disentuh): SEC-10 verified (validasi server `validasiLaporan` + magic bytes); SEC-11 verified (tanpa HTML mentah dari data warga; satu-satunya `dangerouslySetInnerHTML` = SVG QR buatan server di CaraKerja); SEC-12 verified (hanya query builder + rpc); SEC-19 verified untuk API-05 (RULE-06), GET publik lain tanpa rate limit (belum dicek, di luar langkah ini); SEC-20 verified (multipart rusak → 500 pesan umum); SEC-21 verified (laporan tetap tanpa policy anon, insert lewat service role di server); SEC-03 verified (kunci server tidak ada di `.next/static`, klien hanya impor tipe)
- Belum terverifikasi: x-forwarded-for di Vercel tidak bisa dipalsukan klien (perlu dicek saat deploy, langkah 23)

### 2026-12-10 — Langkah 11: SCR-06 Lacak tiket (ref: FR-08, API-06, RULE-03, RULE-04, RULE-10, DEC-20, KI-2)
- Keputusan user dulu ke docs: TDD 1.4 ADR-02 + env var, service role juga untuk lacak (DEC-20); risiko nomor tiket mudah ditebak dicatat (KI-2, diterima untuk lomba)
- Repository `ambilLaporanTiket` (service role: kolom publik + `bernama` dari v_laporan_publik, keterangan/lokasi/balasan dari tabel; nama & WhatsApp tidak pernah dibaca; signed URL foto 60 menit), service `lacakTiket` (format RULE-03, huruf kecil diterima), route `GET /api/v1/laporan/[tiket]` (API-06: 400 format, 404 tidak ada, `pelapor` anonim/bernama)
- UI: halaman `/lacak` server-rendered dengan form GET (jalan tanpa JavaScript, tautan `?tiket=` langsung tampil): kepala tiket, proyek yang dilaporkan, StepperTiket (lewat hijau bercentang, aktif oranye, sesuai kanvas), catatan Berikutnya per status, balasan + Avatar inisial, Laporanmu + foto, state tidak ditemukan S-06a; komponen Avatar baru
- Penyimpangan: teks "Berikutnya" per status ditulis sendiri (dokumen hanya memberi contoh satu status); foto laporan `unoptimized` supaya foto privat tidak masuk cache optimasi gambar
- MAP.md: Code path Avatar, Isi laporan
- **Commit**: `feat: add ticket tracking page`
- **Verification**: API-06 td-2611-0389 (huruf kecil) → Ditanggapi, balasan Sudarto, pelapor "bernama" tanpa nama; TD-2612-9999 → 404 (FR-08 AC2); TD-26 → 400; signed URL foto → 200 image/jpeg, path publik tanpa token → 400. Firefox: 0417 Ditinjau + "Belum ada balasan" + 2 foto termuat; 0389 balasan "Sudarto, Sekretaris Desa · 3 Des 2026" + avatar SD; 9999 → state tidak ditemukan + isian aria-invalid; format salah → pesan UI-UX §5.1; 360 tanpa scroll horizontal; tanpa console error; typecheck, lint, build lulus. FR-08 AC1 (0417 Ditanggapi) baru terpenuhi setelah admin membalas saat demo (00-INVENTORY: Ditinjau → Ditanggapi 3 Des lewat S-12a), bukan dari seed
- Security: SEC-10 verified (format tiket dicek server); SEC-20 verified (404/400 tanpa detail internal); SEC-03 verified (service role hanya di repository server)

### 2026-12-10 — Langkah 12: SCR-08 Masuk + kunci akun + proteksi peran (ref: FR-09, FR-10, FR-11, API-09, API-10, RULE-05, DEC-21)
- Branch baru `feat/internal-auth` dari `feat/beranda` (aturan git: perubahan auth di branch sendiri; merge ke main ditunda atas permintaan user)
- Migration `20261210140000_kunci_akun.sql` (disetujui user, DEC-21): `cek_kunci(email)`, `catat_gagal_masuk(email)` untuk anon, `reset_gagal_masuk()` untuk sesi sendiri; email tak dikenal diperlakukan sama dengan akun tidak terkunci; setelah kunci habis hitungan mulai dari nol. TDD 1.5 (ADR-07, §4)
- Server: repository `auth.ts`, service `auth.ts` (validasi email + kata sandi 8–72, kunci sebelum Supabase Auth, pesan gagal umum, `wajibPeran`, `sesiInternal`), route `POST /api/v1/auth/login` (401/423/400) dan `POST /api/v1/auth/logout` (204 untuk API, 303 ke /masuk untuk form ShellInternal), `src/proxy.ts` (segarkan cookie sesi, tanpa sesi → /masuk atau 401 untuk /api/v1/admin|pengawas)
- Cookie sesi dipaksa httpOnly + Secure (produksi) + SameSite=lax di setiap penulisan: `@supabase/ssr` tidak meneruskan httpOnly dari cookieOptions (aplikasi tidak memakai klien Supabase di browser)
- UI: halaman `/masuk` (panel foto 1024+, kartu form, banner tunggal + fokus, ikon mata, sudah masuk → langsung ke dasbor) + FormMasuk; `/admin` dan `/pengawas` minimal dengan ShellInternal (isi dasbor menyusul langkah 13 dan 17, ditandai `shortcut:`); peran salah alamat diarahkan ke dasbor perannya (forbidden() butuh flag eksperimental)
- **Commit**: `feat: add login, account lock and role guard`
- **Verification**: curl: tanpa sesi /admin → 307 /masuk (FR-11 AC1); validasi → 400; admin Sukamaju → 200 tujuan /admin (FR-09 AC1); salah 4× → 401, ke-5 → 423, benar ke-6 → 423 "Coba lagi pukul 21.03" (FR-10 AC1); kunci dimundurkan → masuk 200, gagal_masuk=0 (FR-10 AC2); email asing 6× → selalu INVALID_CREDENTIALS (tidak bocor); pengawas → /pengawas; logout → 204 lalu /admin → 307. Firefox di build produksi (port 3100): banner gagal tanpa error per isian + fokus, ikon mata, masuk → /admin, cookie httpOnly tidak terbaca `document.cookie`, admin buka /pengawas → /admin tanpa isi pengawas, /masuk saat masuk → /admin, tombol Keluar → /masuk lalu /admin → /masuk, 360 tanpa panel foto & tanpa scroll horizontal, tanpa console error; typecheck, lint, build lulus. Hitungan gagal di DB dikembalikan ke 0 setelah tes
- Security: SEC-13 verified (hash kata sandi oleh Supabase Auth, aplikasi tidak menyimpan kata sandi); SEC-14 verified (cookie httpOnly/Secure/SameSite di build produksi, keluar memanggil signOut); SEC-15 verified (RULE-05 lewat fungsi DB); SEC-16/SEC-18 verified untuk /admin, /pengawas, /api/v1/admin|pengawas (proxy + `wajibPeran` di halaman); SEC-21 verified (fungsi security definer hanya mengembalikan jam terkunci)
- Belum terverifikasi: FR-11 AC2 (admin Sukamaju mengubah data Mekarjaya → FORBIDDEN) karena endpoint ubah data baru dibuat di langkah 14–16
- Catatan: dev server port 3000 milik user belum memuat ulang perubahan cookie (masih tanpa HttpOnly di sana); restart dev server

### 2026-12-10 — Keputusan untuk langkah 15 (ref: Q-SRS-1, Q-SRS-2, DEC-22–25)
- SRS 1.3: FR-14 pilihan bidang (Q-SRS-2 Closed), FR-15 foto 1–5 + catatan wajib 20–1000 (Q-SRS-1 Closed); TDD 1.6: ADR-12 pengecilan foto di browser
- Nama proyek tetap 3–120 (DEC-24), berbeda dengan petunjuk kanvas
- **Commit**: `docs: close Q-SRS-1 and Q-SRS-2`

### 2026-12-10 — Langkah 13: SCR-09 Dasbor admin (ref: FR-12, API-11, RULE-01, RULE-11)
- Repository `admin.ts` (sesi pengguna + RLS: slug desa, serapan bulanan, laporan desa dengan nama untuk admin terkait RULE-10), service `dataDasborAdmin` (alarm, laporan sepekan, belum ditanggapi, target terdekat = proyek berjalan dengan target belum lewat paling dekat), route `GET /api/v1/admin/dasbor` (401 tanpa sesi, 403 FORBIDDEN untuk pengawas)
- UI: halaman `/admin` dengan ShellInternal (aksi Update progres + halaman publik desa), judul + menu "Tambah data" (`<details>`), Alarm banner, KpiCard (Bar, Donut, None), GrafikSerapan (matriks titik SVG `viewBox`, 1 titik = Rp5 jt, tabel teks untuk pembaca layar, 360 hanya Jul–Des), LaporanTerbaru (tab Semua/Baru), JadwalProyek dengan prop `judul` ("Target terdekat"), tabel Proyek berjalan (disembunyikan di 360 seperti kanvas)
- Bug ditemukan & diperbaiki: supabase-js membaca `Date.now()` saat memuat sesi → Cache Components menolak saat prerender `/admin` dan `/masuk` (error di log server, objek `Error` kosong di console dev) → `await connection()` di `supabaseSesi`; caption tabel `sr-only` tampil di Firefox → `sr-only` dipindah ke pembungkus
- Penyimpangan dari kanvas (data tidak ada di skema): tanpa "rencana" per bulan (titik arsir Sisa rencana, "% dari rencana"), tanpa pembagian dua kolom per tanggal 1–15/16–akhir (dua titik per baris tetap dipakai), tanpa pemilih tahun/semester (satu tahun data); "Belanja bulan ini" memakai bulan berjalan (kanvas menampilkan bulan lalu); tanpa tombol Bagikan, menu titik tiga, bantuan, cari Ctrl K, lonceng berfungsi, urutan kolom tabel (fitur tidak ada di PRD); Sidebar belum punya bagian "Lainnya", tautan bawah, dan tombol ciutkan (dicatat untuk langkah 20). Recharts tidak dipasang (grafik titik lebih tepat dengan SVG)
- MAP.md: Code path KPI card, Grafik serapan bulanan, Kartu daftar, Alarm banner
- **Commit**: `feat: add admin dashboard`
- **Verification**: API-11: admin Sukamaju → 2 alarm Rabat beton + Lampu jalan, serapan 64% 843,6 jt / 1.318 jt, 12 bulan, laporanBaru kosong, target terdekat Lampu jalan; pengawas → 403; tanpa sesi → 401. Firefox di build produksi: banner menyebut 2 alarm dengan dana/fisik (FR-12 AC1), tab Baru → "Belum ada laporan baru." (FR-12 AC2), 168 titik = Σ realisasi / Rp5 jt, menu Tambah data terbuka, 1024 dan 360 tanpa scroll horizontal, tabel tersembunyi di 360, tanpa console error, log server tanpa error di 9 rute; typecheck, lint, build lulus

### 2026-12-11 — Langkah 14: SCR-10 Kelola anggaran (ref: FR-13, FR-11, API-12–API-15, RULE-07, RULE-08, RULE-11, DEC-26, DEC-27)
- `src/lib/anggaran.ts` validasi pos bersama form + server (tambah semua isian; ubah minimal satu angka, realisasi ≤ anggaran); self-check assert lulus (menangkap bug: realisasi ikut ditandai saat anggaran sendiri tidak valid)
- Repository (sesi + RLS): anggaran desa tahun berjalan, pos + proyek terhubung, ambil pos + desa pemilik, insert/update/delete; service `anggaran.ts` (cek pos milik desa admin → FORBIDDEN eksplisit, RLS lapisan kedua; pos milik proyek → POS_IN_USE); route API-12 GET, API-13 POST, API-14 PATCH, API-15 DELETE; penjaga bersama `cekApi(peran)` di service auth. Jejak ditulis trigger DB (RULE-08)
- UI: halaman `/admin/anggaran` (kartu Pendapatan/Belanja/Realisasi, banner info, `?tambah=1` membuka form), TabelAnggaran (tabel bertingkat 768+, kartu 360, menu "…" lewat `<details>`, modal Ubah realisasi dengan pratinjau jejak, form Tambah pos, konfirmasi hapus), komponen baru Overlay (`<dialog>` bawaan: Esc, penahan fokus) dan Toast
- Bug ditemukan & diperbaiki: `router.replace` + `router.refresh` bersamaan saling menimpa (URL tetap `?tambah=1`); error isian tetap tampil setelah nilai dibetulkan; urutan pos disamakan dengan kanvas (pos proyek dulu)
- Penyimpangan: tanpa "Alasan perubahan" (DEC-26), tanpa tab Pendapatan (DEC-27), tanpa ikon urut kolom; Tambah pos tidak digambar di kanvas, memakai gaya modal S-10a
- MAP.md: Code path Overlay, Toast, Tabel
- **Commit**: `feat: add budget management`
- **Verification**: curl di build produksi: GET 5 bidang; realisasi Rabat beton 120 jt → 157,25 jt → 200, 2 jejak baru "mengubah realisasi … oleh Sudarto", dana terpakai publik 85 (FR-13 AC1); 190 jt → 400 isian `realisasi` (FR-13 AC2); admin Sukamaju PATCH pos Mekarjaya → 403 FORBIDDEN dan nilai tetap (FR-11 AC2); hapus pos proyek → 409 POS_IN_USE; tambah lalu hapus → 201/204 + jejak tambah & hapus; validasi tambah → 400 tiga isian; pengawas → 403; tanpa sesi → 401. Firefox: buka-tutup bidang, error melebihi anggaran lalu hilang setelah dibetulkan, pratinjau jejak, toast + baris diperbarui, POS_IN_USE di dialog, Esc menutup dialog, tambah via `?tambah=1` → URL bersih, hapus → pos hilang, 360 kartu tanpa scroll horizontal, tanpa console error, log server bersih. `npm run db:reset` setelah tes (data seed kembali). typecheck, lint, build lulus
- Security: SEC-10 verified (validasi server `validasiPos`); SEC-16/SEC-17 verified (cekApi + cek desa pemilik pos + RLS admin_tulis); SEC-20 verified (pesan umum per kode)
- Catatan: dev server port 3000 milik user tidak berjalan saat tes (dites di build produksi port 3100 milik sesi ini, sudah dimatikan)

### 2026-12-11 — Langkah 15: SCR-11 Kelola proyek + progres + QR (ref: FR-14, FR-15, FR-16, API-16–API-20, RULE-01, RULE-07, RULE-08, RULE-11, DEC-28–30)
- `src/lib/proyek.ts`: `validasiProyek` (tambah semua wajib; ubah digabung nilai lama, anggaran ≥ realisasi, target ≥ mulai), `validasiProgres` (0–100, catatan 20–1000, foto 1–5 JPG/PNG ≤ 5 MB), `kodePapan` (huruf awal + konsonan kata pertama + nomor urut per desa, "Rabat…" → RBT-04); self-check assert lulus
- Migration `20261211000000_foto_progres_admin.sql` (DEC-28): policy Storage insert/delete foto-progres untuk folder proyek milik desa admin; diterapkan dengan `supabase migration up`
- Repository admin: `simpanProyekBaru` (pos realisasi 0 lalu proyek; pos dihapus lagi bila proyek gagal), `ubahProyekDb` (proyek + pos terhubung), `simpanProgres` (unggah foto sesi admin → progres → baris foto; unggahan dibersihkan bila gagal). `BarisProyek` ditambah `bidangId`, `posId`
- Service `proyek.ts` (daftar, tambah, ubah, progres, QR, cek proyek milik desa → FORBIDDEN, `alarmDari` bentuk Alarm API-SPEC); route API-16 GET, API-17 POST, API-18 PATCH, API-19 POST multipart, API-20 GET png/svg
- Helper dipindah ke `src/lib` supaya service tidak saling impor: `tahunIni` (format.ts), `tipeAsli` (laporan.ts); `kecilkan` di FormLapor diekspor untuk form progres
- UI: halaman `/admin/proyek` (cari + Segmented status, `?status=` dan `?tambah=1` dari dasbor), KelolaProyek (tabel 768+, kartu 360, menu "…" Update progres / QR papan / Ubah, update terakhir > 30 hari ditandai kecuali proyek selesai), form drawer S-11a, update progres S-11b (dana terpakai baca-saja), QR S-11c (Unduh PNG, Cetak lewat CSS print), toast S-11d. Komponen baru KartuQr; Overlay dapat varian drawer + `className`; Toast dapat baris isi; UploadFoto dapat `maks`/`label`; PilihLokasi dapat `judul`/`pusat`
- Bug ditemukan & diperbaiki: `key` pemasang ulang untuk `?tambah=1` menghapus toast setelah simpan → diganti penyesuaian state saat prop berubah; Talud selesai ikut ditandai "84 hari"
- Penyimpangan: tanpa Foto kondisi awal (DEC-29), QR tanpa URL pendek (DEC-30), tanpa "Gunakan lokasi saya", tanpa ikon urut kolom, tanpa tombol tutup di toast; petunjuk "Maksimal 80 karakter" tidak dipakai (DEC-24). API-SPEC API-19 menulis `catatan?` opsional, kode ikut SRS 1.3 (wajib) — bagian dari API-SPEC yang stale
- MAP.md: Code path Overlay (semua varian), Tabel (Proyek), Kartu QR
- **Commit**: `feat: add project management, progress and QR`
- **Verification**: curl di build produksi port 3100: API-16 urut alarm dulu + filter `status=alarm&q=lampu`; API-17 target < mulai → 400 `targetSelesai` (FR-14 AC2), kosong → 6 isian, valid → 201 RBT-04 realisasi 0; jejak di DB: menambah pos + menambah proyek (FR-14 AC1), ubah target + anggaran tercatat; API-18 anggaran < realisasi → 400; API-19 tanpa foto → 400 `foto` (FR-15 AC2), progres 120 + catatan pendek → 400, berkas bukan gambar → 415, RBT-03 25 → 40 dengan 1 foto → 201 + jejak 25 → 40 (FR-15 AC1), foto di Storage + baris foto, URL publik 200; API-20 png 720×720 + svg, QR dibaca zbarimg = `/proyek/{id}` (FR-16 AC1); proyek Mekarjaya → 403 untuk PATCH, progres, QR (FR-16 AC2, FR-11); pengawas → 403; tanpa sesi → 401; id acak → 404. Firefox 1440: tabel, error isian progres, simpan progres → toast "Progres tersimpan" + baris 70%, QR tampil + nama unduhan `qr-RBT-03.png`, Esc menutup, Tambah dari top bar → drawer, error target, simpan → toast + URL bersih; 360: kartu tanpa scroll horizontal, drawer Ubah penuh layar terisi data lama; console tanpa error, log server bersih. typecheck, lint, build lulus
- Belum diverifikasi: hasil Cetak (dialog print), peta OSM (tile tidak termuat di browser tes), tampilan 1024, form lapor (SCR-05) setelah UploadFoto/PilihLokasi diberi prop baru (hanya typecheck/build)
- Data tes masih di DB lokal: proyek "Rabat beton jalan RT 05", "Drainase gang Melati", "Sumur bor RT 04", progres RBT-03 40% dan Posyandu 70% (belum `npm run db:reset`)
- Security: SEC-10 verified (validasi server + tipe dari isi berkas); SEC-11 n/a (QR lewat `<img>`); SEC-16/17/18 verified (cekApi + cek desa pemilik + RLS + policy Storage); SEC-20 verified (pesan umum); SEC-21 verified (policy Storage baru dibatasi folder proyek desa admin, tulis memakai sesi)

### 2026-12-11 — Langkah 16: SCR-12 Kelola laporan (ref: FR-17, FR-18, API-21–API-23, RULE-04, RULE-08, RULE-10, RULE-11, DEC-31)
- Pickup handoff `docs/handoff/2026-12-11-0813-langkah-16-kelola-laporan.md`: asumsi cocok kecuali Storage (belum ada policy baca foto-laporan untuk admin)
- Migration `20261211010000_foto_laporan_admin.sql` (DEC-31): policy `admin_baca_foto_laporan` (select foto-laporan bila laporan milik desa admin); diterapkan dengan `supabase migration up`
- Docs disinkronkan (disetujui user): TDD 1.6 → 1.7 (§4 policy Storage, ADR-09 signed URL sesi admin), API-SPEC 1.0 → 1.1 (API-05 batas, API-19 catatan wajib + foto 1–5, catatan API-22), UI-UX 1.0 → 1.1 (pesan §5.1 keterangan/foto/catatan)
- `src/lib/laporan.ts`: `STATUS_LAPORAN`, `LABEL_STATUS`, `statusBerikut`, `validasiStatusLaporan` (status harus sesudah status sekarang, boleh melompat; balasan 10–1000 wajib untuk ditanggapi/selesai)
- Repository admin: `ambilLaporanDesaAdmin` ditambah `id`, `kategori`; `ambilLaporanAdmin` (sesi admin, data pelapor, data proyek dari `v_proyek_status`, signed URL foto 60 menit lewat policy baru); `ubahLaporanDb` (P0001 `INVALID_TRANSITION` dari trigger → "mundur", 0 baris → ditolak)
- Service baru `kelolaLaporan.ts` (daftar + jumlah per status + saring status/kategori/q, detail, ubah status); route API-21 GET (page/limit, `meta.jumlah`), API-22 GET, API-23 PATCH (409 `INVALID_TRANSITION`), `_jawab.ts` laporan
- UI: halaman `/admin/laporan` (badge sidebar = diterima + ditinjau), KelolaLaporan: cari tiket/proyek, select Kategori, Segmented status dengan angka di 768+, tabel 768+, kartu 360, drawer detail S-12a (Proyek/Kategori/Lokasi/Pelapor + WhatsApp, data proyek, keterangan, foto, Ubah status hanya pilihan maju, balasan terisi balasan lama, tombol "Simpan & kirim balasan"/"Simpan status", laporan selesai tanpa form), `?tiket=` dari dasbor membuka detail, kosong S-12b, toast "Status laporan diperbarui". Segmented: `label` boleh ReactNode
- Penyimpangan dari kanvas: tab Diterima ditambah (kanvas hanya Semua/Ditinjau/Ditanggapi/Selesai; laporan baru masuk sebagai Diterima); Kartu ringkasan AI disembunyikan (F-18 ditunda); tanpa ikon urut kolom; tombol baris ">" bukan "…" (satu aksi: buka detail). Laporan desa lain → 404 (RLS menyembunyikan barisnya), bukan 403
- MAP.md: Code path Tabel (Laporan)
- **Commit**: `feat: add report management`
- **Verification**: curl di build produksi port 3100: API-21 3 laporan Sukamaju + `meta.jumlah` 0/1/1/1, filter `status=selesai&q=posyandu` → 1, tanpa sesi → 401; API-22 0389 nama + WhatsApp + data proyek + balasan, foto 0417 2 signed URL → 200 image/jpeg; admin Mekarjaya → 404 untuk GET dan PATCH; API-23 mundur → 409 (FR-18 AC2), balasan pendek → 400 `balasan`, ditinjau → ditanggapi + balasan → 200, lacak publik menampilkan balasan, jejak "mengubah status laporan ditinjau → ditanggapi" (FR-18 AC1), `dibalas_nama` "Sudarto, Sekretaris Desa". Browser pane 1440: `?tiket=TD-2612-0417` membuka drawer + 2 foto, balasan kosong → error + fokus, simpan → toast, chip Ditanggapi, badge hilang, angka tab ikut; tab Diterima → state kosong. 360: tanpa scroll horizontal, kartu, drawer penuh layar tanpa elemen keluar, footer sticky terlihat, 0389 nama + WhatsApp, 0352 selesai tanpa form; console tanpa error. typecheck, lint, build lulus. DB di-reset ke seed bersih setelah tes
- Belum diverifikasi: tampilan 1024, pembaca layar pada drawer, sisa dari langkah 15 (Cetak QR, tile OSM, SCR-05 setelah prop baru)
- Security: SEC-10 verified (validasi status/balasan di server); SEC-16/17/18 verified (cekApi admin_desa + cek desa + RLS, policy Storage baca dibatasi desa admin, WhatsApp hanya di API admin, RULE-10); SEC-20 verified (pesan umum)

### 2026-12-11 — Langkah 17: SCR-13 Dasbor pengawas (ref: FR-19, FR-20, API-25, RULE-02, RULE-12)
- Repository `pengawas.ts` (sesi pengawas + RLS): `ambilDesaWilayah` (titik desa), `ambilLaporanWilayah` (tanpa kolom whatsapp, RULE-10). Service `pengawas.ts` `dataDasborPengawas`: desa wilayah (skor/peringkat/serapan dari `ambilDaftarDesa`), alarm wilayah urut `urutProyek`, laporan semua desa; serapan wilayah = rata berbobot belanja, dibulatkan ke bawah
- Route API-25 `GET /api/v1/pengawas/dasbor` (`cekApi("pengawas")`)
- UI `/pengawas`: kartu Belanja/Serapan/Alarm, banner alarm (daftar proyek + alasan, terbanyak per desa) atau "Tidak ada alarm aktif di wilayah ini.", Peringkat desa (skor ring, tautan ke /desa/slug), Peta skor desa (komponen baru PetaDesa: pin berisi inisial + skor, legenda berlabel), daftar laporan semua desa; badge sidebar laporan + alarm; tanpa satu pun tombol ubah
- Penyimpangan dari kanvas: frame punya 1 kartu alarm ringkas, kode menampilkan daftar semua alarm; kartu angka wilayah ditambah dari SRS FR-19; sidebar "Jejak" belum punya halaman (ikut langkah jejak internal)
- MAP.md: Code path S-13 dan Peta kecamatan
- **Commit**: `feat: add supervisor dashboard`
- **Verification**: curl build produksi port 3100: pengawas → 200, wilayah Mekarsari belanja 3.409.500.000 serapan 61 (cocok API-SPEC), 3 desa, 5 alarm (Sukamaju 2, Sidoluhur 3 = FR-19 AC1), tanpa "whatsapp" di payload; tanpa sesi 401; admin 403; pengawas PATCH laporan 403 (FR-19 AC2). Browser 1440 dan 360: tanpa scroll horizontal, 3 pin, tanpa tombol di main, console tanpa error. typecheck, lint, build lulus
- Belum diverifikasi: tampilan 1024, tile OSM dengan koneksi lambat, pembaca layar; baris peringkat 360 diperbaiki (panah disembunyikan) tapi tidak dicek ulang
- Security: SEC-16/17 verified (cekApi pengawas + RLS wilayah), RULE-10/RULE-12 verified, SEC-20 verified

### 2026-12-11 — Langkah 18: SCR-07 Jejak perubahan (ref: FR-21, API-07, RULE-08, RULE-09, RULE-10)
- `src/lib/jejak.ts`: `selisihJejak`, `nilaiJejak` (Rp, %, label status, tanggal), `labelSelisih` (+Rp54,5 jt, +15 poin); repository publik `ambilJejak` (filter jenis, cari nama objek/pelaku dengan karakter filter PostgREST dibuang, rentang halaman, total, tanggal data pertama); service `jejak.ts` `dataJejak` (validasi jenis/page/limit ≤ 100 → VALIDATION_ERROR, desa tak ada → NOT_FOUND, alarm objek saat ini dari `ambilProyekDesa`, tautan objek)
- Route API-07 `GET /api/v1/desa/{slug}/jejak`
- UI `/desa/[slug]/jejak`: breadcrumb, judul + "Catatan tidak bisa diubah atau dihapus.", cari (tunda 300 ms) + Segmented Semua/Anggaran/Proyek/Laporan, daftar per bulan, baris (pelaku + jabatan, aksi, objek + chip Alarm, nilai lama → baru + selisih, waktu), "Menampilkan n dari total · data sejak …", "Muat lebih banyak", kosong "Belum ada perubahan tercatat.", skeleton. Footer publik: tautan Jejak mengarah ke jejak desa
- Penyimpangan: seed memakai `objek_tipe` "bidang" untuk pos non-proyek (SQL trigger menulis "pos"); keduanya diarahkan ke SCR-02. Tanpa ikon per aksi
- MAP.md: Code path S-07
- **Commit**: `feat: add change log page`
- **Verification**: curl build produksi: semua 5 catatan terbaru dulu, selisih realisasi 37.250.000 dan progres 15, alarm Rabat beton + Lampu jalan true (FR-21), filter anggaran 2 / laporan 1, q=sudarto 5, q berisi `%,)(` → 200 kosong (tanpa error), page 2 limit 3 → 2 baris, jenis salah / limit 0 → 400, desa tak ada → 404, DELETE → 405, insert anon ke tabel jejak lewat REST → 401 (FR-21 AC2, RULE-09). Browser 1440 dan 360: tanpa scroll horizontal, tab Laporan 1, cari "posyandu" 1, "zzzz" → state kosong, console tanpa error. typecheck, lint, build lulus
- Belum diverifikasi: "Muat lebih banyak" di UI (data seed hanya 5, dicek lewat API page 2), tampilan 768/1024/1920, pembaca layar
- Security: SEC-10 verified (validasi query + sanitasi q), RULE-09/RULE-10 verified (tabel tanpa policy tulis, tanpa nama pelapor), SEC-20 verified

### 2026-12-11 — Langkah 19: SCR-14 Tentang + kredit (ref: FR-25, US-20)
- `/tentang` statis: daftar isi sticky di 1024+ (tab geser horizontal di 360/768), kartu bagian dengan id `apa-itu`, `cara-melapor`, `panduan`, `pengelola`, `privasi`, `kredit` (tujuan tautan footer yang sudah ada). Isi dari SRS/TDD: privasi = RULE-10, ADR-08, ADR-09; batas foto dan keterangan dibaca dari `src/lib/laporan.ts`
- Penyimpangan: daftar isi tanpa sorotan item aktif saat gulir (tautan jangkar saja); bagian Cara melapor dan Panduan pakai ditambah karena footer sudah menautkannya
- Keputusan user (opsi 1): kredit foto cukup menyebut Unsplash. SRS 1.3 → 1.4 (FR-25 AC2), TDD 1.7 → 1.8, UI-UX 1.1 → 1.2 (Q-UIUX-1 Closed), README; array `FOTO_UNSPLASH` dihapus dari page
- **Belum terisi (butuh user)**: kontak (email/WhatsApp tim) tidak ada di docs sehingga tidak ditampilkan; peran anggota tim (Q-BRD-1) tidak ditulis
- MAP.md: Code path S-14
- **Commit**: `feat: add about page`
- **Verification**: curl `/tentang` 200; Firefox: klik "Kebijakan privasi" di footer beranda → `/tentang#privasi` dan bagian terlihat di bawah header, 1440 dan 360 tanpa scroll horizontal, daftar isi sticky di 1440, console bersih. typecheck, lint, build lulus
- Belum diverifikasi: tampilan 768/1024/1920, pembaca layar

### 2026-12-11 — Langkah 20: cek responsif, aksesibilitas, motion (ref: NFR-02, UI-UX §3 Motion, §4 Accessibility)
- Audit otomatis (Firefox, build produksi) 14 halaman: publik 360/768/1024/1440/1920, internal 360/768/1024/1440. Hasil: tanpa scroll horizontal di semua kombinasi (NFR-02); tanpa gambar tanpa `alt`, tombol/tautan tanpa nama, isian tanpa label, loncatan heading, atau `lang` kosong (dicek di 1440); satu `h1` per halaman; cincin fokus muncul untuk Tab di semua halaman yang dicoba
- Temuan dan perbaikan: target sentuh < 44 px di 360 (UI-UX §4). Dinaikkan ke ≥ 44: tombol menu/keluar (Header, NavBeranda, ShellInternal), Button `sm` di bawah md, tautan kolom footer, daftar isi Tentang, menu aksi tabel (3 komponen) + itemnya, kartu KPI, Segmented, FilterStatus, tab Laporan terbaru, item "Tambah data", tautan "Lihat proyek"
- Motion: `prefers-reduced-motion` sudah mematikan transisi/animasi (globals.css); deretan nama desa di hero (animasi tanpa henti) sekarang `animation: none` saat reduced-motion (sebelumnya hanya durasi 0.01 ms yang berkedip). Diverifikasi: 0 animasi berulang yang berjalan
- Penyimpangan / belum ada: Count-up angka 600 ms dan grafik muncul bertahap (UI-UX §3 Motion) belum diimplementasi; hover kartu naik 2 px sudah. Tautan sebaris dalam kalimat (kredit, alarm pengawas, tautan nama proyek di kartu) dan kontrol bawaan Leaflet (zoom 30 px) tidak dinaikkan (dikecualikan WCAG 2.5.8 untuk inline, pihak ketiga)
- **Commit**: `fix: raise touch targets and stop looping motion`
- Belum diverifikasi: pembaca layar sungguhan (NVDA/VoiceOver), kontras dengan alat ukur (tidak ada perubahan warna), tab Laporan terbaru setelah perubahan terakhir (hanya typecheck/lint), audit label di 360/768/1024

### 2026-12-11 — Langkah 21: checklist security.md §3 dan launch.md §3 (profil `demo`) (ref: SEC-01–SEC-21, LCH-*)
- **Diperbaiki saat pengecekan**: SEC-08 gagal (tanpa header keamanan) → `next.config.ts` kini mengirim CSP, HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, dan `poweredByHeader: false`; CSP diuji di 13 halaman (peta, foto, form) tanpa pelanggaran. Profil demo wajib `noindex` → `robots: noindex, nofollow` di layout (LCH tak terpenuhi sebelumnya). OG/Twitter + `opengraph-image.tsx` 1200×630 + `metadataBase` dari `NEXT_PUBLIC_SITE_URL` (LCH-18). Honeypot `website` di form lapor, ditolak server (LCH-28). `POST /api/v1/laporan` dengan badan bukan multipart sebelumnya 500, kini 400 `VALIDATION_ERROR` (SEC-20)
- Security — SEC-01 verified (gitleaks/trufflehog tidak terpasang → grep pola kunci di berkas terlacak: 0; `.env.example` di riwayat git hanya nama) · SEC-02 verified (`.env`, `.env.*` ignored; selisih nama: ANTHROPIC_* ada di example tapi belum dipakai kode karena F-18 ditunda) · SEC-03 verified (service role / garam IP hanya di `src/server`; `.next/static` bersih) · SEC-04 verified (`npm audit` 0) · SEC-05 verified (`npm outdated`: tailwindcss + @tailwindcss/turbopack 4.3.3→4.3.5, @types/node 20→26 dan typescript 5.9→7 mayor; tidak diterapkan) · SEC-06 verified (semua dependensi dipakai; react-dom diminta Next/React) · SEC-07 verified (jalan di `next start`, tanpa rute dev) · SEC-08 verified setelah perbaikan (header di respons `/`) · SEC-09 verified (tanpa konfigurasi CORS, same-origin) · SEC-10 verified (log langkah 11–19) · SEC-11 verified (satu `dangerouslySetInnerHTML`: SVG QR dari pustaka `qrcode` atas URL buatan server) · SEC-12 verified (tanpa SQL mentah; `.rpc` hanya fungsi tetap berparameter) · SEC-13 verified (hash oleh Supabase Auth) · SEC-14 verified (cookie httpOnly, secure di produksi, sameSite lax, `signOut` di keluar; reset/OTP n/a) · SEC-15 verified dari log langkah 12 (kunci akun ADR-07), tidak diulang hari ini · SEC-16 verified (semua route admin/pengawas memakai `cekApi`/`tolak`, proxy + 401/403 curl) · SEC-17/18 verified (RULE-11, log langkah 14–16) · SEC-19 verified untuk POST laporan (5/jam per hash IP); GET publik tanpa batas (diterima untuk demo) · SEC-20 verified (JSON rusak, id acak, login salah) · SEC-21 verified (14 tabel RLS aktif; `batas_laporan` dan `nomor_tiket` tanpa policy = hanya service role; `jejak` hanya select)
- Launch (profil demo) — LCH-09 verified (bagian privasi di /tentang) · LCH-11 verified untuk URL acak (404); **catatan**: `/desa/<slug tak ada>` menampilkan halaman tidak ditemukan tapi berstatus 200 (streaming di bawah Suspense), belum diubah · LCH-13 verified (langkah 20) · LCH-14 verified sebagian (foto lewat `next/image`; JPG sumber 0,5–1,5 MB di `public/foto`) · LCH-18 verified lokal (tag + gambar 1200×630 200 OK; URL absolut bergantung `NEXT_PUBLIC_SITE_URL` saat deploy) · LCH-19 verified · LCH-27/28 verified · LCH-37 verified internal (8 halaman, semua tautan 200; eksternal tidak dicek) · LCH-38 verified sebagian (`icon.svg` 200; tanpa apple-touch-icon PNG) · noindex verified
- not verified — LCH-12 (belum ada Lighthouse/pengukur kontras), LCH-15 dan LCH-21 (butuh URL deploy), LCH-39 (hanya Firefox desktop + emulasi lebar), LCH-40 (cadangan Supabase cloud, tanya user)
- n/a — LCH-01/05/06/08/16/17/20/30–36 (profil), LCH-02/03/07/10/22–26/29 (tanpa WhatsApp, testimoni, peta alamat, analitik)
- Result: Security 21 verified · 0 not verified · 0 fail (SEC-08 sempat fail, sudah diperbaiki) · Launch: 12 verified · 4 not verified · 0 fail
- **Commit**: `feat: add security headers and launch checks`

### 2026-12-15 — Langkah 21b: kontak dan peran tim di halaman Tentang (ref: FR-25, SCR-14, Q-BRD-1)
- Keputusan user: langkah 22 (ringkasan AI, F-18) dipindah ke paling akhir; count-up dan grafik bertahap ditunda sampai deploy selesai (polish, boleh setelah freeze)
- `/tentang` bagian Pengelola dan kontak: tiap anggota tampil nama, peran, dan tautan `mailto:` (data dari user); tanggal diperbarui 15 Des 2026
- BRD 1.0 → 1.1: kolom Role tim diisi, Q-BRD-1 Closed. PRD (Derived from BRD 1.0) jadi stale secara versi; isi PRD tidak bergantung pada peran tim
- **Commit**: `feat: add team contacts to about page`
- **Verification**: typecheck, lint, build lulus; Firefox build produksi `/tentang#pengelola` di 360 dan 1440: tanpa scroll horizontal, tautan email tinggi 44 px, console 0 error
- Belum diverifikasi: 768/1024/1920, pembaca layar
- Security: n/a (konten statis); Launch: LCH-09 tetap verified

### 2026-12-15 — Polish: wordmark footer dan Hero beranda foto penuh (ref: SCR-01, DESIGN 3.4)
- Footer publik: wordmark "Terang Desa" dipotong tepi bawah (`h-[0.8em]` + overflow hidden) supaya terlihat sengaja, bukan ekor g yang terpotong (pilihan user A)
- Canvas: komponen Hero beranda (5 ukuran) jadi foto penuh tanpa jarak tepi dan tanpa sudut; navbar hero 24 dari tepi (16 di 360). DESIGN.md 3.3 → 3.4 (permintaan user)
- Kode: `HeroBeranda.tsx` tanpa padding/radius, tinggi 608/572/616/656; `NavBeranda.tsx` padding atas navbar hero 20/24/32
- Doc stale secara versi: BRD, PRD, SRS, UI-UX (Derived from DESIGN 3.3); isinya tidak bergantung pada bentuk hero
- **Commit**: `fix: crop footer wordmark at the bottom edge`, `docs: make home hero full-bleed in design`, `feat: make home hero full-bleed`
- **Verification**: typecheck, lint, build lulus; Firefox build produksi 360: hero 360×608 di 0,0, radius 0, tanpa scroll horizontal; 512: logo 16 dari kiri, kanan 16; canvas dirender di 1440/1920/360
- Belum diverifikasi: 768/1024/1440/1920 di browser (resize Playwright macet; iframe diblokir X-Frame-Options), footer di 360

### 2026-12-15 — Navbar beranda berganti mode begitu di-scroll (ref: SCR-01, DESIGN 3.5, UI-UX 1.3)
- Permintaan user: Navbar melayang muncul begitu halaman di-scroll, bukan setelah hero terlewat. Penanda `#awal-beranda` (16 px, absolut di puncak) menggantikan `#akhir-hero`; hook `useSudahScroll` dipakai Navbar melayang dan navbar hero, navbar hero memudar (opacity 0, `inert`) saat kapsul tampil
- Docs: DESIGN 3.4 → 3.5 (Hero beranda), UI-UX 1.2 → 1.3 (§3 Sticky)
- **Commit**: `docs: show floating nav on first scroll`, `feat: switch home nav mode on first scroll`
- **Verification**: typecheck, lint, build lulus; Firefox build produksi lebar 512: scroll 0/8 → navbar hero, 20/30/40 → kapsul tampil + navbar hero opacity 0, kembali ke 0 → navbar hero; screenshot tanpa navbar bertumpuk
- Belum diverifikasi: lebar desktop (resize Playwright macet), menu mobile yang sedang terbuka saat mulai scroll

### 2026-12-15 — S-08 Masuk: satu kartu, panel foto dan form sama lebar (ref: SCR-08, DESIGN 3.6)
- Permintaan user: halaman masuk setengah-setengah, lalu tata letak mengikuti referensi kartu tunggal. Canvas S-08-masuk/1440, error/1440, 1024: frame baru "Kartu masuk ganda" (surface, radius xl, padding 24, gap 24) membungkus Panel brand (radius lg) dan Kolom form (sama lebar); Kartu masuk tanpa fill/padding, lebar 400; jarak tepi 64 (1440) / 32 (1024). 360 tidak berubah
- Kode: `src/app/masuk/page.tsx` pembungkus `lg:grid lg:grid-cols-2 lg:rounded-xl lg:bg-surface lg:p-6`, kartu form `lg:max-w-100 lg:p-0`, padding halaman `lg:p-8 xl:p-16`; sebelumnya flex membuat panel +96 px lebih lebar. `sizes` foto 55vw → 50vw. DESIGN.md 3.5 → 3.6
- **Commit**: `docs: put login photo and form in one card`, `feat: put login photo and form in one card`
- **Verification**: typecheck, lint, build lulus; canvas dirender di 1440/error 1440/1024; Firefox lebar 512: hanya kartu form seperti sebelumnya, tanpa scroll horizontal
- Belum diverifikasi: tampilan di browser lebar ≥ 1024 (resize Playwright macet)

### 2026-12-15 — S-08 Masuk: halaman putih penuh, bukan kartu mengambang (ref: SCR-08, DESIGN 3.7)
- Permintaan user: jangan jadi kartu besar. Canvas S-08 1440/error 1440/1024: padding frame 0, "Kartu masuk ganda" radius 0 (padding 24 tetap)
- Kode: `src/app/masuk/page.tsx` 1024+ `lg:bg-surface lg:p-6`, pembungkus tanpa radius/bg/padding. DESIGN 3.6 → 3.7
- **Commit**: `docs: drop the floating card on the login page`, `fix: drop the floating card on the login page`
- **Verification**: typecheck, lint, build lulus; canvas dirender di 1440/1024
- Belum diverifikasi: tampilan ≥ 1024 di browser

### 2026-12-15 — Footer publik di bawah layar pertama (ref: SCR-02–SCR-07, SCR-14, DESIGN 3.8, UI-UX 1.4)
- Permintaan user: navbar dan footer tidak tampil bersamaan di satu layar laptop. Saran Claude (disetujui): berlaku untuk semua halaman publik
- Canvas: frame baru `S-06-lacak/kosong/1440` (S-06b, Lacak sebelum mencari; isi 835 + header 65 = 900) + garis penanda batas layar 900 di luar frame; MAP.md baris S-06b
- Docs: DESIGN 3.7 → 3.8 (Layout: isi halaman publik minimal setinggi layar), UI-UX 1.3 → 1.4 (§3 Tinggi halaman, SCR-06 design ref)
- Kode: `min-h-dvh` di `<main>` halaman publik (desa, proyek desa, jejak, proyek, lapor, lacak, tentang, 404) termasuk kerangka loading; skeleton grid desa `content-start` supaya baris tidak melar. Beranda tidak diubah (hero di atas isi)
- **Commit**: `docs: keep the footer below the first screen`, `fix: keep the footer below the first screen`
- **Verification**: typecheck, lint, build lulus; Firefox build produksi 512×799: footer mulai di y 868 (tidak terlihat) di `/lacak`, `/lacak?tiket=TD-0000-0000` (tidak ditemukan), 404; `/desa/mekarjaya` tinggi dokumen 3425, tanpa scroll horizontal
- Belum diverifikasi: lebar desktop, skeleton loading halaman desa (sekilas)

### 2026-12-15 — Rapikan canvas state Lacak (ref: SCR-06, DESIGN 3.8)
- S-06b dipindah ke baris S-06a (kanan frame 1440) dengan label bergaya label baris (22 SemiBold) dan garis batas layar 900 ikut pindah
- S-06a ikut aturan tinggi halaman: Isi 1440 → 835 (header 65 = 900), Isi 360 → 731 (header 69 = 800); footer di bawah layar pertama
- **Commit**: `docs: tidy Lacak state frames on the canvas`
- **Verification**: canvas dirender (baris S-06a + S-06b); baris tidak menimpa S-07 (berakhir y 32409, S-07 mulai 32508)

### 2026-12-15 — Beranda: angka kecamatan + latar berselang (ref: SCR-01, FR-01, DESIGN 3.9, UI-UX 1.5)
- Permintaan user: bagian bawah hero terasa kosong. Draft di canvas disetujui ("udh lumayan"), diterapkan ke S-01 360/768/1024/1440/1920; draft dihapus; baris S-02 ke bawah digeser 766 karena S-01/360 bertambah tinggi
- Canvas: bagian "Angka kecamatan" (4 KPI card None, pil tren dan tombol panah disembunyikan) setelah hero; Cara kerja surface; padding atas Perlu diperhatikan 56 (1024+) / 40
- Kode: `ambilStatusProyek` (repo) + `angka` di `dataBeranda` (service; API-01 tetap, route memilih field); KpiCard `href` opsional; beranda: section angka (`grid md:2 lg:4`), Cara kerja dibungkus `bg-surface`, Perlu diperhatikan `lg:pt-section-md`
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: typecheck, lint, build lulus; HTML produksi memuat Rp3,41 M · 61% · 11 berjalan · 1 selesai · Di 2 dari 3 desa; Firefox 512: 4 kartu bertumpuk 480 px tanpa overflow, Cara kerja putih; API-01 tetap hanya `desa` + `perluDiperhatikan`
- Belum diverifikasi: lebar 768/1024/1440 di browser; S-01s (scroll) tidak diubah; judul KPI card tetap h2 di bawah h2 section (heading level)

### 2026-12-15 — Menu Lainnya beranda kaca gelap (ref: SCR-01, DESIGN 4.0)
- Permintaan user: dropdown putih di atas foto hero kurang cocok
- Kode: dropdown Lainnya di `NavBeranda.tsx` memakai kaca gelap Navbar melayang (`bg-primary-hover/88 backdrop-blur-xl`, garis `on-primary/10`, teks `on-primary/85`, hover `on-primary/10`); DESIGN 3.9 → 4.0
- Canvas: tidak ada frame dropdown terbuka, jadi tidak ada frame yang diubah
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: typecheck, lint, build lulus; kontras teks 85% di atas kaca (kasus terburuk foto putih) 9,09:1
- Belum diverifikasi: tampilan di browser (menu hanya muncul ≥1024, viewport Playwright 512)

### 2026-12-15 — Count-up angka kecamatan (ref: SCR-01, UI-UX §3 Motion)
- Permintaan user: angka di "dalam angka" menghitung dari 0
- Kode: komponen `src/components/ui/AngkaNaik.tsx` (client; 1500 ms ease-out (awalnya 600, user minta lebih lama; UI-UX 1.5 → 1.6) saat terlihat via IntersectionObserver; mati saat `prefers-reduced-motion`; server tetap merender nilai akhir); KpiCard `nilai` menerima ReactNode; beranda memakai AngkaNaik untuk 4 angka
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: typecheck, lint, build lulus; HTML server berisi nilai akhir; Firefox 512: sebelum terlihat "Rp0 | 0% | 0 | 0", setelah di-scroll berhenti di "Rp3,41 M | 61% | 12 | 5"
- Belum diverifikasi: kehalusan animasi frame per frame (rAF tertahan saat evaluate Playwright), mode reduced-motion

### 2026-12-17 — Deretan nama desa berhenti saat di-hover (ref: SCR-01)
- Permintaan user: marquee di bawah hero berhenti begitu kursor di atasnya
- Kode: `HeroBeranda.tsx` deretan `hover:[animation-play-state:paused]`
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: lint lulus; HTML dev server memuat kelasnya
- Belum diverifikasi: hover langsung di browser

### 2026-12-17 — Animasi scroll: kartu muncul (ref: SCR-01, UI-UX 1.7)
- Permintaan user: riset animasi scroll yang cocok, langsung pakai kalau cocok
- Pilihan: CSS scroll-driven (`animation-timeline: view()`, Baseline: Chrome 115, Safari 26, Firefox 159) tanpa dependensi dan tanpa JS, sehingga isi tidak pernah tersembunyi bila browser tak mendukung atau JS gagal; mati saat prefers-reduced-motion
- Kode: `@keyframes muncul` + `@utility muncul-gulir` di `globals.css` (opacity 0 + 16 px → posisi, rentang entry 0–70%, pakai `transform` agar tak bentrok hover `translate`); dipasang `*:muncul-gulir` di grid KPI, Perlu diperhatikan, Peringkat, dan dua kolom Cara kerja
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: lint lulus; CSS dev memuat aturan; Firefox 156 (Playwright, tanpa dukungan) kartu tetap opacity 1 sebelum & sesudah scroll
- Belum diverifikasi: efeknya di browser yang mendukung (Firefox 160 user) — perlu dilihat manual

### 2026-12-17 — Terapkan hasil audit UI/UX (ref: SCR-01, SCR-06, SCR-07, F-06, F-15, DESIGN 4.1)
- Permintaan user: implementasikan laporan audit
- Beranda: strip sumber data + deretan nama desa dihapus (kode, `animate-geser` di globals.css, canvas 5 ukuran + 2 frame scroll; draft dihapus); subjudul "dalam angka" jadi "Data APBDes {tahun} dari {n} desa, diisi perangkat desa · Diperbarui {tanggal}"; judul KPI card beranda h3 (KpiCard `judulH3`)
- Lacak: tautan "Coba tiket contoh" → `/lacak?tiket=TD-2611-0389` (hanya sebelum mencari)
- Footer: "Proyek desa" ke `/desa/{slug}/proyek` bila desa diketahui
- Seed: 18 catatan jejak baru (Sukamaju 11, Mekarjaya 6, Sidoluhur 7 total), nilai akhir sama dengan data proyek/laporan; `npm run db:reset` lokal dijalankan
- README: tabel akun demo (tanpa kata sandi) + tiket contoh
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`
- **Verification**: typecheck, lint lulus; db:reset + 4 akun ok; API jejak total 11/6/7; beranda tanpa `animate-geser`, subjudul "Diperbarui 15 Des 2026"; /lacak memuat "Coba tiket contoh"; TD-2611-0389 status Ditanggapi
- Belum: PRD Demo Script langkah 6 (TD-2612-0417 "Ditanggapi") tidak cocok dengan seed (Ditinjau) → keputusan user; deploy; cek responsif desktop

### 2026-12-17 — Kembalikan deretan nama desa berjalan (ref: SCR-01, DESIGN 4.2)
- Permintaan user: strip nama desa yang bergeser dikembalikan
- Kode: `HeroBeranda.tsx` seperti sebelum audit + berhenti saat hover; `animate-geser` di globals.css kembali; subjudul "dalam angka" kembali ke teks semula
- Canvas: strip di 5 frame S-01 + 2 frame scroll ditampilkan lagi, tinggi hero kembali
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`

### 2026-12-17 — Naskah demo selaras dengan data (ref: PRD §6, F-06, F-11)
- Keputusan user: langkah 6 pakai TD-2611-0389 (sudah dibalas), TD-2612-0417 dibalas di langkah 10. PRD 1.0 → 1.1; UI-UX 1.7 → 1.8 (SCR-06 tautan tiket contoh)
- Catatan: SRS 1.4 dan UI-UX menyebut "PRD 1.0" di Derived from (perubahan ini hanya Demo Script)
- **Commit**: `docs: add district numbers and polish the home page`, `feat: add district numbers and demo polish`

### 2026-12-17 — Deploy: Supabase cloud + Vercel (langkah 23)
- Persetujuan user: "gas deploy sekarang"
- Supabase: project `terang-desa` (ref ioyvimmwsthjqejowrvu, ap-southeast-1, org Aqil Enterprise); `db push --include-seed` 5 migrasi + seed; `seed buckets` 2 bucket + 14 foto; 4 akun demo via `seed-akun.mjs`. Kata sandi DB di `.env.local` (`SUPABASE_DB_PASSWORD`), env cloud di `.env.cloud` (keduanya di-ignore)
- Vercel: project `terang-desa` (aqilnxt-4374), repo GitHub tersambung; env production: URL + anon key (config), service role + IP_HASH_SALT (secret), NEXT_PUBLIC_SITE_URL; `vercel.json` region `sin1` (dekat database); `.gitignore` yang diubah CLI dikembalikan
- README: link demo
- **Commit**: `chore: pin Vercel to Singapore and link the demo`
- **Verification**: https://terang-desa.vercel.app 200; 9 halaman publik 200, /admin & /pengawas 307 tanpa login; TTFB setelah sin1 0,3–1,9 s (sebelumnya 1,2–7 s); lacak TD-2611-0389 Ditanggapi + balasan; jejak Sukamaju 11; QR beranda mengarah ke terang-desa.vercel.app/proyek/…; foto storage 200; login admin Sukamaju 200 → /admin 200 → dasbor 2 alarm → logout 204; header CSP/HSTS/X-Frame-Options aktif; security cepat: SEC-01 grep bersih, SEC-02 ok, SEC-04 0 vulnerability, SEC-11 hanya SVG QR dari pustaka qrcode, SEC-21 RLS di migrasi awal
- Belum: form lapor tidak dikirim di produksi (supaya nomor tiket demo tidak bergeser); pengawas, upload foto, tampilan desktop di browser; Lighthouse

### 2026-12-17 — Poles beranda agar tidak terkesan template (ref: SCR-01, DESIGN 4.3)
- Permintaan user: riset UI/UX polish lalu terapkan; footer tetap seperti semula (permintaan user)
- Hero: eyebrow wilayah dihapus (isinya masuk subjudul), teks rata kiri di bawah foto, tombol tanpa ikon (`HeroBeranda.tsx`)
- Angka kecamatan: satu panel `<dl>` bergaris (grid gap-px di atas border), bukan empat KPI card (`page.tsx`); prop `judulH3` di KpiCard dihapus lagi
- Canvas: komponen Hero beranda 5 ukuran + 5 panel Angka kecamatan
- **Commit**: `docs: left-align the hero and merge district numbers`, `feat: left-align the hero and merge district numbers`
- **Verification**: typecheck, lint, build lulus; screenshot canvas 1440, 768, 360 dicek; tampilan web di browser belum dicek ulang (browser uji ditolak user)

### 2026-12-17 — Repo public + README dirapikan (ref: 99-LOMBA §4)
- Persetujuan user: "ya gas public in repo terus rapiin readme"
- Riwayat git dicek sebelum public: tidak ada file `.env` selain `.env.example`, tidak ada pola key/token, kata sandi seed/DB dan service role key tidak muncul di riwayat
- README: ringkasan AI ditandai belum dikerjakan (rencana lanjutan), Claude API keluar dari stack, setup memakai perintah nyata (`npm install`, `supabase start`, `npm run db:reset`), bagian Penggunaan AI (§G.6)
- **Commit**: `docs: tidy the README for judges`

### 2026-12-18 — Headline hero lebih terbaca, label tombol sesuai tujuan (ref: SCR-01, DESIGN 4.4)
- Persetujuan user: "ya" (dua kelemahan beranda dari penilaian UI)
- Baris kedua headline opasitas 62% → 85% (`HeroBeranda.tsx`); "Lihat semua proyek" → "Lihat semua desa" karena membuka `#peringkat` (`page.tsx`)
- Canvas: komponen Hero beranda 5 ukuran + tombol di 5 frame S-01
- **Commit**: `docs: brighten the hero headline and fix a button label`, `fix: brighten the hero headline and fix a button label`
- **Verification**: typecheck, lint lulus; HTML lokal memuat label dan opasitas baru; canvas 1440 dicek lewat screenshot

### 2026-12-18 — Perbaikan dari cek tampilan HP (ref: SCR-01, SCR-02, SCR-06, SCR-08, RULE-02)
- Permintaan user: "gas perbaiki semua" (temuan cek 390 px di situs publik)
- Kartu desa: angka belanja tidak patah baris (`KartuDesa.tsx`, kolom pertama selebar isi)
- Masuk: panah "Kembali ke portal publik" ke kiri
- Halaman desa: "2 proyek diam, terlama 85 hari" → "2 proyek tanpa update lebih dari 30 hari, 1 di antaranya sudah selesai"; skor dan RULE-02 tidak berubah
- Canvas: panah Masuk dan keterangan kebaruan di 5 ukuran
- Diketahui, tidak diubah: data contoh menua (alarm > 30 hari tanpa update), jumlah alarm bisa naik mulai sekitar 4 Jan 2027
- **Commit**: `docs: sync the canvas with the mobile fixes`, `fix: keep village figures on one line and clarify idle projects`
- **Verification**: typecheck, lint lulus; kartu desa tanpa overflow di 320, 360, 390, 768, 1024, 1440 (Firefox); teks baru tampil di Sukamaju dan Sidoluhur
