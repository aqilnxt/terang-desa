# 05 — UI-UX — Terang Desa

> UI/UX Documentation. Menjawab: apa yang **dilihat dan dialami** user.
> Pemilik tunggal: patterns, flow detail, spesifikasi screen, **semua teks yang dilihat user** (termasuk pesan error).
> Tampilan visual (warna, font, spacing, gaya komponen) TIDAK di sini, tapi di `docs/DESIGN.md`.
> Bukan tempat untuk: persona & arah desain (→ PRD §2, §7), nilai validasi (→ SRS FR-xx), kontrak data (→ API-SPEC).
> Ditulis **setelah** API-SPEC (urutan tulis: … 04 → 06 → 05). Nomor 05 = urutan baca.

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.8 |
| Updated | 2026-12-15 |
| Derived from | PRD 1.0, SRS 1.4, API-SPEC 1.1, DESIGN 3.9 |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft dari desain FIXED V1 Hangat |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-11 | Derived from SRS 1.3 / API-SPEC 1.1; §5.1 pesan batas keterangan, catatan, dan jumlah foto |
| 1.2 | 2026-12-11 | Derived from SRS 1.4; Q-UIUX-1 Closed (SCR-14: teks ditulis saat kode, kredit foto = sumber Unsplash) |
| 1.3 | 2026-12-15 | Derived from DESIGN 3.5; §3 Sticky: Navbar melayang muncul begitu halaman di-scroll (permintaan user) |
| 1.4 | 2026-12-15 | Derived from DESIGN 3.8; §3 Tinggi halaman; SCR-06 design ref S-06b (permintaan user) |
| 1.5 | 2026-12-15 | Derived from DESIGN 3.9; SCR-01 Angka kecamatan (permintaan user) |
| 1.6 | 2026-12-15 | §3 Motion: count-up 600 → 1500 ms (permintaan user) |
| 1.7 | 2026-12-17 | §3 Motion: kartu muncul saat di-scroll (permintaan user) |
| 1.8 | 2026-12-17 | SCR-06 tautan "Coba tiket contoh" (audit UI/UX, permintaan user) |

---

## 1. Design System

- **Source:** `docs/DESIGN.md` v3.3 (vibe skill)
- **Canvas:** FigCraft, file: `docs/design/terang-desa.figcraft` (see `docs/design/MAP.md`)
- **Screen references:** chosen frames `S-xx-<name>` on the canvas; `S-xx` mapped to `SCR-xx` in `docs/design/00-INVENTORY.md` and `docs/design/MAP.md`.

## 2. Component Inventory

| Component (DESIGN.md) | Variants used | Screens |
|---|---|---|
| Hero beranda, Navbar melayang | 5 ukuran; Desktop, 1024, Tablet, Mobile | SCR-01 |
| Header publik, Footer publik | Desktop, Tablet, Mobile, Mobile menu; Desktop, Mobile | SCR-02 s.d. SCR-07, SCR-14 (footer juga SCR-01) |
| Judul desa, Isi desa | 5 ukuran | SCR-02 |
| Judul proyek, Panel alarm, Jadwal proyek, Timeline item, Slider sebelum-sesudah, Laporan proyek | 5 ukuran; Desktop/Mobile; Normal/Terlambat; Default/Last | SCR-04 |
| Kartu desa, Kartu proyek, Kartu proyek lebar, Langkah alur, Papan proyek | Default/Hover; Default/Hover/Alarm | SCR-01, SCR-03 |
| Filter status, Legenda peta, Pin peta | Berjalan, Selesai, Alarm, Popup | SCR-03 |
| Proyek terpilih, Setelah kirim, Upload foto, Pilih lokasi, Select, Input | default, error, terisi | SCR-05, SCR-06 |
| Stepper tiket, Isi laporan, Avatar | Horizontal/Vertical; Inisial/Anonim | SCR-05, SCR-06 |
| Baris jejak, Segmented | Angka/Status × Desktop/Mobile | SCR-07 |
| Input (Password), Logo, Button | default, error, loading | SCR-08 |
| Sidebar internal, Top bar internal, Bottom bar internal, Nav item sidebar | Expanded/Rail × Admin/Pengawas; Aktif per menu | SCR-09 s.d. SCR-13 |
| KPI card, Grafik serapan bulanan, Alarm banner, Kartu daftar | Bar/Donut/None/Loading; Kritis/Peringatan | SCR-01 (KPI card None), SCR-09, SCR-13 |
| Tabel, Header kolom, Sel header | Jenis Proyek/Anggaran/Laporan; Row Default/Hover/Terbuka/Pos | SCR-09 s.d. SCR-12 |
| Overlay, Toast, Kartu QR | Modal, Drawer, Konfirmasi | SCR-10, SCR-11, SCR-12 |
| Kartu ringkasan AI | — | SCR-12 |
| Peta kecamatan, Perbandingan desa | Desktop/Mobile | SCR-13 |
| Chip status, Feedback, Skor ring, Progress ganda, Sumber data, Judul halaman | semua varian | lintas screen |

