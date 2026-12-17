# 02 — PRD — Terang Desa

> Product Requirements Document. Menjawab: **apa** yang dibangun, **untuk siapa**, **prioritasnya**, dan **apa yang ditunjukkan saat demo**.
> Bukan tempat untuk: aturan detail & validasi (→ SRS), teknis (→ TDD), nilai visual (→ DESIGN.md).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.1 |
| Updated | 2026-12-17 |
| Derived from | BRD 1.0, PROMPT-AWAL 1.0, DESIGN 3.3, MAP (Design FIXED V1 Hangat) |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft dari desain yang sudah fix |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-17 | Demo Script: langkah 6 pakai TD-2611-0389 (sudah dibalas), TD-2612-0417 dibalas di langkah 10 (permintaan user) |

---

## 1. Product Overview

- **Product:** Terang Desa, web transparansi Dana Desa (APBDes) untuk banyak desa dalam satu kecamatan.
- **Target users:** Warga desa, perangkat desa (admin desa), pengawas wilayah (BPD / kecamatan / pendamping desa).
- **Value proposition:** Uang desa terang untuk warga: anggaran dan proyek bisa dilihat, dipantau, dan dilaporkan siapa saja, dengan alarm otomatis saat ada yang janggal.
- **Supports:** BR-01, BR-02, BR-03, BR-04, BR-05, BR-06

## 2. Personas

| Persona | Description | Goals | Pain points |
|---|---|---|---|
| Ratna (warga) | Ratna Sari, 34, warga RT 03 Desa Sukamaju, membuka lewat HP setelah scan QR papan proyek | Tahu proyek di dekat rumahnya jalan atau tidak, melapor kalau mangkrak | Tidak tahu harus melapor ke mana, takut identitasnya diketahui |
| Sudarto (admin desa) | Sekretaris Desa Sukamaju, mengurus data anggaran dan proyek | Memperbarui realisasi dan progres dengan cepat, menjawab laporan warga | Pelaporan manual, warga curiga karena data tidak terbuka |
| Fajar (pengawas) | Fajar Nugroho, Ketua BPD / pendamping wilayah Kecamatan Mekarsari | Melihat desa mana yang bermasalah tanpa menunggu laporan | Harus mengumpulkan data tiap desa satu per satu |

## 3. Features

| ID | Feature | Description | Priority | Demo | Ref |
|---|---|---|---|---|---|
| F-01 | Portal daftar desa | Beranda: cara kerja, proyek yang perlu diperhatikan (alarm), peringkat skor transparansi desa | Must | ✓ | BR-01, BR-02 |
| F-02 | Ringkasan APBDes desa + grafik per bidang | Halaman desa: pendapatan, belanja, serapan, uang yang sudah dipakai, realisasi per bidang | Must | ✓ | BR-01 |
| F-03 | Daftar & detail proyek | Daftar proyek per desa dengan filter status; detail proyek dengan dana terpakai, progres fisik, jadwal, timeline foto | Must | ✓ | BR-01, BR-02 |
| F-04 | Peta proyek | Peta OpenStreetMap berisi pin proyek per status di samping daftar | Should | ✓ | BR-01 |
| F-05 | Lapor warga + nomor tiket | Form lapor dengan kategori, keterangan, foto, lokasi, identitas opsional; terkirim → nomor tiket | Must | ✓ | BR-03 |
| F-06 | Lacak status tiket | Masukkan nomor tiket → status, balasan perangkat desa, isi laporan | Must | ✓ | BR-03 |
| F-07 | Masuk admin / pengawas | Login email + kata sandi untuk admin desa dan pengawas | Must | ✓ | BR-04, BR-05 |
| F-08 | Dasbor admin desa | Ringkasan serapan, alarm, laporan baru, target terdekat | Must | ✓ | BR-04 |
| F-09 | Kelola anggaran | Tabel bidang → pos anggaran; tambah pos, ubah realisasi, hapus pos | Must | ✓ | BR-01, BR-04 |
| F-10 | Kelola proyek + update progres | Tabel proyek, tambah/ubah proyek, update progres fisik + foto bukti | Must | ✓ | BR-04 |
| F-11 | Kelola laporan | Daftar laporan per status, detail, ubah status, balas | Must | ✓ | BR-03, BR-04 |
| F-12 | Dasbor pengawas baca-saja | Semua desa di wilayah: skor, peta skor desa, alarm, laporan; tanpa aksi ubah | Must | ✓ | BR-05 |
| F-13 | Alarm kejanggalan | Tanda otomatis pada proyek yang dananya jauh di atas progres, lewat target, atau lama tanpa update | Must | ✓ | BR-02 |
| F-14 | QR papan proyek | QR per proyek (lihat, unduh, cetak) yang membuka detail proyek | Should | ✓ | BR-01, BR-03 |
| F-15 | Jejak perubahan (audit log publik) | Daftar perubahan angka dan status per desa, urut terbaru, tidak bisa diubah atau dihapus | Should | ✓ | BR-04 |
| F-16 | Slider foto sebelum-sesudah | Bandingkan foto awal dan foto progres terakhir di detail proyek | Should | ✓ | BR-01 |
| F-17 | Skor transparansi desa | Skor 0–100 per desa dari tiga komponen, dipakai untuk peringkat dan dasbor pengawas | Should | ✓ | BR-01, BR-05 |
| F-18 | Ringkasan AI laporan (opsional) | Ringkasan singkat satu laporan + data proyeknya untuk admin; ditunda sampai Must dan Should selesai | Could | — | BR-04 |
| F-19 | Halaman tentang & kebijakan privasi | Tentang aplikasi, pengelola & kontak, kebijakan privasi, kredit foto dan sumber data | Should | — | BR-03, BR-06 |

