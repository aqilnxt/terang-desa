---
name: Terang Desa — V1 Hangat
description: Portal transparansi Dana Desa — hangat, bersih, flat; aksen oranye di atas abu terang.
colors:
  primary: "#2B2E33"
  on-primary: "#FFFFFF"
  primary-hover: "#1A1C1F"
  primary-active: "#111214"
  primary-disabled: "#D3D6DC"
  primary-subtle: "#F1F2F4"
  secondary: "#F97D37"
  on-secondary: "#1A1C1F"
  secondary-hover: "#FF9E5E"
  secondary-subtle: "#FFF5EE"
  secondary-text: "#1A1C1F"
  chart-track: "#FFE6D4"
  accent-strong: "#FFF5EE"
  on-accent-strong: "#1A1C1F"
  background: "#F1F2F4"
  surface: "#FFFFFF"
  surface-raised: "#FFFFFF"
  surface-muted: "#F6F7F9"
  text-primary: "#1A1C1F"
  text-secondary: "#5E636D"
  text-disabled: "#9EA3AC"
  border: "#E6E8EC"
  border-strong: "#8E939C"
  focus-ring: "#1A1C1F"
  success: "#34D27B"
  on-success: "#1A1C1F"
  success-subtle: "#E9F7EF"
  success-text: "#1A1C1F"
  warning: "#8A5A00"
  on-warning: "#FFFFFF"
  warning-subtle: "#FFF4D6"
  error: "#FF5C5C"
  on-error: "#1A1C1F"
  error-hover: "#FF7A70"
  error-active: "#FF4747"
  error-subtle: "#FDECEA"
  error-text: "#1A1C1F"
  info: "#1F5FC7"
  info-subtle: "#EAF1FD"
  shadow-soft: "rgba(26, 28, 31, 0.08)"
  shadow-strong: "rgba(26, 28, 31, 0.12)"
typography:
  page-title:
    fontFamily: "Inter"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.02em
    fontSizeTablet: 44px
    lineHeightTablet: 52px
    fontSizeMobile: 32px
    lineHeightMobile: 40px
  hero:
    fontFamily: "Inter"
    fontSize: 68px
    fontWeight: 700
    lineHeight: 80px
    letterSpacing: -0.03em
    fontSizeTablet: 52px
    lineHeightTablet: 60px
    fontSizeMobile: 38px
    lineHeightMobile: 44px
  display:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.02em
    fontSizeMobile: 28px
    lineHeightMobile: 36px
  h1:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
    fontSizeMobile: 20px
    lineHeightMobile: 28px
  h2:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
  h3:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  kpi:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.02em
    fontSizeMobile: 24px
    lineHeightMobile: 32px
    fontFeature: "tnum"
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  "2": 2px
  "6": 6px
  "10": 10px
  "14": 14px
  "20": 20px
section:
  sm: 40px
  md: 56px
  lg: 72px
  xl: 120px
grid:
  mobile:
    columns: 4
    gutter: 16px
    margin: 16px
  tablet:
    columns: 8
    gutter: 16px
    margin: 24px
  desktop:
    columns: 12
    gutter: 24px
    margin: 32px
layout:
  sidebar-width: 248px
  content-max: 1280px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    typography: "{typography.body-md}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
  button-primary-disabled:
    backgroundColor: "{colors.primary-disabled}"
    textColor: "{colors.text-disabled}"
  button-accent:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-accent-hover:
    backgroundColor: "{colors.secondary-hover}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  nav-item-active:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.on-accent-strong}"
    rounded: "{rounded.md}"
  nav-item-hover:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.on-accent-strong}"
  nav-item-accent-bar:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.border-strong}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  input-focus:
    borderColor: "{colors.focus-ring}"
  chip:
    rounded: "{rounded.full}"
    padding: "4px 10px"
    typography: "{typography.label-sm}"
  progress-track:
    backgroundColor: "{colors.chart-track}"
    rounded: "{rounded.full}"
  progress-fill:
    backgroundColor: "{colors.secondary}"
  alarm-banner:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error-text}"
    rounded: "{rounded.lg}"
  dropdown:
    backgroundColor: "{colors.surface-raised}"
    shadowColor: "{colors.shadow-soft}"
    shadow: "0 8px 24px"
  modal:
    backgroundColor: "{colors.surface-raised}"
    shadowColor: "{colors.shadow-strong}"
    shadow: "0 16px 48px"
    rounded: "{rounded.xl}"
---

## Overview

Terang Desa membuka anggaran desa ke warga, jadi tampilannya harus terasa ramah dan mudah dibaca, tapi tetap rapi seperti alat kerja yang bisa dipercaya. V1 Hangat mengambil arah dari R-01 dengan oranye brand #F97D37 (pilihan user): latar abu sangat terang, kartu putih radius besar yang flat, aksen oranye hangat untuk hal yang perlu dilihat (navigasi aktif, progres, angka penting), dan tombol utama gelap. Pengguna utamanya warga yang membuka dari HP (sering setelah scan QR di papan proyek), lalu juri dan perangkat desa di laptop.