## 3. Patterns

| Pattern | Rule |
|---|---|
| Form validation | Error di bawah isian setelah tombol kirim ditekan, banner ringkas di atas form berisi jumlah isian yang salah; fokus pindah ke isian salah pertama |
| Loading | Skeleton kartu/baris (Feedback) untuk daftar; tombol menampilkan state loading dan tidak bisa ditekan dua kali |
| Empty state | Feedback Empty: kalimat pendek + satu aksi (mis. "Lihat QR papan proyek") |
| Error | Pesan dari §5.1 + tombol "Coba lagi" bila bisa diulang |
| Feedback | Toast sukses untuk simpan di area admin; layar terkirim untuk laporan |
| Alarm | Chip Alarm + alasan dalam kata ("Selisih 60 poin", "Lewat 8 hari", "43 hari tanpa update"), tidak pernah warna saja |
| Uang | Layar publik dan kartu 360: format pendek (Rp185 jt, Rp157,25 jt, Rp1,32 M). Tabel admin (S-10, S-11 desktop) dan Papan proyek: angka penuh (Rp185.000.000) |
| Tanggal | "8 Des 2026"; waktu "14.12"; relatif hanya untuk umur update ("43 hari") |
| Sticky | Navbar melayang begitu halaman di-scroll, menggantikan navbar hero (SCR-01), peta di samping daftar (SCR-03), kolom samping SCR-04 dan SCR-05, bar Lapor di SCR-04 360 |
| Tinggi halaman | Isi halaman publik minimal setinggi layar; navbar dan footer tidak tampil bersamaan di layar pertama (S-06b) |
| Motion | Count-up angka 1500 ms, grafik muncul bertahap, kartu beranda muncul naik 16 px saat masuk layar (CSS scroll-driven; browser tanpa dukungan langsung menampilkan kartu), kartu naik 2 px saat hover; semua mati saat `prefers-reduced-motion` |

## 4. Accessibility

- Kontras teks mengikuti DESIGN.md (WCAG 2.2 AA); status tidak hanya warna (chip berlabel, ikon, teks alasan).
- Semua isian punya label terlihat; foto punya `alt` (nama proyek + tanggal); peta punya daftar sebagai alternatif.
- Keyboard: semua tautan, tombol, tab, slider sebelum-sesudah (panah kiri/kanan), menu tabel bisa dipakai tanpa mouse; fokus terlihat; overlay mengunci fokus dan tertutup dengan Esc.
- Target sentuh ≥ 44 px di 360.

## 5. Content & Copy

- **Tone:** hangat, jelas, tanpa menyalahkan; kalimat pendek; sapaan "kamu" untuk warga, netral untuk area internal.
- **Language:** Bahasa Indonesia.

### 5.1 Error Message Map

