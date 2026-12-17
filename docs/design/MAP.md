# Design Map

**Design status:** FIXED (V1 Hangat, 2026-12-09)
**Docs:** WRITTEN
**Platform:** web (responsive: publik 360, 768, 1024, 1440, 1920 · internal 360, 1024, 1440)
**Tool:** FigCraft
**Canvas file:** docs/design/terang-desa.figcraft
**Rule:** no application code until the status is FIXED and Docs is WRITTEN. Tokens → canvas variables first, DESIGN.md is read back from them. Layout and components → canvas, only the frames listed here. Values in code come from DESIGN.md tokens only.

## Versions
| Version | Direction | Tokens | Status |
|---|---|---|---|
| V1 Hangat | dari R-01: aksen oranye hangat, kartu putih radius besar, flat, Inter, Lucide | docs/design/versions/V1-hangat.md (1.0) | FIXED 2026-12-09 → docs/DESIGN.md |

## Components
Canvas page: 01 Components. Canvas node = id komponen / component set. Code path diisi saat komponen dibuat di kode.

| Component | Variants / states | Canvas node | Code path |
|---|---|---|---|
| Button | Type: Primary, Accent, Outline, Ghost, Danger, Subtle, Ghost Subtle; Size: MD, SM; State: Default, Hover, Pressed, Focus, Disabled, Loading; Icon: Left, Right, Both, Share, Plus | 473 | `src/components/ui/Button.tsx` |
| Icon button | State: Default, Hover, Focus, Disabled; Type: Ghost, Outline; Icon: Ellipsis, Plus | 500 | — |
| Input | Type: Text, Textarea, Search, Password (Filled saja, node 54174); State: Default, Focus, Filled, Error, Disabled | 584 | `src/components/ui/Input.tsx` |
| Select | State: Closed, Open | 610 | `src/components/ui/Select.tsx` |
| Upload foto | State: Kosong, Terisi, Error | 657 | `src/components/laporan/UploadFoto.tsx` |
| Pilih lokasi | State: Kosong, Terpilih | 690 | `src/components/laporan/PilihLokasi.tsx` |
| Chip status | Status: Diterima, Ditinjau, Ditanggapi, Selesai, Berjalan, Terlambat, Alarm | 729 | `src/components/ui/ChipStatus.tsx` |
| Segmented item | State: Selected, Unselected, Focus | 744 | `src/components/ui/Segmented.tsx` |
| Segmented | — | 747 | `src/components/ui/Segmented.tsx` |
| Toast | Type: Sukses, Gagal | 778 | `src/components/ui/Toast.tsx (Sukses)` |
| Overlay | Type: Modal, Drawer, Konfirmasi | 836 | `src/components/ui/Overlay.tsx` |
| Feedback | Type: Empty, Skeleton kartu, Skeleton baris | 862 | `src/components/ui/Feedback.tsx` |
| Skor ring | Level: Tinggi, Sedang, Rendah | 877 | `src/components/ui/SkorRing.tsx` |
| Progress ganda | Variant: Normal, Alarm | 928 | `src/components/ui/ProgressGanda.tsx` |
| Alarm banner | Level: Kritis, Peringatan | 953 | `src/app/admin/page.tsx (inline, Kritis)` |
| Kartu desa | State: Default, Hover | 1006 | `src/components/beranda/KartuDesa.tsx` |
| Grafik bidang | Size: Desktop, Mobile | 31783 | — |
| Kartu proyek | State: Default, Hover, Alarm | 1165 | `src/components/proyek/KartuProyek.tsx` |
| Kartu proyek lebar | — | 54391 | `src/components/proyek/KartuProyek.tsx (lebar)` |
| Pin peta | Status: Berjalan, Selesai, Alarm, Popup | 1190 | `src/components/proyek/PetaProyek.tsx` |
| Filter status | — | 52733 | `src/components/ui/FilterStatus.tsx` |
| Legenda peta | — | 52723 | `src/components/proyek/PetaProyek.tsx` |
| Laporan proyek | — | 52887 | `src/components/proyek/LaporanProyek.tsx` |
| Proyek terpilih | — | 53049 | `src/components/laporan/FormLapor.tsx (inline)` |
| Setelah kirim | — | 53064 | `src/components/laporan/SetelahKirim.tsx` |
| Isi laporan | — | 53669 | `src/app/lacak/page.tsx (inline)` |
| Timeline item | Position: Default, Last | 1234 | `src/components/proyek/TimelineItem.tsx` |
| Slider sebelum-sesudah | — | 1237 | `src/components/proyek/SliderSebelumSesudah.tsx` |
| Stepper tiket | Current: Diterima, Ditinjau, Ditanggapi, Selesai; Layout: Horizontal, Vertical | 1424 | `src/components/laporan/StepperTiket.tsx (Horizontal)` |
| Baris jejak | Type: Angka, Status; Size: Desktop, Mobile | 1457 | — |
| Tabel | Jenis: Proyek, Anggaran, Laporan; Type: Header, Row Default, Row Hover, Row Terbuka (Anggaran), Row Pos (Anggaran); Jenis Proyek punya kolom Update terakhir (disembunyikan di S-09) | 1518 | `src/components/admin/TabelAnggaran.tsx (Anggaran); src/components/admin/KelolaProyek.tsx (Proyek); src/components/admin/KelolaLaporan.tsx (Laporan); src/app/admin/page.tsx (Proyek ringkas)` |
| Kartu QR | — | 1521 | `src/components/admin/KartuQr.tsx` |
| Kartu ringkasan AI | — | 1550 | — |
| Header publik | Size: Desktop, Tablet, Mobile, Mobile menu | 1670 | `src/components/publik/HeaderPublik.tsx` |
| Hero beranda | Size: 1920, 1440, 1024, 768, 360 (navbar transparan di dalamnya) | 44923 | `src/components/beranda/HeroBeranda.tsx` |
| Navbar melayang | Size: Desktop, 1024, Tablet, Mobile | 46473 | `src/components/beranda/NavBeranda.tsx` |
| Judul desa | Size: 1920, 1440, 1024, 768, 360 | 47761 | `src/components/desa/JudulDesa.tsx` |
| Judul proyek | Size: 1920, 1440, 1024, 768, 360 | 48562 | `src/components/proyek/JudulProyek.tsx` |
| Isi desa | Size: 1920, 1440, 1024, 768, 360 | 51740 | `src/components/desa/IsiDesa.tsx` |
| Footer publik | Size: Desktop, Mobile | 1701 | `src/components/publik/FooterPublik.tsx` |
| Titik grafik | Type: Solid, Hatched, Highlight; Size: 24, 20 | 2665 | — |
| Grafik serapan bulanan | Size: Desktop, Mobile, 1024; Tooltip: Off, On | 3744 | `src/components/admin/GrafikSerapan.tsx` |
| Jadwal proyek | Status: Normal, Terlambat; Size: Desktop, Mobile | 3825 | `src/components/proyek/JadwalProyek.tsx` |
| Sidebar internal | Size: Expanded, Rail; Role: Admin, Pengawas (Rail Pengawas 56797) | 4053 | `src/components/internal/ShellInternal.tsx` |
| KPI card | Viz: Bar, Donut, None, Loading | 4262 | `src/components/admin/KpiCard.tsx (Bar, Donut, None)` |
| Top bar internal | Size: Desktop, 1024, Mobile | 4326 | `src/components/internal/ShellInternal.tsx` |
| Logo | Size: 24, 36 | 5354 | `src/components/ui/Logo.tsx` |
| Kartu daftar | — | 20573 | `src/components/admin/LaporanTerbaru.tsx` |
| Bottom bar internal | Mode: Tertutup, Terbuka; Aktif: Dasbor, Anggaran, Proyek, Laporan, Wilayah (= bar pengawas, 56940) | 21663 | `src/components/internal/ShellInternal.tsx` |
| Judul halaman | Size: Desktop, Mobile | 22083 | `src/components/ui/JudulHalaman.tsx` |
| Avatar | Size: SM, MD, LG; Isi: Inisial, Anonim, Foto | 22220 | `src/components/ui/Avatar.tsx (MD; Inisial, Anonim)` |
| Grup avatar | — | 22221 | — |
| Header kolom | Icon: Pengguna, Proyek, Status, Lokasi, Desa, Belanja, Serapan | 24623 | — |
| Sel header | Urut: Tidak, Turun, Naik, Bisa | 24778 | — |
| Nav item sidebar | Size: Expanded, Rail; State: Focus, Active, Hover, Default | 32327 | `src/components/internal/ShellInternal.tsx` |
| Peta kecamatan | Size: Desktop, Mobile (judul Peta skor desa) | 38070 | `src/components/pengawas/PetaDesa.tsx` |
| Panel alarm | Size: Desktop, Mobile (ringkas: penjelasan + chip selisih, tanpa bar) | 38410 | `src/components/proyek/PanelAlarm.tsx` |
| Papan proyek | — | 38563 | `src/components/beranda/CaraKerja.tsx (PapanProyek)` |
| Langkah alur | — | 38596 | `src/components/beranda/CaraKerja.tsx (LangkahAlur)` |
| Rincian skor | — | 38973 | — |
| Perbandingan desa | — | 39144 | — |
| Sumber data | — | 41038 | `src/components/ui/SumberData.tsx` |