## Colors

Tier 1 primitive (nilai dibaca dari variables kanvas, koleksi V1):

- orange-50 `#FFF5EE`
- orange-100 `#FFE6D4`
- orange-200 `#FFCDAA`
- orange-300 `#FFB27F`
- orange-400 `#FF9E5E`
- orange-500 `#F97D37`
- neutral-0 `#FFFFFF`
- neutral-50 `#F6F7F9`
- neutral-100 `#F1F2F4`
- neutral-200 `#E6E8EC`
- neutral-300 `#D3D6DC`
- neutral-400 `#9EA3AC`
- neutral-500 `#8E939C`
- neutral-600 `#5E636D`
- neutral-800 `#2B2E33`
- neutral-900 `#1A1C1F`
- neutral-950 `#111214`
- green-50 `#E9F7EF`
- green-400 `#34D27B`
- red-50 `#FDECEA`
- red-300 `#FF7A70`
- red-400 `#FF5C5C`
- red-500 `#FF4747`
- amber-50 `#FFF4D6`
- amber-700 `#8A5A00`
- blue-50 `#EAF1FD`
- blue-700 `#1F5FC7`

Mapping ke semantic: neutral-800 → primary · neutral-900 → primary-hover, text-primary, on-secondary, secondary-text, focus-ring, on-success, success-text, on-error, error-text, on-accent-strong · neutral-950 → primary-active · neutral-300 → primary-disabled · neutral-100 → background, primary-subtle · neutral-0 → surface, surface-raised, on-primary, on-warning · neutral-50 → surface-muted · neutral-600 → text-secondary · neutral-400 → text-disabled · neutral-200 → border · neutral-500 → border-strong · orange-500 → secondary · orange-400 → secondary-hover · orange-50 → secondary-subtle, accent-strong · orange-100 → chart-track · green-400 → success · green-50 → success-subtle · amber-700 → warning · amber-50 → warning-subtle · red-400 → error · red-300 → error-hover · red-500 → error-active · red-50 → error-subtle · blue-700 → info · blue-50 → info-subtle.

Kontras pasangan (WCAG):
- on-primary di atas primary = 13.62:1 ✅ AA · di atas primary-hover = 17.08:1 ✅
- on-secondary di atas secondary = 6.52:1 ✅ · di atas secondary-hover = 8.38:1 ✅
- on-accent-strong (charcoal) di atas accent-strong (orange-50) = 15.89:1 ✅ AA
- secondary-text di atas secondary-subtle = 15.89:1 ✅ · di atas surface = 17.08:1 ✅
- text-primary di atas background = 15.24:1 ✅ · text-secondary di atas surface = 6.03:1 ✅ · di atas background = 5.38:1 ✅ · di atas surface-muted = 5.63:1 ✅
- on-success / success = 8.66:1 ✅ · success-text / success-subtle = 15.46:1 ✅ · success (ikon/garis) di atas surface = 1.97:1 (dekoratif, selalu didampingi label)
- on-warning / warning = 5.93:1 ✅ · warning / warning-subtle = 5.41:1 ✅
- on-error / error = 5.64:1 ✅ · di atas error-hover = 6.72:1 ✅ · di atas error-active = 5.09:1 ✅ · error-text / error-subtle = 14.93:1 ✅ · error (border input) di atas surface = 3.03:1 ✅
- info / info-subtle = 5.26:1 ✅
- border-strong di atas surface = 3.09:1 ✅ (batas komponen ≥3:1) · focus-ring di atas background = 15.24:1 ✅