## 4. User Stories

| ID | Story | Feature | Priority |
|---|---|---|---|
| US-01 | As a Ratna, I want melihat daftar desa dan proyek yang perlu diperhatikan, so that saya tahu desa mana yang bermasalah | F-01 | Must |
| US-02 | As a Ratna, I want melihat ringkasan APBDes desa saya, so that saya tahu ke mana uang desa dipakai | F-02 | Must |
| US-03 | As a Ratna, I want melihat daftar dan detail proyek di desa saya, so that saya tahu dana dan progres tiap proyek | F-03 | Must |
| US-04 | As a Ratna, I want melihat lokasi proyek di peta, so that saya tahu proyek mana yang dekat rumah | F-04 | Should |
| US-05 | As a Ratna, I want melaporkan kejanggalan tanpa harus membuat akun atau menyebut nama, so that saya berani melapor | F-05 | Must |
| US-06 | As a Ratna, I want melacak laporan saya dengan nomor tiket, so that saya tahu laporan saya ditindaklanjuti | F-06 | Must |
| US-07 | As a Sudarto, I want masuk ke area admin desa saya, so that hanya saya yang bisa mengubah data desa | F-07 | Must |
| US-08 | As a Fajar, I want masuk ke area pengawas, so that saya bisa melihat semua desa di wilayah saya | F-07 | Must |
| US-09 | As a Sudarto, I want melihat ringkasan desa di satu dasbor, so that saya tahu apa yang perlu ditindak hari ini | F-08 | Must |
| US-10 | As a Sudarto, I want mengelola pos anggaran dan mencatat realisasinya, so that angka APBDes publik selalu terbaru | F-09 | Must |
| US-11 | As a Sudarto, I want menambah proyek dan memperbarui progres dengan foto bukti, so that warga melihat kemajuan nyata | F-10 | Must |
| US-12 | As a Sudarto, I want membaca, mengubah status, dan membalas laporan warga, so that warga tahu laporannya ditanggapi | F-11 | Must |
| US-13 | As a Fajar, I want melihat skor, alarm, dan laporan semua desa tanpa bisa mengubah data, so that pengawasan saya netral | F-12 | Must |
| US-14 | As a Ratna, I want proyek yang janggal ditandai otomatis, so that saya tidak perlu menghitung sendiri | F-13 | Must |
| US-15 | As a Sudarto, I want mencetak QR untuk papan proyek, so that warga bisa langsung membuka detail proyek dari lokasi | F-14 | Should |
| US-16 | As a Ratna, I want melihat siapa mengubah angka apa dan kapan, so that tidak ada perubahan diam-diam | F-15 | Should |
| US-17 | As a Ratna, I want membandingkan foto sebelum dan sesudah pekerjaan, so that saya bisa menilai hasilnya | F-16 | Should |
| US-18 | As a Fajar, I want membandingkan skor transparansi antar desa, so that saya tahu desa mana yang perlu dibina | F-17 | Should |
| US-19 | As a Sudarto, I want ringkasan singkat dari laporan panjang beserta data proyeknya, so that saya cepat memutuskan tindak lanjut | F-18 | Could |
| US-20 | As a Ratna, I want membaca siapa pengelola situs dan bagaimana data saya dipakai, so that saya percaya untuk melapor | F-19 | Should |