| Code (API-SPEC §3) | User text | Placement |
|---|---|---|
| `VALIDATION_ERROR` (lapor) | Banner: "Laporan belum bisa dikirim" · "Periksa {n} isian yang ditandai merah di bawah." Isian: "Keterangan minimal 20 karakter", "Keterangan maksimal 1000 karakter", "Maksimal 3 foto", "Pilih kategori laporan", "Tandai titik lokasi di peta", "Nomor WhatsApp belum benar, contoh 0812 3456 7890" | Banner di atas form + inline di bawah isian |
| `VALIDATION_ERROR` (admin) | "Periksa isian yang ditandai merah." Isian: "Realisasi tidak boleh lebih dari anggaran", "Target selesai harus sesudah tanggal mulai", "Tambahkan minimal 1 foto bukti", "Maksimal 5 foto", "Catatan minimal 20 karakter", "Catatan maksimal 1000 karakter" | Inline di bawah isian |
| `VALIDATION_ERROR` (lacak) | "Nomor tiket belum lengkap. Contoh: TD-2612-0417" | Inline di bawah isian |
| `FILE_TOO_LARGE` | "Ukuran foto {x} MB melebihi batas 5 MB" | Inline di bawah kotak foto |
| `UNSUPPORTED_FILE` | "Foto harus berformat JPG atau PNG" | Inline di bawah kotak foto |
| `INVALID_CREDENTIALS` | "Email atau kata sandi salah" | Banner di atas isian masuk |
| `ACCOUNT_LOCKED` | "Terlalu banyak percobaan. Coba lagi pukul {jam}." | Banner di atas isian masuk |
| `UNAUTHORIZED` | "Sesi kamu sudah berakhir. Silakan masuk lagi." | Halaman masuk |
| `FORBIDDEN` | "Kamu tidak punya akses ke data ini." | Toast / halaman |
| `NOT_FOUND` (tiket) | "Tiket {tiket} tidak ditemukan" · "Nomor tiket ada di pesan konfirmasi setelah kamu mengirim laporan. Bentuknya TD, tahun-bulan, lalu 4 angka, misalnya TD-2612-0417." | Feedback di bawah isian (SCR-06a) |
| `NOT_FOUND` (desa/proyek) | "Halaman tidak ditemukan" · "Desa atau proyek ini tidak ada atau sudah dipindah." | Halaman |
| `INVALID_TRANSITION` | "Status laporan tidak bisa dikembalikan ke langkah sebelumnya." | Inline di form status |
| `POS_IN_USE` | "Pos ini dipakai proyek {nama}. Hapus atau pindahkan proyeknya dulu." | Dialog konfirmasi hapus |
| `RATE_LIMITED` | "Kamu sudah mengirim 5 laporan dalam 1 jam. Coba lagi sebentar lagi." | Banner di atas form |
| `AI_UNAVAILABLE` | "Ringkasan belum bisa dibuat sekarang. Laporan tetap bisa diproses." | Di dalam Kartu ringkasan AI |
| `INTERNAL_ERROR` / (network error) | "Ada gangguan. Coba lagi sebentar lagi." | Toast + tombol Coba lagi |

## 6. User Flows

### 6.1 Warga memantau proyek — ref US-01, US-02, US-03, US-04, US-14, US-17

1. Buka `SCR-01` → `API-01`; pilih desa di peringkat atau proyek di Perlu diperhatikan.
2. `SCR-02` → `API-02` → "Semua proyek" → `SCR-03` → `API-03`; filter Alarm / peta.
3. Pilih proyek → `SCR-04` → `API-04`.
   - `NOT_FOUND` → halaman tidak ditemukan dengan tautan ke `SCR-01`.
4. Scan QR papan proyek → langsung `SCR-04`.

### 6.2 Warga melapor — ref US-05

1. `SCR-04` → "Lapor kejanggalan" → `SCR-05` dengan Proyek terpilih terisi (tanpa proyek: dari header "Lapor", warga memilih proyek).
2. Isi tiga bagian → "Kirim laporan" → `API-05`.
   - Success → `SCR-05` state terkirim (S-05b) dengan nomor tiket + "Lacak tiket".
   - `VALIDATION_ERROR` / `FILE_TOO_LARGE` → state error (S-05a), isian tidak hilang.
   - `RATE_LIMITED` → banner, form tetap.

### 6.3 Warga melacak tiket — ref US-06

1. `SCR-06` → masukkan nomor → "Lacak" → `API-06`.
   - Success → hasil tiket.
   - `NOT_FOUND` → state tidak ditemukan (S-06a) + "Lapor kejanggalan baru".

### 6.4 Admin desa memperbarui data — ref US-07, US-09, US-10, US-11, US-12, US-15

1. `SCR-08` → `API-09` → `SCR-09` (`API-11`).
   - `INVALID_CREDENTIALS` / `ACCOUNT_LOCKED` → state gagal (S-08a).