Peran:
- **primary** (gelap) hanya untuk satu aksi utama per layar (Kirim laporan, Simpan, Masuk).
- **secondary** (oranye terang) untuk penanda: isi progress bar, titik grafik, tombol Accent. Teks di atasnya selalu on-secondary (gelap), tidak pernah putih.
- **accent-strong** (= orange-50 #FFF5EE) khusus pill item navigasi aktif dan hover (sidebar, header publik, menu mobile, bottom bar). Teks dan ikon di atasnya on-accent-strong (charcoal). Garis aksen kiri memakai secondary (orange-500). Tombol Lapor jadi satu-satunya pill oranye solid di header.
- **secondary-text** (charcoal) untuk tautan dan angka badge; oranye muncul lewat ikon, garis, atau latar, bukan lewat teks kecil.
- **success** (hijau terang) dan **error** (merah terang): sama seperti oranye, teks di atasnya selalu gelap; warna muncul lewat isian, ikon, titik, garis, dan border, sedangkan teks status/validasi memakai success-text / error-text (charcoal).
- **error** untuk alarm kejanggalan dan validasi; **warning** untuk "perlu perhatian" (update terlambat); **success** untuk selesai/terverifikasi; **info** untuk status Ditinjau.

## Typography

Satu keluarga: Inter (SIL OFL), tersedia Regular, Medium, SemiBold, Bold. Skala ringkas ala dasbor: judul halaman (h1) 22px SemiBold, judul section (h2) 18px, judul kartu dan top bar (h3) 16px, angka KPI 28px Bold. Display, H1, dan KPI memakai letter-spacing negatif tipis. Angka anggaran (kpi, tabel) memakai angka tabular (`tnum`) supaya kolom rupiah sejajar. Halaman publik memakai body-lg (16px) sebagai teks utama; dasbor dan tabel internal memakai body-md (14px); label navigasi body-md Medium; caption dan chip label-sm Medium. Ukuran mode Mobile (360) lebih kecil hanya untuk display, h1, dan kpi; mode Tablet sama dengan Desktop.

## Spacing & Layout

Isi halaman publik minimal setinggi layar, supaya di layar pertama tidak tampil navbar dan footer bersamaan; footer baru terlihat setelah di-scroll (contoh S-06b). Grid dasar 4px, skala utama 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 (xs–4xl), ditambah langkah halus 2 · 6 · 10 · 14 · 20 (token space/2, space/6, space/10, space/14, space/20 = Tailwind 0.5 · 1.5 · 2.5 · 3.5 · 5) untuk padding dalam komponen kecil (chip, tombol, input, item menu). Jarak antar section halaman memakai token layout section/sm 40 · section/md 56 · section/lg 72 · section/xl 120 (padding atas/bawah blok di halaman publik dan internal). Semua padding dan gap di komponen dan screen terikat ke token space/* atau section/*; margin 320/400/560/640 di 1440/1920 adalah hasil konten maksimal 1280 di tengah, bukan token. nilai di luar skala (1, 3, 7, 18, 22, 80, dan gap −10 tumpukan avatar) sengaja dibiarkan karena bagian dari bentuk komponen. Padding kartu 24px (16px di 360), jarak antar kartu 16–24px, jarak antar section 48px.
- 360 (Mobile): 4 kolom, gutter 16, margin 16. Publik: header ringkas + menu drawer. Internal: bottom bar.
- 768 (Tablet): 8 kolom, gutter 16, margin 24. Publik saja.
- 1024 (Desktop): 12 kolom, gutter 24, margin 32. Internal: sidebar jadi icon rail 72px.
- 1440 (Desktop): 12 kolom, gutter 24, margin 32. Internal: sidebar 248px.
- 1920 (Desktop): konten maksimal 1280px di tengah. Publik saja.

## Shapes

Lembut dan bulat: kartu dan modal 20px, panel dalam kartu 16px, tombol dan input 12px, elemen kecil 8px. Chip status, tab segmented, progress bar, dan badge selalu pill (full).

## Elevation & Depth

Flat. Kartu dipisah dari latar oleh warna surface vs background, tanpa bayangan dan tanpa border. Bayangan hanya untuk elemen yang melayang: shadow-sm `0 8px 24px` shadow-soft (dropdown, popover, toast) dan shadow-lg `0 16px 48px` shadow-strong (modal, drawer, sheet).

Satu pengecualian gradien: **scrim foto** di Hero Footer publik (dan foto hero lain bila ada) memakai lapisan linear charcoal `#1A1C1F` dari 35% (atas) ke 85% (bawah) di atas foto, supaya teks putih terbaca dan bagian atas foto tetap hidup. Ini bukan gradien warna; selain scrim foto, semua permukaan tetap flat.

## Components

- **Button**: primary (gelap), accent (oranye, teks gelap), outline (putih + border). State: default, hover, pressed, focus (ring 2px focus-ring, offset 2px), disabled, loading (spinner + label tetap). Tinggi minimum 44px.
- **Nav item**: ikon + label (+ badge bergaris secondary, angka secondary-text). State: default (teks text-secondary), hover (pill accent-strong, teks charcoal), active (pill accent-strong, teks charcoal tebal, garis aksen kiri 4px secondary), focus (ring focus-ring).
- **Card / KPI card**: surface, radius xl, judul h3 + angka kpi + keterangan body-md text-secondary.
- **Progress bar ganda**: track chart-track, isi secondary untuk "dana terpakai"; progres fisik ditampilkan sebagai bar kedua (primary) dengan label persen teks — warna tidak pernah jadi satu-satunya penanda.
- **Chip status**: pill label-sm; Diterima (primary-subtle), Ditinjau (info-subtle/info), Ditanggapi (secondary-subtle/secondary-text), Selesai (success-subtle/success), Alarm (error-subtle/error-text).
- **Alarm banner**: error-subtle, ikon triangle-alert warna error, teks error-text, judul + alasan dalam kalimat.
- **Input / select / textarea / upload foto**: border-strong, focus = focus-ring, error = border error + ikon error + teks error-text di bawah field.
- **Kartu proyek lebar** (komponen; S-01 768 ke atas): isi sama dengan Kartu proyek state Alarm, tetapi foto di kiri (lebar 200, 160 di 1024, tinggi mengikuti isi) dan isi di kanan. Lebar bar Progress ganda = persen × lebar track.
- **Halaman beranda (S-01)**: di bawah hero urutannya Angka kecamatan → Cara kerja → Perlu diperhatikan → Peringkat skor transparansi → Footer. Judul Cara kerja memakai pola judul + subjudul yang sama dengan Peringkat. Perlu diperhatikan: judul + subjudul, tombol Ghost "Lihat semua desa" di kanan (di 360 di bawah kartu), lalu dua proyek beralarm: Kartu proyek lebar dua kolom di 1024 ke atas, satu kolom di 768, Kartu proyek biasa (Alarm) bertumpuk di 360. Papan proyek sengaja menulis anggaran angka penuh (Rp185.000.000) karena meniru papan informasi kegiatan sungguhan; ini satu-satunya pengecualian format uang pendek di layar publik. Angka kecamatan: judul + subjudul lalu satu panel surface radius xl berisi empat sel isi KPI card varian None tanpa latar, sudut, pil tren, dan tombol panah (belanja, rata-rata serapan, proyek dipantau, proyek beralarm), dipisah garis border 1 px; empat kolom di 1024 ke atas, 2×2 di 768, bertumpuk di 360. Latar bagian berselang: Angka kecamatan background, Cara kerja surface selebar layar, Perlu diperhatikan dan Peringkat background.
- **Halaman dasbor admin (S-09)**: satu aksi menonjol saja, tombol Accent "Update progres" di top bar; "Tambah data" memakai Outline; tanpa ikon + di top bar dan tanpa filter di dasbor. Alarm banner merangkum semua proyek beralarm (jumlah + nama proyek), bukan hanya satu. Kartu Jadwal proyek berjudul "Target terdekat" dan menampilkan proyek berjalan yang targetnya paling dekat dari hari ini; posisi garis Hari ini dihitung di kode dari tanggal mulai, target, dan hari ini. Uang di dasbor format pendek.
- **Halaman anggaran (S-10)**: tabel bertingkat bidang → pos. Baris bidang (Tabel Jenis=Anggaran, Row Default/Hover) punya chevron kanan dan tanpa menu; bidang yang dibuka memakai Row Terbuka (chevron bawah, latar surface-muted); pos di bawahnya memakai Row Pos (menjorok 48 = space/3xl, baris kedua jenis + lokasi, menu "…" untuk ubah realisasi / hapus pos). Anggaran dan Realisasi di tabel sama-sama angka penuh; daftar kartu 360 memakai format pendek dan bidang terbuka menampilkan daftar pos di blok surface-muted. Aksi layar: Tambah pos (Accent, top bar) dan menu per pos; tanpa filter bidang.
- **Halaman proyek admin (S-11)**: tabel proyek punya kolom Update terakhir (tanggal pendek; lebih dari 30 hari ditulis "26 Okt · 43 hari" warna error-text); di 1024 kolom Anggaran disembunyikan agar nama proyek tidak terlipat; di 360 tiap kartu punya baris "Update terakhir …" dan uang format pendek. Tanpa filter lokasi. Form Tambah proyek: Anggaran satu baris penuh, lalu Tanggal mulai | Target selesai. Form Update progres hanya mengubah progres fisik, foto, dan catatan; Dana terpakai tampil baca-saja (blok surface-muted, "Diubah di Anggaran lewat Ubah realisasi.") karena pemiliknya S-10. Kotak foto di 360 berukuran 88.
- **Halaman laporan admin (S-12)**: filter hanya Kategori + tab status (angka per tab di desktop; di 360 empat tab tanpa angka, padding 10). Detail laporan: Proyek, Kategori, Lokasi, Pelapor, keterangan pelapor (sama persis dengan yang dilihat warga di S-06), foto, Kartu ringkasan AI yang hanya merangkum tiket itu + data proyeknya dan menyebut sumbernya. State kosong: angka tab 0, ajakan "Lihat QR papan proyek".
- **Halaman tentang (S-14)**: Judul halaman tanpa aksi; di 1024 ke atas daftar isi (240, sticky, item aktif secondary-subtle) di kiri dan kartu bagian di kanan; di 768 / 360 kartu bertumpuk. Kartu surface berborder radius xl (padding 32, 16 di 360): Apa itu Terang Desa, Pengelola dan kontak (label 160 text-secondary + nilai tebal; di 360 bertumpuk), Kebijakan privasi (poin bertitik secondary 6 px + tanggal diperbarui), Kredit dan sumber data. Header tanpa menu aktif. Footer publik kolom Tentang: Tentang Terang Desa, Panduan pakai, Kebijakan privasi.
- **Sidebar internal**: badge angka hanya untuk hal yang perlu ditindak (Laporan = jumlah belum ditanggapi / laporan terbuka, Alarm = alarm aktif); Proyek dan Desa tanpa badge. Navigasi selalu sesuai peran: pengawas memakai Rail Pengawas di 1024 (Dasbor, Desa, Laporan, Alarm, Jejak) dan Bottom bar Aktif=Wilayah di 360 (Dasbor, Desa, Laporan, Alarm).
- **Halaman dasbor pengawas (S-13)**: avatar desa memakai inisial nama desa (MJ, SM, SL). Kartu peta berjudul "Peta skor desa" (h3) tanpa angka total, karena total belanja sudah ada di kartu angka.
- **Input Type=Password**: field dengan ikon eye 20 text-secondary di kanan (tombol tampil/sembunyi kata sandi, di kode wajib aria-label dan berganti eye-off saat terlihat).
- **Halaman masuk (S-08)**: di 1024 ke atas halaman surface penuh (padding 24, bukan kartu mengambang) berisi panel foto radius lg di kiri dan form tanpa kartu sendiri (lebar 400) di kanan, dua kolom sama lebar; di bawah 1024 hanya kartu form. Logo hanya di bagian form; panel foto 1024+ hanya berisi judul + deskripsi di bagian bawah (di atas scrim). Gagal masuk ditampilkan sebagai satu banner "Email atau kata sandi salah" di atas field, tanpa error per kolom, supaya tidak membocorkan kolom mana yang salah.
- **Tabel**: header body-md SemiBold text-secondary, baris 56px, pemisah border.
- **Dropdown, toast**: shadow-sm. Dropdown dari navbar di atas foto (menu Lainnya di Hero beranda dan Navbar melayang) memakai kaca gelap yang sama dengan Navbar melayang: primary-hover 88% + blur, garis on-primary 10%, teks on-primary 85%, hover on-primary 10%. **Modal, drawer, sheet**: shadow-lg.

- **Judul proyek** (komponen, Size 1920 / 1440 / 1024 / 768 / 360; dipakai di S-04 menggantikan blok judul lama): banner foto progres proyek dengan scrim, breadcrumb, chip Alarm + Terlambat, judul token page-title, lokasi + pelaksana; kartu angka menumpang: Anggaran, Dana terpakai (bar secondary di chart-track), Progres fisik (bar primary di border), Target selesai + keterlambatan, dan tombol Accent "Lapor kejanggalan" di ujung kartu. Di 768 dan 360 angka di grid 4 / 2 kolom dan tombol Lapor penuh lebar di bawahnya; di 360 breadcrumb dipendekkan (Proyek › nama) dan scrim rata. Pola banner foto + kartu menumpang dipakai juga oleh Judul desa; Hero beranda memakai kartu foto penuh.
- **Judul desa** (komponen, Size 1920 / 1440 / 1024 / 768 / 360; dipakai di S-02 menggantikan Profil desa): banner foto bersudut 28 (24 / 20) dengan scrim kiri→kanan, breadcrumb + judul token page-title + meta putih, lalu kartu angka putih (shadow-lg) yang menumpang 64 px (56 / 48 / 40) di tepi bawah banner: skor ring + tingkat + peringkat, Belanja, Pendapatan, Serapan, Alarm aktif, dipisah garis border. Di 768 dan 360 skor di baris atas, angka di grid 4 / 2 kolom di bawahnya. Baris sumber data di bawah kartu.
- **Isi desa** (komponen, Size 1920 / 1440 / 1024 / 768 / 360; dipakai di S-02 di bawah Judul desa, menggantikan baris alarm + KPI + dua kolom): kotak gelap (primary) "Uang desa yang sudah dipakai" dengan angka besar tnum berukuran skala hero (68 / 52 di 768 / 38 di 360), bar secondary di primary-hover dan tiga fakta (Terserap, Sisa anggaran, Rata-rata progres fisik); judul bagian proyek + link; dua kartu proyek beralarm berfoto (chip Alarm di atas foto, Progress ganda varian Alarm); tiga kartu proyek ringkas (foto 88, chip status, dana/fisik); kartu "Ke mana uangnya" berisi grafik batang tegak per bidang (track chart-track, isi secondary, radius md); strip skor (Skor ring + tiga komponen dengan bar). Tidak mengulang angka Belanja/Pendapatan yang sudah ada di kartu Judul desa. Di 768 kartu proyek bertumpuk satu kolom; di 360 grafik bidang berubah jadi baris bar horizontal dan fakta jadi daftar label–nilai.
- **Halaman jejak perubahan (S-07)**: daftar diurutkan dari yang terbaru dan dikelompokkan judul bulan (label 12 SemiBold huruf kapital, text-secondary). Baris jejak: kalimat pelaku + aksi, nama objek sebagai link bergaris bawah (proyek, bidang, atau nomor tiket), chip Alarm bila proyeknya beralarm, nilai lama dicoret → nilai baru, lalu pil selisih secondary-subtle (+Rp37,25 jt / +15 poin). Uang format pendek dengan desimal lengkap. Di 360 avatar sebaris dengan isi, kalimat, objek, dan chip bertumpuk, waktu di bawah; tab filter selebar layar.
- **Isi laporan** (komponen; S-06): kutipan keterangan pelapor dengan garis kiri 3 px secondary, lalu rincian ikon + teks text-secondary (kategori, lokasi, pelapor) yang membungkus ke baris baru di layar sempit.
- **Halaman lacak tiket (S-06)**: urutan hasil: kepala tiket (nomor + kategori + tanggal + chip), Proyek terpilih (label "Proyek yang dilaporkan", link Lihat proyek), Stepper tiket, catatan "Berikutnya" di blok surface-muted, Balasan perangkat desa, lalu bagian Laporanmu (Isi laporan + foto). Petunjuk input memakai contoh nomor (Contoh: TD-2612-0417), bukan pola format.
- **Proyek terpilih** (komponen; S-05): label "Proyek terkait" + kartu surface-muted radius lg (foto 56, chip status, nama, lokasi, link Ganti) menggantikan select proyek saat warga datang dari S-04 / QR.
- **Setelah kirim** (komponen; S-05): kartu surface berborder, judul "Setelah kamu kirim", empat Langkah alur (nomor tiket, ditinjau, dibalas, lacak) dan blok privasi surface-muted dengan ikon shield-check.
- **Halaman lapor (S-05)**: form dibagi tiga bagian bernomor (badge 28 secondary-subtle): 1 Apa yang kamu lihat, 2 Bukti, 3 Identitas (opsional), dipisah garis border; di bawah tombol Kirim ada kalimat penenang label-sm. Di 1024 ke atas form + kolom Setelah kirim (360, sticky) berdampingan, lebar total 1040; di 768 / 360 kolom itu turun ke bawah form.
- **Laporan proyek** (komponen; dipakai di kolom samping S-04, di bawah Info proyek): kartu surface radius xl berborder: judul "Laporan warga" + jumlah, tiket di blok surface-muted (nomor tnum, Chip status, kategori, tanggal balasan, link Lacak tiket), garis, lalu ajakan "Lihat yang janggal di lokasi?" dan tombol Accent Lapor kejanggalan selebar kartu.
- **Halaman detail proyek (S-04)**: kolom samping hanya Info proyek (tanpa kartu Anggaran dan tanpa Target selesai, karena sudah ada di kartu angka Judul proyek) + Laporan proyek, diberi nama sticky. Slider sebelum-sesudah selebar kartu dengan rasio 16:9 (anak slider memakai constraint scale / kanan sehingga bisa ditarik); di 360 label tag cukup "Sebelum" / "Sesudah". Kartu angka Judul proyek selebar konten halaman (1920: 1280, 1024: 960, 768: 720). Uang di S-04 ditulis format pendek (jt / M).
- **Filter status** (komponen; dipakai di S-03 dan S-03b): deret pil radius full: Semua (aktif, fill primary, teks on-primary) lalu Alarm, Berjalan, Selesai (fill surface, border) dengan titik warna pin dan angka tnum. Di 1024 ke atas duduk di kanan kolom cari; di 768 dan 360 jadi baris sendiri di bawah toolbar dan bisa digeser horizontal.
- **Legenda peta** (komponen): pil surface radius md, shadow-soft, di pojok kiri atas peta: titik Alarm, Berjalan, Selesai. Pin peta Berjalan dan Selesai sekarang titik 18 px tanpa ikon; hanya Alarm yang tetap pin 36 px berikon. Popup pin tidak boleh menutupi pin lain.
- **Halaman daftar proyek (S-03)**: kartu proyek Alarm tanpa border merah (tanda alarm cukup chip + catatan selisih). Di 1920 lebar konten 1600 (padding 160) dengan daftar 3 kolom; peta di samping daftar diberi nama sticky: di kode menempel saat scroll setinggi layar, di kanvas 1440/1920 ditarik setinggi daftar.
- **Hero beranda** (komponen, Size 1920 / 1440 / 1024 / 768 / 360; dipakai di S-01 menggantikan Header publik + Hero lama): foto penuh dari tepi ke tepi tanpa sudut (tinggi 656 di 1440 & 1920 · 616 di 1024 · 572 di 768 · 608 di 360), scrim foto, navbar transparan di dalam foto berjarak 24 dari tepi kiri-kanan (16 di 360) dan 32 dari atas (24 di 768, 20 di 360) (item aktif = pill secondary 16% dengan teks & ikon secondary di atas latar gelap, kontras ±6,9:1), teks rata kiri di bawah foto dalam lebar konten (1280, jarak bawah 64 di 1024 ke atas, 48 di bawahnya), tanpa eyebrow: headline dua nada token hero (baris kedua opasitas 85%), subjudul yang menyebut APBDes dan wilayah, tombol Accent + tombol kaca (putih 12%, garis putih 50%) tanpa ikon. Di bawah kartu: baris sumber data (shield-check) dan deretan berjalan nama desa/kecamatan (berhenti saat di-hover) — tidak ada rating atau logo mitra. Di 360 tombol ditumpuk penuh lebar. Begitu halaman di-scroll (±16 px), navbar hero memudar dan muncul **Navbar melayang** (komponen, Size Desktop 1392 untuk 1440 & 1920 · 1024 976 · Tablet 736 · Mobile 344): kapsul charcoal (primary-hover 88%) + background blur 24, garis putih 10%, shadow-lg, fixed di tengah top 16 (8 di 360), muncul dengan fade + turun 8 px 200 ms dan hilang saat kembali ke atas; di 1024 Masuk hanya avatar dengan aria-label.
- **Logo "Matahari desa"** (komponen `Logo`, Size 24 / 36; halaman 03 Logo): matahari + sinar = secondary, atap = primary (on-primary di atas latar gelap primary-hover), pintu = secondary. File untuk kode: `docs/design/logo-drafts/A-matahari-desa-ikon.svg` (favicon, app icon) dan `A-matahari-desa-lockup.svg` (header); geometri sama dengan kanvas, warna = token. Lockup "Terang Desa / Transparansi dana desa" adalah artwork logo: Inter Bold 22 tracking −0.4 dan Inter Medium 12 (text-primary / text-secondary) — pengecualian dari skala tipe, jangan dipakai untuk teks UI. Ukuran minimum ikon 16 px. `00-semua-draft.svg` hanya arsip draft (warna lama), bukan sumber.

### Icons

- Set: `lucide` (Lucide), lisensi ISC (tanpa atribusi wajib).
- Gaya: outline, stroke 1.75, ujung dan sambungan round.
- Ukuran default 20px di dalam tombol/nav/tabel, 24px untuk ikon mandiri; warna mengikuti teks (text-primary / text-secondary / on-*).
- Tidak ada set logo.

## Rules to Never Break

- Gradien hanya untuk scrim foto (charcoal 35% → 85%); tidak ada gradien warna di permukaan, tombol, atau kartu.
- Ikon hanya dari set `lucide`; jangan mencampur set lain.
- Teks di atas oranye, hijau, dan merah selalu gelap (charcoal), tidak pernah putih. Skala oranye berhenti di orange-500 (tidak ada oranye gelap sama sekali); hijau dan merah hanya versi terang (green-400, red-300–500): tidak ada hijau tua atau merah tua.
- Satu tombol primary per layar.
- Warna tidak boleh jadi satu-satunya penanda status atau alarm: selalu ada label teks atau ikon.
- Kartu tidak memakai bayangan; bayangan hanya untuk dropdown, toast, modal, drawer.
- Angka rupiah dan persen memakai angka tabular.
- Tidak ada logo, gambar, atau teks dari referensi R-01.

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 4.4 |
| Updated | 2026-12-18 |
| Derived from | docs/design/versions/V1-hangat.md 1.0 (variables kanvas koleksi V1, terang-desa.figcraft) |
| Source | vibe skill + canvas (figcraft) + reference image (R-01) |

### Change Log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-09 | Dibuat dari V1 Hangat saat fix V1; nilai dibaca dari variables kanvas. Riwayat token ada di versions/V1-hangat.md |
| 1.1 | 2026-12-10 | Token spacing halus space/2, 6, 10, 14, 20 ditambah; padding & gap komponen diikat ke space/*; radius per sudut (Drawer, aksen nav) dan bayangan Papan proyek diikat ke token (audit komponen) |
| 1.2 | 2026-12-10 | Gradien scrim foto di Hero Footer publik ditetapkan sebagai pengecualian resmi (pilihan user setelah membandingkan dengan versi flat) |
| 1.3 | 2026-12-10 | Token layout section/sm 40, md 56, lg 72, xl 120 ditambah; 72 padding section di 02 Screens diikat; 359 spacing level screen diikat ke space/* |
| 1.4 | 2026-12-10 | Logo dicatat (komponen, file SVG untuk kode, lockup sebagai artwork); SVG ikon & lockup disamakan ke secondary #F97D37; tile gelap logo → primary-hover |
| 1.5 | 2026-12-10 | Token tipe hero (68/80 · 52/60 · 38/44, font/hero-size & font/hero-line); komponen Hero beranda dicatat dan dipakai di S-01 |
| 1.6 | 2026-12-10 | Komponen Navbar melayang (4 ukuran) + perilaku saat scroll dicatat; state S-01 saat di-scroll (360, 1440) |
| 1.7 | 2026-12-10 | Token tipe page-title (52/60 · 44/52 · 32/40); komponen Judul desa dicatat dan dipakai di S-02 |
| 1.8 | 2026-12-10 | Komponen Judul proyek (banner foto + kartu angka + tombol Lapor) dicatat dan dipakai di S-04 |
| 1.9 | 2026-12-10 | Komponen Isi desa (uang terpakai, proyek berfoto, grafik batang per bidang, strip skor) dicatat dan dipakai di S-02 |
| 2.0 | 2026-12-10 | Retouch S-03: komponen Filter status dan Legenda peta, pin non-alarm jadi titik, kartu Alarm tanpa border merah, 1920 lebar 1600 tiga kolom, peta sticky |
| 2.1 | 2026-12-10 | Retouch S-04: komponen Laporan proyek, kartu Anggaran dibuang dari samping, slider selebar kartu 16:9, kartu angka Judul proyek selebar konten |
| 2.2 | 2026-12-10 | Retouch S-05: komponen Proyek terpilih dan Setelah kirim, form tiga bagian bernomor, kalimat penenang di tombol kirim |
| 2.3 | 2026-12-10 | Retouch S-06: komponen Isi laporan, kartu proyek di hasil tiket, catatan langkah berikutnya, contoh nomor tiket |
| 2.4 | 2026-12-10 | Retouch S-07: Baris jejak dengan objek link, chip Alarm, pil selisih, versi mobile sebaris; daftar urut terbaru per bulan |
| 2.5 | 2026-12-10 | Retouch S-08: varian Input Password (ikon mata), error masuk hanya banner, logo dan eyebrow di panel foto dibuang |
| 2.6 | 2026-12-10 | Retouch S-01 bawah hero: komponen Kartu proyek lebar, bagian Perlu diperhatikan, subjudul Cara kerja, pengecualian angka penuh di Papan proyek |
| 2.7 | 2026-12-10 | Retouch S-09: banner merangkum 2 alarm, satu aksi menonjol, filter dasbor dibuang, Jadwal proyek jadi Target terdekat, badge Proyek di Sidebar internal dibuang |
| 2.8 | 2026-12-10 | Retouch S-10: tabel bidang → pos (varian Tabel Row Terbuka dan Row Pos), realisasi angka penuh, filter bidang dan Catat realisasi dibuang |
| 2.9 | 2026-12-10 | Retouch S-11: kolom Update terakhir, filter lokasi dibuang, Tanggal mulai di Tambah proyek, Dana terpakai baca-saja di Update progres, uang pendek di 360 |
| 3.0 | 2026-12-10 | Retouch S-12: keterangan laporan disamakan dengan S-06, ringkasan AI sesuai data, baris Lokasi di detail, state kosong, filter Pelapor dibuang, empat tab di 360 |
| 3.1 | 2026-12-10 | Retouch S-13: inisial avatar desa, badge sidebar pengawas, varian Sidebar Rail Pengawas dan Bottom bar Aktif=Wilayah, judul Peta skor desa |
| 3.2 | 2026-12-10 | Audit: ukuran font di luar skala disamakan (Isi desa 13 → label-sm, angka uang terpakai → skala hero 68/52/38; subjudul Hero beranda 17 → body-lg) |
| 3.3 | 2026-12-10 | Layar baru S-14 Tentang Terang Desa (pengelola & kontak, kebijakan privasi, kredit); tautan Kebijakan privasi di Footer publik |
| 3.4 | 2026-12-15 | Hero beranda jadi foto penuh tanpa jarak tepi dan tanpa sudut; navbar hero ke pojok (24 dari tepi, 16 di 360) (permintaan user, canvas diubah) |
| 3.5 | 2026-12-15 | Navbar melayang muncul begitu halaman di-scroll (bukan setelah hero terlewat); navbar hero memudar bersamaan (permintaan user) |
| 3.6 | 2026-12-15 | S-08 Masuk: satu kartu putih berisi panel foto + form, dua kolom sama lebar (permintaan user, canvas diubah) |
| 3.7 | 2026-12-15 | S-08 Masuk: bukan kartu mengambang lagi; halaman surface penuh, padding 24 (permintaan user) |
| 3.8 | 2026-12-15 | Isi halaman publik minimal setinggi layar (footer di bawah layar pertama); frame S-06b Lacak sebelum mencari (permintaan user) |
| 3.9 | 2026-12-15 | S-01: baris Angka kecamatan (4 KPI card) di bawah hero, latar bagian berselang (Cara kerja surface); semua ukuran (permintaan user) |
| 4.0 | 2026-12-15 | Dropdown navbar di atas foto (Lainnya) kaca gelap, bukan surface-raised (permintaan user) |
| 4.1 | 2026-12-17 | S-01: strip sumber data + deretan nama desa di bawah hero dihapus, sumber data pindah ke subjudul Angka kecamatan; semua ukuran (audit UI/UX, permintaan user) |
| 4.2 | 2026-12-17 | Batalkan 4.1: strip sumber data + deretan nama desa berjalan kembali, berhenti saat di-hover (permintaan user) |
| 4.3 | 2026-12-17 | S-01 anti-template: hero rata kiri tanpa eyebrow dan ikon tombol; Angka kecamatan jadi satu panel bergaris, bukan empat kartu; semua ukuran (riset UI/UX, permintaan user) |
| 4.4 | 2026-12-18 | S-01: baris kedua headline 62% → 85% agar terbaca di atas foto; tombol "Lihat semua proyek" → "Lihat semua desa" sesuai tujuannya (permintaan user) |
