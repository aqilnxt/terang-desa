Built from: 00-PROMPT-AWAL 1.0, Step 3 first pass (2026-12-06), 99-LOMBA 0.1; Doc ref diisi dari UI-UX 0.1 (2026-12-10)
Canvas: docs/design/terang-desa.figcraft (FigCraft)
Sizes: web responsif — publik (S-01–S-07): 360, 768, 1024, 1440, 1920 · internal (S-08–S-13): 360, 1024, 1440 (keputusan user 2026-12-06)
Frames: per versi ≈ 7 PAGE × 5 + 6 PAGE × 3 = 53 + 11 STATE/OVERLAY × ±2 size = 22 → ±75 frame

# Screen Inventory — Terang Desa

Role: **Warga** (publik, tanpa login) · **Admin desa** (login, kelola data desanya) · **Pengawas** (login, baca-saja semua desa di wilayahnya).
Shell publik: header (logo, nama desa aktif, Proyek, Jejak, Lapor, Lacak tiket) + footer. Shell internal: sidebar (desktop) / bottom bar atau drawer (360–768) + top bar (desa, akun, keluar).

## A. Inventory

| ID | Surface | Tipe | Induk | Fitur | Role | Prioritas | Canvas page | Frame | Doc ref | Catatan |
|---|---|---|---|---|---|---|---|---|---|---|
| S-01 | Beranda portal: cara kerja, proyek perlu diperhatikan (alarm), peringkat skor transparansi | PAGE | — | F-01, F-13, F-17 | Warga | P0 | Publik · Portal | S-01-beranda | SCR-01 | Entry utama juri |
| S-02 | Beranda desa: ringkasan APBDes, grafik per bidang, skor, alarm aktif | PAGE | — | F-02, F-13, F-17 | Warga | P0 | Publik · Desa | S-02-desa | SCR-02 | |
| S-03 | Proyek desa: daftar + peta (split di desktop, toggle di 360/768) | PAGE | — | F-03, F-04, F-13 | Warga | P0 | Publik · Desa | S-03-proyek | SCR-03 | `[ASUMSI]` peta digabung ke daftar proyek |
| S-03b | Proyek — memuat (skeleton) | STATE | S-03 | F-03 | Warga | P2 | Publik · Desa | S-03-proyek/memuat | SCR-03 | Pola skeleton, 1440 saja |
| S-04 | Detail proyek: anggaran vs realisasi vs progres, alarm, timeline foto, slider sebelum-sesudah, tombol lapor | PAGE | — | F-03, F-13, F-16, F-05 | Warga | P0 | Publik · Proyek | S-04-detail-proyek | SCR-04 | Halaman tujuan scan QR |
| S-05 | Lapor: form laporan (kategori, foto, lokasi, keterangan, kontak opsional) | PAGE | — | F-05 | Warga | P0 | Publik · Laporan | S-05-lapor | SCR-05 | Bisa dibuka dengan proyek terisi dari S-04 |
| S-05a | Lapor — validasi error | STATE | S-05 | F-05 | Warga | P1 | Publik · Laporan | S-05-lapor/error | SCR-05 | |
| S-05b | Lapor — terkirim + nomor tiket | STATE | S-05 | F-05 | Warga | P0 | Publik · Laporan | S-05-lapor/terkirim | SCR-05 | |
| S-06 | Lacak tiket: input nomor → status + riwayat + balasan | PAGE | — | F-06 | Warga | P0 | Publik · Laporan | S-06-lacak | SCR-06 | |
| S-06a | Lacak — tiket tidak ditemukan | STATE | S-06 | F-06 | Warga | P1 | Publik · Laporan | S-06-lacak/tidak-ditemukan | SCR-06 | |
| S-07 | Jejak perubahan: audit log publik per desa | PAGE | — | F-15 | Warga | P1 | Publik · Desa | S-07-jejak | SCR-07 | `[ASUMSI]` halaman sendiri, bukan tab |
| S-08 | Masuk (admin / pengawas) | PAGE | — | F-07 | Admin, Pengawas | P0 | Internal · Masuk | S-08-masuk | SCR-08 | |
| S-08a | Masuk — gagal | STATE | S-08 | F-07 | Admin, Pengawas | P1 | Internal · Masuk | S-08-masuk/error | SCR-08 | |
| S-09 | Dasbor admin desa: ringkasan serapan, alarm, laporan baru | PAGE | — | F-08, F-13 | Admin | P0 | Internal · Admin | S-09-admin | SCR-09 | |
| S-10 | Kelola anggaran: tabel pos per bidang | PAGE | — | F-09 | Admin | P1 | Internal · Admin | S-10-anggaran | SCR-10 | |
| S-10a | Form pos anggaran (tambah/ubah realisasi) | OVERLAY | S-10 | F-09, F-15 | Admin | P1 | Internal · Admin | S-10-anggaran/form | SCR-10 | Perubahan masuk jejak |
| S-10b | Konfirmasi hapus pos anggaran | OVERLAY | S-10 | F-09, F-15 | Admin | P2 | Internal · Admin | S-10-anggaran/hapus | SCR-10 | Pola dialog konfirmasi, 1440 saja |
| S-11 | Kelola proyek: tabel proyek + status | PAGE | — | F-10 | Admin | P0 | Internal · Admin | S-11-proyek | SCR-11 | |
| S-11a | Form proyek (tambah/ubah) | OVERLAY | S-11 | F-10 | Admin | P1 | Internal · Admin | S-11-proyek/form | SCR-11 | Drawer |
| S-11b | Update progres + foto bukti | OVERLAY | S-11 | F-10, F-15 | Admin | P0 | Internal · Admin | S-11-proyek/progres | SCR-11 | Foto wajib |
| S-11c | QR papan proyek (lihat, unduh, cetak) | OVERLAY | S-11 | F-14 | Admin | P0 | Internal · Admin | S-11-proyek/qr | SCR-11 | |
| S-11d | Progres tersimpan (toast sukses) | STATE | S-11 | F-10 | Admin | P2 | Internal · Admin | S-11-proyek/sukses | SCR-11 | Pola toast, 1440 saja |
| S-12 | Kelola laporan: daftar laporan masuk + filter status | PAGE | — | F-11 | Admin | P0 | Internal · Admin | S-12-laporan | SCR-12 | |
| S-12a | Detail laporan + ubah status + balas (+ ringkasan AI) | OVERLAY | S-12 | F-11, F-18 | Admin | P0 | Internal · Admin | S-12-laporan/detail | SCR-12 | Ringkasan AI = Could |
| S-12b | Laporan — kosong (empty state) | STATE | S-12 | F-11 | Admin | P2 | Internal · Admin | S-12-laporan/kosong | SCR-12 | Pola empty state, 1440 saja |
| S-13 | Dasbor pengawas: semua desa, alarm, laporan, baca-saja | PAGE | — | F-12, F-13, F-17 | Pengawas | P0 | Internal · Pengawas | S-13-pengawas | SCR-13 | |
| S-14 | Tentang Terang Desa: tentang aplikasi, pengelola & kontak, kebijakan privasi, kredit & sumber data | PAGE | — | F-19 | Warga | P1 | Publik | S-14-tentang | SCR-14 | Dibuka dari footer (Tentang Terang Desa, Kebijakan privasi); kredit foto memenuhi keputusan Q-LOMBA-6 |