2. Anggaran: `SCR-10` (`API-12`) → buka bidang → menu pos "Ubah realisasi" → form (S-10a) → `API-14` → toast.
3. Proyek: `SCR-11` (`API-16`) → "Update progres" → drawer (S-11b) → `API-19` → toast (S-11d); "QR papan" → S-11c (`API-20`).
4. Laporan: `SCR-12` (`API-21`) → pilih laporan → detail (S-12a, `API-22`) → ubah status + balasan → `API-23`.

### 6.5 Pengawas memantau — ref US-08, US-13, US-18

1. `SCR-08` → `API-09` → `SCR-13` (`API-25`).
2. Pilih desa / proyek → buka `SCR-02` / `SCR-04` publik (baca-saja).

### 6.6 Warga melihat jejak dan tentang — ref US-16, US-20

1. Header "Jejak perubahan" → `SCR-07` → `API-07`; filter jenis, cari, "Muat lebih banyak".
2. Footer "Tentang Terang Desa" / "Kebijakan privasi" → `SCR-14`.

## 7. Screens

### SCR-01 — `BERANDA`

- **Status:** Active
- **Purpose:** Pintu masuk portal: angka kecamatan, cara kerja, proyek yang perlu diperhatikan, peringkat skor desa.
- **Ref:** US-01, US-14, US-18, FR-01, FR-20, FR-23
- **Roles:** `warga`, `admin_desa`, `pengawas`
- **Layout:** Hero foto + navbar transparan; Angka kecamatan (4 KPI card: belanja, rata-rata serapan, proyek dipantau, proyek beralarm); Cara kerja (Langkah alur + Papan proyek); Perlu diperhatikan (2 kartu alarm); Peringkat skor; Footer. Responsive: 360 kartu bertumpuk dan tombol penuh lebar; 768 satu kolom kartu lebar; 1024+ dua kolom kartu lebar.
- **Components:** Hero beranda, Navbar melayang, KPI card, Langkah alur, Papan proyek, Kartu proyek lebar / Kartu proyek, Kartu desa, Footer publik
- **Data:** `API-01`
- **States:** loading skeleton kartu; empty (tanpa alarm) bagian Perlu diperhatikan disembunyikan; error pesan + Coba lagi; scroll → Navbar melayang (S-01s)
- **Interactions:** "Lihat daftar desa" gulir ke peringkat; "Lacak tiket laporan" → SCR-06; kartu → SCR-02 / SCR-04
- **Errors:** `INTERNAL_ERROR`
- **Design ref:** `S-01-beranda`, `S-01-beranda/scroll`

### SCR-02 — `DESA`

- **Status:** Active
- **Purpose:** Ringkasan APBDes satu desa.
- **Ref:** US-02, US-14, US-18, FR-02, FR-20, FR-23
- **Roles:** semua
- **Layout:** Judul desa (banner foto + kartu angka: skor, belanja, pendapatan, serapan, alarm aktif) lalu Isi desa (uang terpakai, proyek alarm, proyek lain, ke mana uangnya, strip skor), Footer. 360: angka grid 2 kolom, bidang jadi bar horizontal.
- **Components:** Header publik, Judul desa, Isi desa, Skor ring, Progress ganda, Chip status, Sumber data, Footer publik
- **Data:** `API-02`
- **States:** loading skeleton; error; not found
- **Interactions:** "Semua proyek" → SCR-03; kartu proyek → SCR-04
- **Errors:** `NOT_FOUND`, `INTERNAL_ERROR`
- **Design ref:** `S-02-desa`

### SCR-03 — `PROYEK_DESA`

- **Status:** Active
- **Purpose:** Daftar proyek satu desa + peta.
- **Ref:** US-03, US-04, FR-03, FR-05
- **Roles:** semua
- **Layout:** Judul halaman, toolbar cari + Filter status, daftar kartu + peta sticky di samping (1024+; 1920 tiga kolom), toggle Daftar/Peta di 360/768.
- **Components:** Header publik, Judul halaman, Input, Filter status, Segmented, Kartu proyek, Pin peta, Legenda peta, Footer publik
- **Data:** `API-03`
- **States:** loading skeleton kartu (S-03b); empty "Tidak ada proyek yang cocok" + "Hapus filter"; peta gagal "Peta belum bisa dimuat. Daftar proyek tetap bisa dipakai."
- **Interactions:** pin → popup ringkas → "Lihat detail"; filter menyaring daftar dan pin
- **Errors:** `VALIDATION_ERROR`, `NOT_FOUND`
- **Design ref:** `S-03-proyek`, `S-03-proyek/memuat`

