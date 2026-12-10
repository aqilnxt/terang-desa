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

Grid dasar 4px, skala 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64. Padding kartu 24px (16px di 360), jarak antar kartu 16–24px, jarak antar section 48px.
- 360 (Mobile): 4 kolom, gutter 16, margin 16. Publik: header ringkas + menu drawer. Internal: bottom bar.
- 768 (Tablet): 8 kolom, gutter 16, margin 24. Publik saja.
- 1024 (Desktop): 12 kolom, gutter 24, margin 32. Internal: sidebar jadi icon rail 72px.
- 1440 (Desktop): 12 kolom, gutter 24, margin 32. Internal: sidebar 248px.
- 1920 (Desktop): konten maksimal 1280px di tengah. Publik saja.

## Shapes

Lembut dan bulat: kartu dan modal 20px, panel dalam kartu 16px, tombol dan input 12px, elemen kecil 8px. Chip status, tab segmented, progress bar, dan badge selalu pill (full).

## Elevation & Depth

Flat. Kartu dipisah dari latar oleh warna surface vs background, tanpa bayangan dan tanpa border. Bayangan hanya untuk elemen yang melayang: shadow-sm `0 8px 24px` shadow-soft (dropdown, popover, toast) dan shadow-lg `0 16px 48px` shadow-strong (modal, drawer, sheet).

## Components

- **Button**: primary (gelap), accent (oranye, teks gelap), outline (putih + border). State: default, hover, pressed, focus (ring 2px focus-ring, offset 2px), disabled, loading (spinner + label tetap). Tinggi minimum 44px.
- **Nav item**: ikon + label (+ badge bergaris secondary, angka secondary-text). State: default (teks text-secondary), hover (pill accent-strong, teks charcoal), active (pill accent-strong, teks charcoal tebal, garis aksen kiri 4px secondary), focus (ring focus-ring).
- **Card / KPI card**: surface, radius xl, judul h3 + angka kpi + keterangan body-md text-secondary.
- **Progress bar ganda**: track chart-track, isi secondary untuk "dana terpakai"; progres fisik ditampilkan sebagai bar kedua (primary) dengan label persen teks — warna tidak pernah jadi satu-satunya penanda.
- **Chip status**: pill label-sm; Diterima (primary-subtle), Ditinjau (info-subtle/info), Ditanggapi (secondary-subtle/secondary-text), Selesai (success-subtle/success), Alarm (error-subtle/error-text).
- **Alarm banner**: error-subtle, ikon triangle-alert warna error, teks error-text, judul + alasan dalam kalimat.
- **Input / select / textarea / upload foto**: border-strong, focus = focus-ring, error = border error + ikon error + teks error-text di bawah field.
- **Tabel**: header body-md SemiBold text-secondary, baris 56px, pemisah border.
- **Dropdown, toast**: shadow-sm. **Modal, drawer, sheet**: shadow-lg.

### Icons

- Set: `lucide` (Lucide), lisensi ISC (tanpa atribusi wajib).
- Gaya: outline, stroke 1.75, ujung dan sambungan round.
- Ukuran default 20px di dalam tombol/nav/tabel, 24px untuk ikon mandiri; warna mengikuti teks (text-primary / text-secondary / on-*).
- Tidak ada set logo.

## Rules to Never Break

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
| Version | 1.0 |
| Updated | 2026-12-09 |
| Derived from | prompt awal |
| Source | vibe skill + canvas (figcraft) + reference image (R-01) |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-06 | Initial draft, dibaca dari variables kanvas koleksi V1 |
| 0.2 | 2026-12-07 | Tambah accent-strong / on-accent-strong (#C2560F / putih, 4.53:1) untuk nav aktif & hover atas permintaan user; nav-item-hover + aksen kiri |
| 0.3 | 2026-12-07 | Skala oranye diganti ke Mandarin Orange #FD660A (pilihan user, lebih terang/jenuh): 50/100/500/600/700/800 diperbarui, 200/300/400/900 ditambah; kontras dihitung ulang |
| 0.4 | 2026-12-08 | Oranye gelap 600–900 dihapus atas permintaan user: secondary-hover → orange-400, accent-strong → orange-500 dengan teks charcoal, secondary-text & focus-ring → neutral-900 |
| 0.5 | 2026-12-08 | Brand diganti ke mandarin cerah #FF8A3D (pilihan user, #FD660A terasa terlalu gelap sebagai blok): orange-50–500 diperbarui, kontras dihitung ulang |
| 0.6 | 2026-12-08 | Hijau & merah tua dihapus atas permintaan user: success → green-400 #34D27B, error → red-400 #FF5C5C (+ error-hover red-300, error-active red-500), on-success/on-error → charcoal, error-text → charcoal, tambah success-text; ikon/garis error di komponen pakai error |
| 0.7 | 2026-12-08 | orange-500 diganti ke #F36823 (pilihan user, lebih premium): secondary & accent-strong ikut, on-secondary/on-accent-strong charcoal 5.54:1; logo ikut |
| 0.8 | 2026-12-08 | Tipografi diganti ke skala ringkas (spec user): display 32/40, h1 22/28 SemiBold -1.5%, h2 18/26, h3 16/24, kpi 28/36 -2% tnum, label-sm & label nav Medium; Mobile: display 28/36, h1 20/28, kpi 24/32; warna caption tetap text-secondary |
| 0.9 | 2026-12-09 | orange-500 diganti ke #FF7F2A (permintaan user): secondary & accent-strong & logo ikut; on-secondary/on-accent-strong charcoal 6.77:1; oranye di atas putih 2.52:1 (di bawah 3:1 untuk grafis/ikon) |
| 0.10 | 2026-12-09 | Tambah orange-700 #B8500E + semantic text-accent (5.01:1 di atas putih) khusus teks aksen (label Header kolom), atas persetujuan user; pengecualian dari keputusan 0.4, oranye gelap tetap tidak dipakai untuk blok/latar |
| 0.11 | 2026-12-09 | Tambah orange-600 #C95000; accent-strong → orange-600, on-accent-strong → putih (4.53:1) atas permintaan user (nav aktif teks terang seperti R-01); pengecualian kedua dari keputusan 0.4, khusus pill navigasi |
| 0.12 | 2026-12-09 | orange-600 dihapus atas permintaan user (terlalu gelap); accent-strong kembali ke orange-500 #FF7F2A, on-accent-strong tetap putih (2.52:1, gagal AA, keputusan user mengikuti R-01) |
| 0.13 | 2026-12-09 | orange-500 diganti ke #F97D37 (permintaan user): secondary, accent-strong & logo ikut; charcoal di atasnya 6.52:1, putih (nav aktif) 2.62:1, oranye di atas putih 2.62:1. orange-700 + text-accent dihapus; label Header kolom pindah ke color/secondary (orange-500) |
| 0.14 | 2026-12-09 | Nav aktif/hover lembut (permintaan user): accent-strong → orange-50 #FFF5EE, on-accent-strong → charcoal (15.89:1, lolos AA); garis aksen kiri → secondary. Tombol Lapor satu-satunya pill oranye solid |
| 0.15 | 2026-12-09 | Label Header kolom → text-primary (charcoal, lolos AA); ikon tetap secondary (oranye) sebagai aksen. Pilihan user dari saran C #25 |
| 1.0 | 2026-12-09 | Fix V1 (perintah user): token dicek ulang terhadap variables kanvas (semua sama), status Approved, disalin ke docs/DESIGN.md |