Pola reuse (komponen, bukan surface): toast sukses/gagal, skeleton loading, empty state, dialog konfirmasi hapus, badge alarm, badge status tiket.

## B. Coverage matrix

| Fitur | Nama | Surface |
|---|---|---|
| F-01 | Portal daftar desa | S-01 |
| F-02 | Ringkasan APBDes desa + grafik per bidang | S-02 |
| F-03 | Daftar & detail proyek | S-03, S-04 |
| F-04 | Peta proyek | S-03 |
| F-05 | Lapor warga + nomor tiket | S-04 (entry), S-05, S-05a, S-05b |
| F-06 | Lacak status tiket | S-06, S-06a |
| F-07 | Masuk admin / pengawas | S-08, S-08a |
| F-08 | Dasbor admin desa | S-09 |
| F-09 | Kelola anggaran | S-10, S-10a |
| F-10 | Kelola proyek + update progres | S-11, S-11a, S-11b |
| F-11 | Kelola laporan | S-12, S-12a |
| F-12 | Dasbor pengawas baca-saja | S-13 |
| F-13 | Alarm kejanggalan | S-01, S-02, S-03, S-04, S-09, S-13 (badge/panel) |
| F-14 | QR papan proyek | S-11c (buat), S-04 (tujuan scan) |
| F-15 | Jejak perubahan (audit log publik) | S-07; dicatat dari S-10a, S-11b |
| F-16 | Slider foto sebelum-sesudah | S-04 (komponen) |
| F-17 | Skor transparansi desa | S-01, S-02, S-13 |
| F-18 | Ringkasan AI laporan (opsional) | S-12a (komponen) |
| F-19 | Halaman tentang & kebijakan privasi | S-14 |