### SCR-04 — `DETAIL_PROYEK`

- **Status:** Active
- **Purpose:** Semua angka, bukti, dan laporan satu proyek; tujuan QR papan proyek.
- **Ref:** US-03, US-14, US-17, FR-04, FR-20, FR-22
- **Roles:** semua
- **Layout:** Judul proyek (banner + kartu angka + Lapor), Panel alarm, kolom utama (slider sebelum-sesudah, Jadwal proyek, Riwayat progres) + kolom samping sticky (Info proyek, Laporan proyek). 360: satu kolom, bar Lapor sticky di bawah.
- **Components:** Header publik, Judul proyek, Panel alarm, Slider sebelum-sesudah, Jadwal proyek, Timeline item, Laporan proyek, Sumber data, Footer publik
- **Data:** `API-04`
- **States:** loading; tanpa alarm → panel alarm disembunyikan; < 2 foto → slider disembunyikan; tanpa laporan → "Belum ada laporan untuk proyek ini."
- **Interactions:** "Lapor kejanggalan" → SCR-05 (proyek terisi); "Lacak tiket" → SCR-06 dengan nomor terisi
- **Errors:** `NOT_FOUND`
- **Design ref:** `S-04-detail-proyek`

### SCR-05 — `LAPOR`

- **Status:** Active
- **Purpose:** Form laporan warga.
- **Ref:** US-05, FR-06, FR-07
- **Roles:** semua
- **Layout:** Judul; form 3 bagian bernomor (1 Apa yang kamu lihat: Proyek terpilih, Kategori, Keterangan; 2 Bukti: Foto, Lokasi; 3 Identitas opsional: Nama, WhatsApp) + tombol "Kirim laporan" + "Bisa tanpa nama. Kamu langsung dapat nomor tiket untuk melacak laporan."; kolom "Setelah kamu kirim" sticky di 1024+, di bawah form di 768/360.
- **Components:** Header publik, Proyek terpilih, Select, Input, Upload foto, Pilih lokasi, Button, Setelah kirim, Langkah alur, Footer publik
- **Data:** `API-05`
- **States:** error (S-05a): banner + inline; loading tombol; terkirim (S-05b): nomor tiket, Stepper tiket di Diterima, "Simpan nomor ini", tombol "Lacak tiket"
- **Interactions:** "Ganti" proyek membuka pilihan proyek desa; "Ubah titik" memindah pin lokasi
- **Errors:** `VALIDATION_ERROR`, `FILE_TOO_LARGE`, `UNSUPPORTED_FILE`, `RATE_LIMITED`
- **Design ref:** `S-05-lapor`, `S-05-lapor/error`, `S-05-lapor/terkirim`

### SCR-06 — `LACAK_TIKET`

- **Status:** Active
- **Purpose:** Status dan balasan satu laporan.
- **Ref:** US-06, FR-08
- **Roles:** semua
- **Layout:** Judul + isian nomor tiket (petunjuk "Contoh: TD-2612-0417 · Coba tiket contoh", tautan ke TD-2611-0389, hanya sebelum mencari) + "Lacak"; hasil: kepala tiket, Proyek yang dilaporkan, Stepper tiket, catatan "Berikutnya", Balasan perangkat desa, Laporanmu (Isi laporan + foto).
- **Components:** Header publik, Input, Button, Chip status, Proyek terpilih, Stepper tiket, Avatar, Isi laporan, Footer publik
- **Data:** `API-06`
- **States:** belum dicari (hanya isian); loading; tidak ditemukan (S-06a) + "Lapor kejanggalan baru"; belum dibalas → bagian balasan "Belum ada balasan dari perangkat desa."
- **Interactions:** "Lihat proyek" → SCR-04
- **Errors:** `VALIDATION_ERROR`, `NOT_FOUND`
- **Design ref:** `S-06-lacak`, `S-06-lacak/tidak-ditemukan`, `S-06-lacak/kosong`

### SCR-07 — `JEJAK_PERUBAHAN`