## Screens
Frame per ukuran: `<Chosen frame>/<size>` di page 02 Screens. Layer yang disembunyikan (visible off) di frame bukan bagian desain. Doc ref = layar di docs/05-UI-UX.md §7; Route = path App Router. Components = instance komponen yang tampil langsung di frame.

| S-xx | Chosen frame | Canvas page | Sizes | Doc ref | Route | States | Components |
|---|---|---|---|---|---|---|---|
| S-01 | S-01-beranda | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-01 | / | S-01s | Button, Footer publik, Hero beranda, KPI card, Kartu desa, Kartu proyek, Kartu proyek lebar, Langkah alur, Papan proyek |
| S-01s | S-01-beranda/scroll | 02 Screens | 360, 1440 | SCR-01 | / | — | Navbar melayang, Kartu desa, Langkah alur, Papan proyek |
| S-02 | S-02-desa | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-02 | /desa/[slug] | — | Chip status, Footer publik, Header publik, Isi desa, Judul desa, Progress ganda, Skor ring, Sumber data |
| S-03 | S-03-proyek | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-03 | /desa/[slug]/proyek | S-03b | Filter status, Footer publik, Header publik, Input, Judul halaman, Kartu proyek, Legenda peta, Pin peta, Segmented |
| S-03b | S-03-proyek/memuat | 02 Screens | 1440 | SCR-03 | /desa/[slug]/proyek | — | Feedback, Filter status, Footer publik, Header publik, Input, Judul halaman, Legenda peta |
| S-04 | S-04-detail-proyek | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-04 | /proyek/[id] | — | Button, Chip status, Footer publik, Header publik, Jadwal proyek, Judul proyek, Laporan proyek, Panel alarm, Slider sebelum-sesudah, Sumber data, Timeline item |
| S-05 | S-05-lapor | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-05 | /lapor | S-05a, S-05b | Button, Footer publik, Header publik, Input, Langkah alur, Pilih lokasi, Proyek terpilih, Select, Setelah kirim, Upload foto |
| S-05a | S-05-lapor/error | 02 Screens | 360, 1440 | SCR-05 | /lapor | — | Button, Footer publik, Header publik, Input, Langkah alur, Pilih lokasi, Proyek terpilih, Select, Setelah kirim, Upload foto |
| S-05b | S-05-lapor/terkirim | 02 Screens | 360, 1440 | SCR-05 | /lapor | — | Button, Chip status, Footer publik, Header publik, Stepper tiket |
| S-06 | S-06-lacak | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-06 | /lacak | S-06a, S-06b | Avatar, Button, Chip status, Footer publik, Header publik, Input, Isi laporan, Proyek terpilih, Stepper tiket |
| S-06a | S-06-lacak/tidak-ditemukan | 02 Screens | 360, 1440 | SCR-06 | /lacak | — | Button, Feedback, Footer publik, Header publik, Input |
| S-06b | S-06-lacak/kosong | 02 Screens | 1440 | SCR-06 | /lacak | — | Footer publik, Header publik, Input |
| S-07 | S-07-jejak | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-07 | /desa/[slug]/jejak | `src/app/desa/[slug]/jejak/page.tsx`, `src/components/desa/DaftarJejak.tsx` | Baris jejak, Button, Footer publik, Header publik, Input, Judul halaman, Segmented |
| S-08 | S-08-masuk | 02 Screens | 360, 1024, 1440 | SCR-08 | /masuk | S-08a | Button, Input, Logo |
| S-08a | S-08-masuk/error | 02 Screens | 360, 1440 | SCR-08 | /masuk | — | Button, Input, Logo |
| S-09 | S-09-admin | 02 Screens | 360, 1024, 1440 | SCR-09 | /admin | — | Alarm banner, Bottom bar internal, Grafik serapan bulanan, Icon button, Jadwal proyek, Judul halaman, KPI card, Kartu daftar, Sidebar internal, Tabel, Top bar internal |
| S-10 | S-10-anggaran | 02 Screens | 360, 1024, 1440 | SCR-10 | /admin/anggaran | S-10a, S-10b | Bottom bar internal, Button, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-10a | S-10-anggaran/form | 02 Screens | 360, 1440 | SCR-10 | /admin/anggaran | — | Bottom bar internal, Button, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-10b | S-10-anggaran/hapus | 02 Screens | 1440 | SCR-10 | /admin/anggaran | — | Button, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-11 | S-11-proyek | 02 Screens | 360, 1024, 1440 | SCR-11 | /admin/proyek | S-11a, S-11b, S-11c, S-11d | Bottom bar internal, Button, Chip status, Input, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-11a | S-11-proyek/form | 02 Screens | 360, 1440 | SCR-11 | /admin/proyek | — | Bottom bar internal, Button, Chip status, Input, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-11b | S-11-proyek/progres | 02 Screens | 360, 1440 | SCR-11 | /admin/proyek | — | Bottom bar internal, Button, Chip status, Input, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-11c | S-11-proyek/qr | 02 Screens | 360, 1440 | SCR-11 | /admin/proyek | — | Bottom bar internal, Button, Chip status, Input, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal, Kartu QR |
| S-11d | S-11-proyek/sukses | 02 Screens | 1440 | SCR-11 | /admin/proyek | — | Button, Input, Segmented, Sidebar internal, Tabel, Toast, Top bar internal |
| S-12 | S-12-laporan | 02 Screens | 360, 1024, 1440 | SCR-12 | /admin/laporan | S-12a, S-12b | Bottom bar internal, Button, Chip status, Input, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-12a | S-12-laporan/detail | 02 Screens | 360, 1440 | SCR-12 | /admin/laporan | — | Bottom bar internal, Chip status, Input, Overlay, Segmented, Sidebar internal, Tabel, Top bar internal, Kartu ringkasan AI, Select |
| S-12b | S-12-laporan/kosong | 02 Screens | 1440 | SCR-12 | /admin/laporan | — | Button, Feedback, Input, Segmented, Sidebar internal, Tabel, Top bar internal |
| S-13 | S-13-pengawas | 02 Screens | 360, 1024, 1440 | SCR-13 | /pengawas | `src/app/pengawas/page.tsx` | Alarm banner, Bottom bar internal, Kartu daftar, Perbandingan desa, Peta kecamatan, Sidebar internal, Top bar internal |
| S-14 | S-14-tentang | 02 Screens | 360, 768, 1024, 1440, 1920 | SCR-14 | /tentang | `src/app/tentang/page.tsx` | Footer publik, Header publik, Judul halaman |

## Catatan desain untuk kode
- Motion & sticky: catatan di 01 Components (Label Motion): count-up 600 ms, grafik bertahap, hover kartu naik 2 px, reduced-motion, bar Lapor sticky S-04/360.
- Foto Unsplash dan peta ilustrasi di canvas adalah placeholder (DEC-11); peta di kode memakai Leaflet + OpenStreetMap.