## C. Sample data sheet

Semua data fiktif.

**Persona**
- Warga: Ratna Sari (34), warga RT 03 Desa Sukamaju, buka lewat HP setelah scan QR papan proyek.
- Admin desa: Sudarto, Sekretaris Desa Sukamaju.
- Pengawas: Fajar Nugroho, Ketua BPD / pendamping wilayah Kecamatan Mekarsari.

**Desa (Kecamatan Mekarsari, kabupaten fiktif)**

| Desa | Skor transparansi | APBDes 2026 (belanja) | Serapan | Progres fisik rata-rata | Alarm aktif |
|---|---|---|---|---|---|
| Mekarjaya | 88 | Rp1.104.000.000 | 71% | 68% | 0 |
| Sukamaju | 72 | Rp1.318.000.000 | 64% | 50% | 2 |
| Sidoluhur | 54 | Rp987.500.000 | 49% | 31% | 3 |

Total dana terpantau 3 desa: Rp3,41 M. Rincian skor Sukamaju (rata-rata = 72): kelengkapan data 90, kebaruan update 60 (ada proyek 43 hari tanpa update), tindak lanjut laporan 66 (2 dari 3 ditangani). Tanggal "hari ini" di semua sampel: Selasa, 8 Des 2026. Rabat beton jalan RT 03 mulai 1 Sep 2026. Lampu jalan tenaga surya mulai 1 Okt 2026 (target terdekat di S-09). Update terakhir proyek (S-11): Rabat beton 28 Nov (8 Des setelah update di S-11d), Lampu jalan 26 Okt (43 hari), Renovasi Posyandu 25 Nov, Pelatihan UMKM 2 Des, Talud 15 Sep.

**APBDes Sukamaju 2026:** pendapatan Rp1.342.500.000 · belanja Rp1.318.000.000

| Bidang | Anggaran | Realisasi |
|---|---|---|
| Penyelenggaraan Pemerintahan Desa | Rp412.000.000 | Rp301.400.000 |
| Pelaksanaan Pembangunan Desa | Rp586.000.000 | Rp372.900.000 |
| Pembinaan Kemasyarakatan | Rp96.000.000 | Rp58.200.000 |
| Pemberdayaan Masyarakat | Rp148.000.000 | Rp82.600.000 |
| Penanggulangan Bencana, Darurat & Mendesak | Rp76.000.000 | Rp28.500.000 |

Pos anggaran Bidang 2 (dibuka di S-10; realisasi pos proyek = dana terpakai):

| Pos | Keterangan | Anggaran | Realisasi | Serapan |
|---|---|---|---|---|
| Rabat beton jalan RT 03 | Proyek · Dusun Krajan | Rp185.000.000 | Rp157.250.000 | 85% |
| Talud saluran irigasi | Proyek · Dusun Krajan | Rp92.000.000 | Rp92.000.000 | 100% |
| Renovasi Posyandu Melati | Proyek · Dusun Sidomulyo | Rp64.000.000 | Rp38.400.000 | 60% |
| Lampu jalan tenaga surya (24 titik) | Proyek · Jalan poros desa | Rp48.000.000 | Rp43.200.000 | 90% |
| Pos non-proyek lainnya | Honor, ATK, dan operasional kegiatan | Rp197.000.000 | Rp42.050.000 | 21% |

Pos anggaran Bidang 4 (dibuka di S-10b, dialog hapus pos Pelatihan UMKM):