- **Status:** Active
- **Purpose:** Audit log publik satu desa.
- **Ref:** US-16, FR-21
- **Roles:** semua
- **Layout:** Judul halaman + "Catatan tidak bisa diubah atau dihapus."; cari + tab jenis; daftar per bulan; "Menampilkan {n} dari {total} catatan · data sejak 1 Jan 2026"; "Muat lebih banyak".
- **Components:** Header publik, Judul halaman, Input, Segmented, Baris jejak, Button, Footer publik
- **Data:** `API-07`
- **States:** loading skeleton baris; empty "Belum ada perubahan tercatat."
- **Interactions:** nama objek → SCR-04 (proyek) / SCR-06 (tiket) / SCR-02 (bidang)
- **Errors:** `NOT_FOUND`
- **Design ref:** `S-07-jejak`

### SCR-08 — `MASUK`

- **Status:** Active
- **Purpose:** Masuk admin desa / pengawas.
- **Ref:** US-07, US-08, FR-09, FR-10
- **Roles:** `admin_desa`, `pengawas`
- **Layout:** Panel foto (1024+) dengan judul + deskripsi; kartu form: logo, Email, Kata sandi (ikon mata), "Masuk".
- **Components:** Logo, Input (Password), Button
- **Data:** `API-09`
- **States:** loading tombol; gagal (S-08a) satu banner tanpa error per isian; terkunci banner dengan jam
- **Interactions:** sukses → SCR-09 / SCR-13 sesuai peran
- **Errors:** `INVALID_CREDENTIALS`, `ACCOUNT_LOCKED`, `VALIDATION_ERROR`
- **Design ref:** `S-08-masuk`, `S-08-masuk/error`

### SCR-09 — `DASBOR_ADMIN`