## 5. High-Level User Flow

### 5.1 Warga memantau dan melapor

1. Buka beranda (atau scan QR papan proyek → langsung ke detail proyek).
2. Pilih desa → lihat ringkasan APBDes dan proyek.
3. Buka detail proyek → lihat dana vs progres, alarm, timeline foto, sebelum-sesudah.
4. Tekan Lapor kejanggalan → isi form → kirim → dapat nomor tiket.
5. Kemudian buka Lacak tiket → masukkan nomor → lihat status dan balasan.

### 5.2 Admin desa memperbarui data

1. Masuk → dasbor admin.
2. Kelola anggaran: ubah realisasi pos → angka publik dan jejak perubahan ikut berubah.
3. Kelola proyek: update progres + foto bukti; buat QR papan proyek.
4. Kelola laporan: buka laporan baru → ubah status → balas.

### 5.3 Pengawas memantau wilayah

1. Masuk → dasbor pengawas.
2. Lihat peringkat skor, peta skor desa, daftar alarm dan laporan semua desa.
3. Buka halaman publik desa atau proyek untuk detail (baca-saja).

## 6. Demo Script

- **Target duration:** 6 min

| Step | Action | Shows | Feature |
|---|---|---|---|
| 1 | Buka beranda | Hero, cara kerja, dua proyek beralarm, peringkat skor 3 desa | F-01, F-13, F-17 |
| 2 | Klik Desa Sukamaju | Uang desa yang sudah dipakai, realisasi per bidang, skor 72 | F-02, F-17 |
| 3 | Buka Proyek, filter Alarm, lihat peta | Daftar + peta dengan pin alarm | F-03, F-04, F-13 |
| 4 | Buka Rabat beton jalan RT 03 | Dana 85% vs fisik 25%, panel alarm, jadwal lewat target, slider sebelum-sesudah | F-03, F-13, F-16 |
| 5 | Tekan Lapor kejanggalan, isi, kirim | Form 3 bagian, nomor tiket baru | F-05 |
| 6 | Lacak tiket TD-2611-0389 (tautan "Coba tiket contoh") | Status Ditanggapi, balasan perangkat desa, isi laporan | F-06 |
| 7 | Masuk sebagai admin Sukamaju | Dasbor admin: banner 2 alarm, laporan baru, target terdekat | F-07, F-08 |
| 8 | Kelola anggaran: ubah realisasi Rabat beton | Tabel bidang → pos; angka publik berubah | F-09 |
| 9 | Kelola proyek: update progres + foto, buka QR | Progres tersimpan, QR papan proyek | F-10, F-14 |
| 10 | Kelola laporan: ubah status + balas TD-2612-0417 | Laporan berpindah tab status | F-11 |
| 11 | Buka Jejak perubahan publik | Perubahan realisasi dan progres yang baru dibuat ada di paling atas | F-15 |
| 12 | Masuk sebagai pengawas | Dasbor pengawas: peringkat, peta skor desa, alarm semua desa, tanpa tombol ubah | F-07, F-12, F-17 |

## 7. Design Direction

- **Principles:** Hangat dan terbuka, angka besar mudah dibaca, satu aksi menonjol per layar (Lapor), alarm terlihat tanpa menakutkan, kartu putih radius besar, flat.
- **References:** `docs/design/REFERENCES.md` (R-01); nilai visual di `docs/DESIGN.md` (V1 Hangat, FIXED).
- **Constraints:** Web responsif (publik 360–1920, internal 360/1024/1440); bahasa Indonesia; tanpa template; foto Unsplash dengan kredit; ikon Lucide.

## 8. Out of Scope

- Pendaftaran akun mandiri, lupa kata sandi, kelola pengguna lewat UI.
- Kirim WhatsApp/email sungguhan untuk kabar status tiket (nomor hanya disimpan).
- Integrasi Siskeudes / OM-SPAN dan data desa sungguhan.
- Multi-bahasa, aplikasi mobile native.
- Ekspor laporan PDF/Excel.

---

## 9. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-PRD-1 | Kapan Ringkasan AI (F-18) mulai dikerjakan, dan apakah ikut video demo bila sempat selesai? | No | Open | Keputusan sementara user: ditunda, tetap akan dibuat |