| Pos | Keterangan | Anggaran | Realisasi | Serapan |
|---|---|---|---|---|
| Pelatihan UMKM olahan singkong | Proyek · Balai Desa | Rp22.500.000 | Rp6.750.000 | 30% |
| Pos non-proyek lainnya | Insentif kader, BUMDes, dan pelatihan lain | Rp125.500.000 | Rp75.850.000 | 60% |

**Proyek Sukamaju**

| Proyek | Lokasi | Anggaran | Dana terpakai | Progres fisik | Target | Status |
|---|---|---|---|---|---|---|
| Rabat beton jalan RT 03 | Dusun Krajan, RT 03/RW 01 | Rp185.000.000 | 85% | 25% | 2026-11-30 | Alarm: dana ≫ progres, lewat target |
| Talud saluran irigasi | Dusun Krajan | Rp92.000.000 | 100% | 100% | 2026-09-15 | Selesai |
| Renovasi Posyandu Melati | Dusun Sidomulyo | Rp64.000.000 | 60% | 55% | 2026-12-20 | Berjalan |
| Lampu jalan tenaga surya (24 titik) | Jalan poros desa | Rp48.000.000 | 90% | 40% | 2026-12-10 | Alarm: dana ≫ progres, update terakhir 26 Okt 2026 (43 hari lalu) |
| Pelatihan UMKM olahan singkong | Balai Desa | Rp22.500.000 | 30% | 30% | 2027-01-15 | Berjalan |

**Laporan warga**

| Tiket | Proyek | Kategori | Status | Pelapor |
|---|---|---|---|---|
| TD-2612-0417 | Rabat beton jalan RT 03 | Pekerjaan mangkrak | Ditinjau → Ditanggapi 3 Des (S-12/S-12a sebelum balasan, S-06 sesudah) | Anonim |
| TD-2611-0389 | Lampu jalan tenaga surya | Barang tidak sesuai | Ditanggapi | Ratna Sari |
| TD-2611-0352 | Renovasi Posyandu Melati | Lainnya | Selesai | Anonim |

**Keterangan laporan TD-2612-0417 (S-06):** "Jalan di depan rumah sudah tiga minggu dibiarkan setengah jadi. Besi cor berserakan dan tidak ada pekerja sejak pertengahan November."

**Ringkasan AI TD-2612-0417 (S-12a):** "Pelapor menyebut pengerjaan berhenti sejak pertengahan November dan besi cor dibiarkan. Data proyek cocok: dana 85% terpakai, progres fisik baru 25%, sudah lewat target 30 Nov." Sumber: TD-2612-0417 dan data proyek.

**Pengelola & kontak (S-14, contoh):** Pemerintah Desa Sukamaju, Kec. Mekarsari · pemdes@sukamaju.desa.id · Balai Desa Sukamaju, Dusun Krajan · Senin–Jumat 08.00–15.00 WIB · Pengembang: Tim freelabs.id · Web App Techcomfest 2027.

**Jejak perubahan (contoh, S-07, urut terbaru per bulan):** 2026-11-28 14:12 · Sudarto · Rabat beton jalan RT 03 · realisasi Rp120.000.000 → Rp157.250.000.

| Tanggal | Perubahan | Objek | Lama → Baru | Selisih | Alarm |
|---|---|---|---|---|---|
| 1 Des 2026 | Sudarto mengubah status laporan | TD-2611-0389 | — | — | Tidak |
| 28 Nov 2026 | Sudarto mengubah realisasi | Rabat beton jalan RT 03 | Rp120 jt → Rp157,25 jt | +Rp37,25 jt | Ya |
| 25 Nov 2026 | Sudarto mengubah progres fisik | Renovasi Posyandu Melati | 40% → 55% | +15 poin | Tidak |
| 20 Nov 2026 | Sudarto mengubah realisasi | Pelaksanaan Pembangunan Desa | Rp318,4 jt → Rp372,9 jt | +Rp54,5 jt | Tidak |
| 26 Okt 2026 | Sudarto mengubah progres fisik | Lampu jalan tenaga surya | 25% → 40% | +15 poin | Ya |

## D. Asumsi & pertanyaan

- `[ASUMSI]` S-03: peta digabung ke halaman daftar proyek, tidak dibuat halaman sendiri.
- `[ASUMSI]` S-07: jejak perubahan jadi halaman publik sendiri per desa.
- `[ASUMSI]` Semua UI berbahasa Indonesia.