- **Status:** Active
- **Purpose:** Hal yang perlu ditindak hari ini di desa admin.
- **Ref:** US-09, FR-12
- **Roles:** `admin_desa`
- **Layout:** Shell internal (sidebar / bottom bar 360, top bar dengan aksi "Update progres" + "Tambah data"); Alarm banner ringkas; KPI card; Grafik serapan bulanan; Target terdekat; laporan baru; tabel proyek ringkas.
- **Components:** Sidebar internal, Top bar internal, Bottom bar internal, Alarm banner, KPI card, Grafik serapan bulanan, Jadwal proyek, Kartu daftar, Tabel, Icon button, Judul halaman
- **Data:** `API-11`
- **States:** loading KPI Loading; tanpa alarm → banner disembunyikan; tanpa laporan baru → "Belum ada laporan baru."
- **Interactions:** banner → SCR-11 terfilter alarm; laporan → SCR-12 detail
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`
- **Design ref:** `S-09-admin`

### SCR-10 — `KELOLA_ANGGARAN`

- **Status:** Active
- **Purpose:** Tabel bidang → pos dan realisasinya.
- **Ref:** US-10, FR-13
- **Roles:** `admin_desa`
- **Layout:** Top bar "Tambah pos"; tabel bertingkat (baris bidang dengan chevron, pos menjorok dengan menu "…": Ubah realisasi, Hapus pos); 360 daftar kartu.
- **Components:** Sidebar internal, Top bar internal, Bottom bar internal, Tabel, Segmented, Button, Overlay
- **Data:** `API-12`, `API-13`, `API-14`, `API-15`
- **States:** form pos (S-10a, modal/drawer); konfirmasi hapus (S-10b): "Hapus pos {nama}? Perubahan ini tercatat di jejak perubahan."; toast "Realisasi tersimpan"
- **Interactions:** simpan menulis jejak
- **Errors:** `VALIDATION_ERROR`, `POS_IN_USE`, `FORBIDDEN`
- **Design ref:** `S-10-anggaran`, `S-10-anggaran/form`, `S-10-anggaran/hapus`

### SCR-11 — `KELOLA_PROYEK`

- **Status:** Active
- **Purpose:** Daftar proyek desa, tambah/ubah, update progres, QR.
- **Ref:** US-11, US-15, FR-14, FR-15, FR-16
- **Roles:** `admin_desa`
- **Layout:** Tabel proyek (status, dana, fisik, Update terakhir; > 30 hari ditulis "26 Okt · 43 hari"); aksi per baris: Update progres, QR papan, Ubah.
- **Components:** Sidebar internal, Top bar internal, Bottom bar internal, Tabel, Chip status, Input, Segmented, Button, Overlay, Kartu QR, Toast
- **Data:** `API-16`, `API-17`, `API-18`, `API-19`, `API-20`
- **States:** form proyek drawer (S-11a); update progres drawer (S-11b) dengan Dana terpakai baca-saja "Diubah di Anggaran lewat Ubah realisasi."; QR (S-11c) Unduh PNG / Cetak; toast "Progres tersimpan" (S-11d)
- **Interactions:** —
- **Errors:** `VALIDATION_ERROR`, `FILE_TOO_LARGE`, `UNSUPPORTED_FILE`, `FORBIDDEN`
- **Design ref:** `S-11-proyek`, `S-11-proyek/form`, `S-11-proyek/progres`, `S-11-proyek/qr`, `S-11-proyek/sukses`

### SCR-12 — `KELOLA_LAPORAN`

- **Status:** Active
- **Purpose:** Proses laporan warga.
- **Ref:** US-12, US-19, FR-17, FR-18, FR-24
- **Roles:** `admin_desa`
- **Layout:** Tab status (angka per tab di desktop), filter Kategori, tabel laporan; detail sheet: Proyek, Kategori, Lokasi, Pelapor, keterangan, foto, Kartu ringkasan AI, pilihan status + balasan.
- **Components:** Sidebar internal, Top bar internal, Bottom bar internal, Tabel, Chip status, Segmented, Input, Select, Overlay, Kartu ringkasan AI, Feedback
- **Data:** `API-21`, `API-22`, `API-23`, `API-24`
- **States:** kosong (S-12b): "Belum ada laporan di tab ini." + "Lihat QR papan proyek"; ringkasan AI belum tersedia (F-18 ditunda) → kartu disembunyikan
- **Interactions:** simpan status → toast "Status laporan diperbarui"
- **Errors:** `VALIDATION_ERROR`, `INVALID_TRANSITION`, `AI_UNAVAILABLE`
- **Design ref:** `S-12-laporan`, `S-12-laporan/detail`, `S-12-laporan/kosong`

### SCR-13 — `DASBOR_PENGAWAS`

- **Status:** Active
- **Purpose:** Pantau semua desa di wilayah, baca-saja.
- **Ref:** US-08, US-13, US-18, FR-19, FR-23
- **Roles:** `pengawas`
- **Layout:** Shell internal pengawas (Sidebar Rail Pengawas, Bottom bar Aktif=Wilayah); kartu angka wilayah; Perbandingan desa; Peta skor desa; Alarm banner; daftar alarm dan laporan per desa (avatar inisial MJ, SM, SL).
- **Components:** Sidebar internal, Top bar internal, Bottom bar internal, Alarm banner, Kartu daftar, Perbandingan desa, Peta kecamatan
- **Data:** `API-25`
- **States:** loading; tanpa alarm → "Tidak ada alarm aktif di wilayah ini."
- **Interactions:** desa / proyek → SCR-02 / SCR-04 (publik); tidak ada tombol ubah
- **Errors:** `UNAUTHORIZED`, `FORBIDDEN`
- **Design ref:** `S-13-pengawas`

### SCR-14 — `TENTANG`

- **Status:** Active
- **Purpose:** Tentang aplikasi, pengelola & kontak, kebijakan privasi, kredit & sumber data.
- **Ref:** US-20, FR-25
- **Roles:** semua
- **Layout:** Judul halaman; daftar isi sticky di kiri (1024+) + kartu bagian di kanan; 768/360 kartu bertumpuk.
- **Components:** Header publik, Judul halaman, Footer publik
- **Data:** statis
- **States:** —
- **Interactions:** daftar isi menggulir ke bagian; tautan footer "Kebijakan privasi" membuka bagian tersebut
- **Errors:** —
- **Design ref:** `S-14-tentang`

---

## 8. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-UIUX-1 | Teks persis halaman Tentang (kebijakan privasi, kredit tiap foto) diambil dari frame S-14 atau ditulis ulang saat kode? | No | Closed | Ditulis saat kode dari SRS/TDD; kredit foto cukup menyebut sumber Unsplash (SRS 1.4, keputusan user) |
