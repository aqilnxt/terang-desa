# 03 — SRS — Terang Desa

> Software Requirements Specification. Menjawab: **bagaimana sistem harus berperilaku**, terukur dan bisa dites.
> Pemilik tunggal: role, aturan validasi (nilai), business rules, NFR, platform yang didukung.
> Bukan tempat untuk: prioritas produk (→ PRD), cara implementasi (→ TDD), teks UI (→ UI-UX).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.4 |
| Updated | 2026-12-11 |
| Derived from | PRD 1.0, DESIGN 3.3 |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-10 | RULE-02 diperjelas: kelengkapan dihitung dari proyek + pos non-proyek; isian wajib ditambah pelaksana (proyek) dan keterangan (pos) |
| 1.2 | 2026-12-10 | FR-06: keterangan maks 1000 karakter, maks 3 foto per laporan (keputusan user, Q-SRS-1 bagian laporan) |
| 1.3 | 2026-12-10 | FR-14 pilihan bidang (Q-SRS-2 Closed); FR-15 foto 1–5 + catatan wajib 20–1000 (Q-SRS-1 Closed), keputusan user |
| 1.4 | 2026-12-11 | FR-25 AC2: kredit foto cukup menyebut sumber Unsplash, tanpa kredit per fotografer (keputusan user) |

---

## 1. Introduction

- **Purpose:** Menetapkan perilaku Terang Desa yang bisa dites untuk semua fitur PRD §3.

| Term | Definition |
|---|---|
| APBDes | Anggaran Pendapatan dan Belanja Desa satu tahun anggaran |
| Bidang | Lima bidang belanja desa (Penyelenggaraan Pemerintahan, Pelaksanaan Pembangunan, Pembinaan Kemasyarakatan, Pemberdayaan Masyarakat, Penanggulangan Bencana/Darurat/Mendesak) |
| Pos anggaran | Baris belanja di bawah satu bidang, punya anggaran dan realisasi |
| Proyek | Kegiatan fisik/non-fisik yang terhubung ke satu pos anggaran, punya lokasi, jadwal, dan progres fisik |
| Dana terpakai | Realisasi pos proyek dibagi anggaran pos, dalam persen |
| Progres fisik | Persentase pekerjaan di lapangan (0–100) yang dicatat admin saat update progres |
| Alarm | Tanda otomatis pada proyek yang memenuhi RULE-01 |
| Tiket | Nomor unik laporan warga (RULE-03) |
| Jejak perubahan | Catatan publik yang tidak bisa diubah atau dihapus untuk setiap perubahan data (RULE-08) |
| Wilayah | Kecamatan yang diawasi satu akun pengawas |
| Hari ini | Tanggal server di zona Asia/Jakarta |

## 2. Roles

| Role | Description |
|---|---|
| `warga` | Pengunjung publik tanpa login: melihat data publik, melapor, melacak tiket |
| `admin_desa` | Perangkat desa yang login: mengelola anggaran, proyek, progres, dan laporan desanya sendiri |
| `pengawas` | BPD / kecamatan / pendamping desa yang login: membaca data semua desa di wilayahnya, tanpa mengubah apa pun |

### 2.1 Permission Matrix

| Action / Resource | warga | admin_desa | pengawas |
|---|---|---|---|
| Lihat portal, halaman desa, proyek, jejak, tentang | ✓ | ✓ | ✓ |
| Kirim laporan, lacak tiket | ✓ | ✓ | ✓ |
| Dasbor admin desa | — | ✓ (desa sendiri) | — |
| Tambah/ubah/hapus pos anggaran, ubah realisasi | — | ✓ (desa sendiri) | — |
| Tambah/ubah proyek, update progres, QR | — | ✓ (desa sendiri) | — |
| Lihat detail laporan + identitas pelapor | — | ✓ (desa sendiri) | nama saja, tanpa nomor WhatsApp |
| Ubah status / balas laporan | — | ✓ (desa sendiri) | — |
| Ringkasan AI laporan | — | ✓ (desa sendiri) | — |
| Dasbor pengawas | — | — | ✓ (wilayah sendiri) |

## 3. Functional Requirements

### FR-01 — Beranda portal

- **Source:** US-01 (F-01)
- **Roles:** `warga`, `admin_desa`, `pengawas`
- **Priority:** Must
- **Description:** The system shall menampilkan beranda berisi cara kerja, maksimal 2 proyek beralarm dari semua desa, dan peringkat desa menurut skor transparansi.
- **Behavior:**
  1. Proyek "Perlu diperhatikan" = proyek beralarm (RULE-01), urut selisih dana vs fisik terbesar, maksimal 2.
  2. Peringkat desa urut skor (RULE-02) tertinggi ke terendah, menampilkan skor, tingkat, belanja, serapan, alarm aktif.
- **Business rules:** RULE-01, RULE-02
- **Acceptance Criteria:**
  - Given 3 desa seed, when beranda dibuka, then Mekarjaya 88, Sukamaju 72, Sidoluhur 54 tampil berurutan.
  - Given tidak ada proyek beralarm, when beranda dibuka, then bagian Perlu diperhatikan disembunyikan.

### FR-02 — Ringkasan APBDes desa

- **Source:** US-02 (F-02)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menampilkan untuk satu desa dan tahun anggaran berjalan: pendapatan, belanja, serapan, uang yang sudah dipakai, sisa anggaran, rata-rata progres fisik, realisasi per bidang, proyek beralarm, skor dan rinciannya.
- **Behavior:**
  1. Serapan = total realisasi ÷ total belanja × 100, dibulatkan ke bawah.
  2. Sisa anggaran = total belanja − total realisasi.
  3. Rata-rata progres fisik = rata-rata progres fisik semua proyek desa, dibulatkan ke bawah.
- **Acceptance Criteria:**
  - Given seed Sukamaju, when halaman desa dibuka, then belanja Rp1.318.000.000, serapan 64%, skor 72 tampil.
  - Given slug desa tidak ada, when dibuka, then sistem menampilkan halaman tidak ditemukan.

### FR-03 — Daftar proyek

- **Source:** US-03 (F-03)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menampilkan proyek satu desa dengan filter status (Semua, Alarm, Berjalan, Selesai) beserta jumlahnya, dan pencarian nama atau lokasi.
- **Input & Validation:**
  - `q`: opsional, string, 0–100 karakter, tidak peka huruf besar
  - `status`: opsional, salah satu `semua`, `alarm`, `berjalan`, `selesai`
- **Behavior:**
  1. Urutan: proyek beralarm dulu, lalu berjalan, lalu selesai.
  2. Status proyek: `selesai` bila progres fisik 100; selain itu `berjalan`; `alarm` adalah tanda tambahan (RULE-01).
- **Acceptance Criteria:**
  - Given filter Alarm di Sukamaju, when diterapkan, then hanya Rabat beton dan Lampu jalan tampil.
  - Given pencarian tanpa hasil, when dicari, then state kosong tampil.

### FR-04 — Detail proyek

- **Source:** US-03 (F-03)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menampilkan anggaran, dana terpakai, progres fisik, target selesai, keterlambatan, penjelasan alarm, jadwal, riwayat progres berfoto, info proyek (sumber dana, mulai, update terakhir, kode papan), dan laporan warga terkait (nomor tiket + status, tanpa identitas pelapor).
- **Behavior:**
  1. Keterlambatan = hari ini − target selesai (hari), hanya bila progres < 100.
  2. Riwayat progres urut terbaru.
- **Business rules:** RULE-01, RULE-07, RULE-10
- **Acceptance Criteria:**
  - Given Rabat beton pada 8 Des 2026, when dibuka, then dana 85%, fisik 25%, "lewat 8 hari", selisih 60 poin tampil.
  - Given id proyek tidak ada, when dibuka, then halaman tidak ditemukan tampil.

### FR-05 — Peta proyek

- **Source:** US-04 (F-04)
- **Roles:** semua
- **Priority:** Should
- **Description:** The system shall menampilkan pin tiap proyek di peta OpenStreetMap menurut titik lokasinya, dibedakan Alarm / Berjalan / Selesai, dengan popup ringkas (nama, dana, fisik, anggaran, tautan detail).
- **Behavior:**
  1. Filter status FR-03 juga menyaring pin.
  2. Proyek tanpa titik lokasi tidak punya pin tetapi tetap ada di daftar.
- **Acceptance Criteria:**
  - Given 5 proyek bertitik, when peta dibuka, then 5 pin tampil dengan 2 pin alarm.
  - Given ubin peta gagal dimuat, when halaman dibuka, then daftar tetap bisa dipakai.

### FR-06 — Kirim laporan

- **Source:** US-05 (F-05)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menerima laporan tanpa login dan langsung memberi nomor tiket (RULE-03).
- **Input & Validation:**
  - `proyek_id`: opsional, uuid proyek yang ada; terisi otomatis bila dibuka dari detail proyek atau QR
  - `kategori`: wajib, salah satu `pekerjaan_mangkrak`, `barang_tidak_sesuai`, `lainnya`
  - `keterangan`: wajib, string, minimal 20 karakter, maksimal 1000 karakter
  - `foto`: opsional, JPG/PNG, maksimal 5 MB per foto, maksimal 3 foto
  - `lokasi`: wajib, titik (lat, lng) di dalam peta; default = titik proyek terkait
  - `nama`: opsional, string, 2–80 karakter
  - `whatsapp`: opsional, nomor seluler Indonesia diawali `08` atau `628`, 10–15 digit
- **Behavior:**
  1. Validasi semua isian; bila gagal, kembalikan semua isian yang salah sekaligus.
  2. Simpan laporan dengan status `diterima`, buat nomor tiket, kembalikan nomor tiket.
- **Business rules:** RULE-03, RULE-04, RULE-06, RULE-10
- **Acceptance Criteria:**
  - Given isian valid tanpa nama, when dikirim, then laporan tersimpan anonim dan nomor tiket format TD-YYMM-NNNN tampil.
  - Given keterangan 12 karakter dan foto 7,2 MB, when dikirim, then dua error isian dikembalikan dan tidak ada laporan tersimpan.

### FR-07 — Batas kirim laporan

- **Source:** US-05 (F-05)
- **Roles:** `warga`
- **Priority:** Must
- **Description:** The system shall menolak laporan ke-6 dan seterusnya dari perangkat/IP yang sama dalam 60 menit terakhir (RULE-06).
- **Acceptance Criteria:**
  - Given 5 laporan dalam 60 menit dari IP yang sama, when laporan ke-6 dikirim, then ditolak dengan kode `RATE_LIMITED`.
  - Given 61 menit setelah laporan pertama, when kirim lagi, then diterima.

### FR-08 — Lacak tiket

- **Source:** US-06 (F-06)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menampilkan untuk satu nomor tiket: kategori, tanggal kirim, proyek terkait, status dan tanggal tiap langkah, langkah berikutnya, balasan perangkat desa, keterangan, kategori, lokasi, status pelapor (anonim atau bernama), dan foto laporan.
- **Input & Validation:**
  - `tiket`: wajib, format RULE-03, huruf besar/kecil diterima
- **Business rules:** RULE-03, RULE-04, RULE-10
- **Acceptance Criteria:**
  - Given TD-2612-0417, when dilacak, then status Ditanggapi dengan balasan Sudarto 3 Des 2026 tampil.
  - Given TD-2612-9999, when dilacak, then state tidak ditemukan tampil.

### FR-09 — Masuk

- **Source:** US-07, US-08 (F-07)
- **Roles:** `admin_desa`, `pengawas`
- **Priority:** Must
- **Description:** The system shall mengautentikasi dengan email dan kata sandi lalu mengarahkan sesuai peran: `admin_desa` ke dasbor admin, `pengawas` ke dasbor pengawas.
- **Input & Validation:**
  - `email`: wajib, format email
  - `password`: wajib, 8–72 karakter
- **Behavior:**
  1. Gagal karena email atau kata sandi salah → satu pesan umum tanpa menyebut isian mana yang salah.
- **Business rules:** RULE-05
- **Acceptance Criteria:**
  - Given akun admin Sukamaju valid, when masuk, then dasbor admin Sukamaju terbuka.
  - Given kata sandi salah, when masuk, then pesan gagal umum tampil dan sesi tidak dibuat.

### FR-10 — Kunci akun

- **Source:** US-07, US-08 (F-07)
- **Roles:** `admin_desa`, `pengawas`
- **Priority:** Must
- **Description:** The system shall mengunci akun 15 menit setelah 5 kali gagal masuk berturut-turut (RULE-05).
- **Acceptance Criteria:**
  - Given 5 kali gagal, when mencoba ke-6 dengan kata sandi benar, then ditolak dengan kode `ACCOUNT_LOCKED`.
  - Given 15 menit berlalu, when masuk dengan kata sandi benar, then berhasil dan hitungan gagal direset.

### FR-11 — Akses per peran dan keluar

- **Source:** US-07, US-08 (F-07)
- **Roles:** `admin_desa`, `pengawas`
- **Priority:** Must
- **Description:** The system shall menolak akses area internal tanpa sesi dan menolak aksi di luar Permission Matrix §2.1; keluar mengakhiri sesi.
- **Business rules:** RULE-11, RULE-12
- **Acceptance Criteria:**
  - Given tanpa sesi, when membuka area admin, then diarahkan ke halaman masuk.
  - Given admin Sukamaju, when mengubah data Mekarjaya, then ditolak `FORBIDDEN`.

### FR-12 — Dasbor admin desa

- **Source:** US-09 (F-08)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall menampilkan untuk desa admin: ringkasan alarm (jumlah + nama proyek), angka serapan, grafik serapan bulanan, laporan baru (status `diterima`), proyek berjalan dengan target terdekat, dan tabel proyek ringkas.
- **Business rules:** RULE-01, RULE-11
- **Acceptance Criteria:**
  - Given admin Sukamaju, when dasbor dibuka, then banner menyebut 2 alarm: Rabat beton dan Lampu jalan.
  - Given tidak ada laporan baru, when dibuka, then bagian laporan menampilkan state kosong.

### FR-13 — Kelola pos anggaran

- **Source:** US-10 (F-09)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall menampilkan tabel bidang → pos untuk tahun berjalan, dan mengizinkan tambah pos, ubah anggaran/realisasi pos, serta hapus pos.
- **Input & Validation:**
  - `bidang_id`: wajib, salah satu 5 bidang
  - `nama`: wajib, 3–120 karakter
  - `keterangan`: opsional, maksimal 200 karakter
  - `anggaran`: wajib, rupiah bulat, 0–100.000.000.000
  - `realisasi`: wajib, rupiah bulat, 0 ≤ realisasi ≤ anggaran
- **Behavior:**
  1. Setiap tambah, ubah, hapus dicatat di jejak (RULE-08).
  2. Hapus pos yang terhubung ke proyek ditolak.
- **Business rules:** RULE-07, RULE-08, RULE-11
- **Acceptance Criteria:**
  - Given realisasi Rabat beton diubah 120.000.000 → 157.250.000, when disimpan, then dana terpakai proyek jadi 85% dan jejak baru tercatat.
  - Given realisasi melebihi anggaran, when disimpan, then error isian `realisasi`.

### FR-14 — Kelola proyek

- **Source:** US-11 (F-10)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall menampilkan tabel proyek (status, dana, fisik, update terakhir) dan mengizinkan tambah/ubah proyek.
- **Input & Validation:**
  - `nama`: wajib, 3–120 karakter
  - `bidang_id`: wajib, salah satu dari 5 bidang APBDes, bawaan Bidang 2 Pelaksanaan Pembangunan Desa (pos anggaran proyek dibuat di bidang ini)
  - `lokasi`: wajib, 3–160 karakter
  - `titik`: opsional, lat/lng
  - `anggaran`: wajib, rupiah bulat > 0
  - `tanggal_mulai`: wajib, tanggal
  - `target_selesai`: wajib, tanggal ≥ tanggal_mulai
  - `pelaksana`: opsional, maksimal 120 karakter
- **Behavior:**
  1. Proyek baru membuat satu pos anggaran terhubung dengan realisasi 0 dan kode papan unik per desa.
  2. Update terakhir > 30 hari ditandai di tabel.
- **Business rules:** RULE-07, RULE-08, RULE-11
- **Acceptance Criteria:**
  - Given isian valid, when proyek ditambah, then proyek, pos, dan jejak tercatat.
  - Given target sebelum tanggal mulai, when disimpan, then error isian `target_selesai`.

### FR-15 — Update progres

- **Source:** US-11 (F-10)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall mencatat progres fisik baru, foto bukti, dan catatan untuk satu proyek; dana terpakai hanya ditampilkan, tidak bisa diubah di sini.
- **Input & Validation:**
  - `progres`: wajib, bilangan bulat 0–100
  - `foto`: wajib 1–5 foto, JPG/PNG, maksimal 5 MB per foto
  - `catatan`: wajib, 20–1000 karakter (bukti tertulis untuk warga)
- **Behavior:**
  1. Simpan entri riwayat progres bertanggal; update terakhir proyek = waktu simpan.
  2. Perubahan progres dicatat di jejak (RULE-08); alarm dihitung ulang.
- **Business rules:** RULE-01, RULE-07, RULE-08
- **Acceptance Criteria:**
  - Given progres 25 → 40 dengan 1 foto, when disimpan, then riwayat baru, toast sukses, jejak "+15 poin".
  - Given tanpa foto, when disimpan, then error isian `foto`.

### FR-16 — QR papan proyek

- **Source:** US-15 (F-14)
- **Roles:** `admin_desa`
- **Priority:** Should
- **Description:** The system shall membuat QR yang berisi URL detail proyek, menampilkannya bersama nama dan kode papan, dan menyediakan unduh PNG serta cetak.
- **Acceptance Criteria:**
  - Given proyek Rabat beton, when QR dipindai, then halaman detail proyek terbuka.
  - Given proyek milik desa lain, when QR diminta, then ditolak `FORBIDDEN`.

### FR-17 — Daftar dan detail laporan (admin)

- **Source:** US-12 (F-11)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall menampilkan laporan desa admin per tab status (Diterima, Ditinjau, Ditanggapi, Selesai) dengan jumlah per tab, filter kategori, dan detail (proyek, kategori, lokasi, pelapor, keterangan persis seperti yang dilihat warga, foto).
- **Acceptance Criteria:**
  - Given tab Ditinjau, when dibuka, then TD-2612-0417 tampil.
  - Given tab tanpa laporan, when dibuka, then state kosong tampil.

### FR-18 — Ubah status dan balas laporan

- **Source:** US-12 (F-11)
- **Roles:** `admin_desa`
- **Priority:** Must
- **Description:** The system shall mengizinkan admin memindahkan status maju sesuai RULE-04 dan menulis balasan yang tampil di lacak tiket.
- **Input & Validation:**
  - `status`: wajib, status sesudah status sekarang
  - `balasan`: wajib bila status baru `ditanggapi` atau `selesai`, 10–1000 karakter
- **Business rules:** RULE-04, RULE-08, RULE-11
- **Acceptance Criteria:**
  - Given TD-2612-0417 Ditinjau, when diubah ke Ditanggapi dengan balasan, then lacak tiket menampilkan balasan dan jejak tercatat.
  - Given status mundur, when disimpan, then ditolak `INVALID_TRANSITION`.

### FR-19 — Dasbor pengawas

- **Source:** US-13 (F-12)
- **Roles:** `pengawas`
- **Priority:** Must
- **Description:** The system shall menampilkan untuk wilayah pengawas: total belanja dan serapan wilayah, peringkat dan perbandingan skor desa, peta skor desa, daftar proyek beralarm dan laporan semua desa, tanpa satu pun aksi ubah.
- **Business rules:** RULE-02, RULE-12
- **Acceptance Criteria:**
  - Given pengawas Mekarsari, when dasbor dibuka, then 3 desa dan 5 alarm aktif (Sukamaju 2, Sidoluhur 3) tampil.
  - Given pengawas memanggil endpoint ubah, when dikirim, then ditolak `FORBIDDEN`.

### FR-20 — Alarm kejanggalan

- **Source:** US-14 (F-13)
- **Roles:** semua
- **Priority:** Must
- **Description:** The system shall menghitung alarm tiap proyek menurut RULE-01 setiap kali data proyek dibaca, dan menampilkan alasan alarm (selisih poin, keterlambatan, hari tanpa update).
- **Business rules:** RULE-01
- **Acceptance Criteria:**
  - Given dana 85% dan fisik 25%, when dihitung, then alarm dengan alasan "selisih 60 poin".
  - Given dana 60% dan fisik 55%, target belum lewat, update 13 hari lalu, when dihitung, then tanpa alarm.

### FR-21 — Jejak perubahan

- **Source:** US-16 (F-15)
- **Roles:** semua (baca), sistem (tulis)
- **Priority:** Should
- **Description:** The system shall mencatat setiap perubahan menurut RULE-08 dan menampilkannya per desa, urut terbaru, dikelompokkan per bulan, dengan filter jenis (Semua, Anggaran, Proyek, Laporan), pencarian nama objek atau pelaku, dan halaman 20 catatan.
- **Behavior:**
  1. Tiap catatan: waktu, pelaku (nama + jabatan), aksi, objek, nilai lama, nilai baru, selisih, status alarm objek saat ini.
- **Business rules:** RULE-08, RULE-09, RULE-10
- **Acceptance Criteria:**
  - Given realisasi diubah, when jejak dibuka, then catatan baru ada di paling atas dengan selisih.
  - Given siapa pun, when mencoba mengubah/menghapus catatan jejak, then ditolak.

### FR-22 — Slider foto sebelum-sesudah

- **Source:** US-17 (F-16)
- **Roles:** semua
- **Priority:** Should
- **Description:** The system shall membandingkan foto progres pertama ("Sebelum") dan foto progres terbaru ("Sesudah") proyek dengan tanggalnya, bisa digeser dengan sentuh, mouse, dan keyboard.
- **Acceptance Criteria:**
  - Given proyek dengan ≥ 2 entri berfoto, when detail dibuka, then slider tampil dengan dua tanggal.
  - Given proyek dengan < 2 entri berfoto, when dibuka, then slider disembunyikan.

### FR-23 — Skor transparansi

- **Source:** US-18 (F-17)
- **Roles:** semua
- **Priority:** Should
- **Description:** The system shall menghitung skor tiap desa dan tiga komponennya menurut RULE-02, serta peringkat desa dalam wilayah.
- **Business rules:** RULE-02
- **Acceptance Criteria:**
  - Given komponen 90, 60, 66, when dihitung, then skor 72, tingkat Sedang.
  - Given desa tanpa laporan, when dihitung, then komponen tindak lanjut = 100.

### FR-24 — Ringkasan AI laporan

- **Source:** US-19 (F-18)
- **Roles:** `admin_desa`
- **Priority:** Could
- **Description:** The system shall membuat ringkasan 1–3 kalimat dari satu laporan dan data proyeknya atas permintaan admin, dengan menyebut sumbernya; bila layanan AI gagal, tampilkan ringkasan tersimpan atau pesan tidak tersedia.
- **Business rules:** RULE-10
- **Acceptance Criteria:**
  - Given TD-2612-0417, when ringkasan diminta, then teks ringkas dengan sumber "TD-2612-0417 dan data proyek" tampil.
  - Given layanan AI gagal, when diminta, then pesan tidak tersedia tampil dan laporan tetap bisa diproses.

### FR-25 — Halaman tentang

- **Source:** US-20 (F-19)
- **Roles:** semua
- **Priority:** Should
- **Description:** The system shall menampilkan apa itu Terang Desa, pengelola dan kontak, kebijakan privasi (data apa yang disimpan, siapa yang melihat), serta sumber foto dan sumber data.
- **Acceptance Criteria:**
  - Given footer, when Kebijakan privasi diklik, then halaman tentang terbuka di bagian kebijakan privasi.
  - Given foto Unsplash dipakai, when halaman dibuka, then sumber foto (Unsplash) tercantum.

## 4. Non-Functional Requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Compatibility | Browser yang didukung | Chrome, Edge, Firefox, Safari versi terbaru; Chrome Android dan Safari iOS terbaru |
| NFR-02 | Compatibility | Responsif | Halaman publik 360–1920 px, area internal 360–1440 px tanpa scroll horizontal |
| NFR-03 | Performance | Halaman publik dimuat | LCP < 3 s di koneksi 4G untuk beranda, halaman desa, detail proyek |
| NFR-04 | Performance | Respons API baca | p95 < 800 ms dengan seed 3 desa |
| NFR-05 | Security | Kata sandi | Di-hash oleh penyedia autentikasi; tidak pernah dikirim balik |
| NFR-06 | Security | Akses data | Setiap tulis dicek peran dan desa di server; aturan baris di database untuk tabel internal |
| NFR-07 | Security | Transport | HTTPS di lingkungan demo |
| NFR-08 | Privacy | Data pelapor | Nama dan nomor WhatsApp tidak muncul di respons publik, jejak, atau log |
| NFR-09 | Accessibility | Kontras dan keyboard | Teks lolos WCAG 2.2 AA sesuai DESIGN.md; alur utama bisa dengan keyboard; fokus terlihat |
| NFR-10 | Reliability | Unggah foto gagal | Isian lain tidak hilang; pengguna bisa mengulang unggah |
| NFR-11 | Localization | Bahasa dan zona waktu | UI berbahasa Indonesia; tanggal ditampilkan zona Asia/Jakarta, format "8 Des 2026" |

## 5. Business Rules

| ID | Rule | Used by |
|---|---|---|
| RULE-01 | Proyek ber-**alarm** bila progres fisik < 100 dan minimal satu benar: (a) dana terpakai − progres fisik > 30 poin; (b) hari ini > target selesai; (c) hari ini − update terakhir > 30 hari. Proyek selesai (fisik 100) tidak pernah alarm | FR-01, FR-04, FR-12, FR-15, FR-20 |
| RULE-02 | **Skor transparansi** desa = rata-rata tiga komponen, dibulatkan ke bawah: Kelengkapan data = % proyek dan pos non-proyek yang isiannya lengkap (proyek: titik lokasi, anggaran, tanggal mulai, target, pelaksana, ≥ 1 foto progres; pos non-proyek: anggaran, realisasi, keterangan; pos milik proyek dinilai lewat proyeknya); Kebaruan update = % proyek tahun berjalan yang di-update dalam 30 hari terakhir; Tindak lanjut laporan = % laporan berstatus Ditanggapi atau Selesai (tanpa laporan = 100). Tiap komponen dibulatkan ke bawah. Tingkat: Tinggi ≥ 80, Sedang 60–79, Rendah < 60 | FR-01, FR-19, FR-23 |
| RULE-03 | **Nomor tiket** = `TD-YYMM-NNNN`: YY dua digit tahun, MM bulan kirim (Asia/Jakarta), NNNN urutan 4 digit yang reset tiap bulan, unik di seluruh sistem | FR-06, FR-08 |
| RULE-04 | **Status laporan** hanya maju: Diterima → Ditinjau → Ditanggapi → Selesai (boleh melompat maju, tidak boleh mundur); tiap langkah menyimpan tanggalnya | FR-06, FR-08, FR-18 |
| RULE-05 | **Kunci akun**: 5 gagal masuk berturut-turut → akun terkunci 15 menit; masuk berhasil mereset hitungan | FR-09, FR-10 |
| RULE-06 | **Batas laporan**: maksimal 5 laporan per IP (disimpan sebagai hash) dalam 60 menit bergulir, tanpa CAPTCHA | FR-07 |
| RULE-07 | **Satu pemilik angka**: dana terpakai proyek = realisasi pos anggaran proyek; realisasi hanya diubah di kelola anggaran (FR-13), form update progres hanya menampilkannya | FR-04, FR-13, FR-14, FR-15 |
| RULE-08 | **Dicatat di jejak**: tambah/ubah/hapus pos anggaran dan realisasi, tambah/ubah proyek, update progres fisik, perubahan status laporan. Login, keluar, dan aksi baca tidak dicatat | FR-13, FR-14, FR-15, FR-18, FR-21 |
| RULE-09 | Catatan jejak tidak bisa diubah atau dihapus oleh peran mana pun | FR-21 |
| RULE-10 | **Privasi pelapor**: nama dan nomor WhatsApp hanya untuk admin desa terkait; pengawas melihat nama tanpa nomor; publik dan jejak hanya melihat "Pelapor anonim" atau "Pelapor bernama" tanpa nama. Nomor WhatsApp hanya disimpan, tidak dipakai mengirim pesan | FR-04, FR-06, FR-08, FR-21, FR-24 |
| RULE-11 | Admin desa hanya membaca dan mengubah data desanya sendiri di area internal | FR-11 s.d. FR-18 |
| RULE-12 | Pengawas hanya membaca data desa di wilayahnya dan tidak punya aksi ubah apa pun | FR-11, FR-19 |

## 6. Data Entities

| Entity | Description | Key attributes | Relations |
|---|---|---|---|
| Wilayah | Kecamatan | nama, kabupaten | punya banyak Desa |
| Desa | Desa yang dipantau | nama, slug, inisial | milik Wilayah; punya APBDes, Proyek, Laporan, Jejak |
| Pengguna | Akun internal | nama, jabatan, email, peran, desa (admin), wilayah (pengawas), gagal masuk, terkunci sampai | milik Desa atau Wilayah |
| APBDes | Anggaran satu desa satu tahun | tahun, pendapatan | milik Desa; punya Pos anggaran |
| Bidang | Lima bidang belanja | kode, nama | punya Pos anggaran |
| Pos anggaran | Baris belanja | nama, keterangan, anggaran, realisasi | milik APBDes + Bidang; opsional satu Proyek |
| Proyek | Kegiatan | nama, lokasi, titik, tanggal mulai, target, pelaksana, kode papan, progres fisik, update terakhir | milik Desa; satu Pos anggaran; punya Progres, Laporan |
| Progres | Entri update progres | progres, catatan, waktu, pembuat | milik Proyek; punya Foto |
| Foto | Berkas gambar | path, tipe, ukuran | milik Progres atau Laporan |
| Laporan | Laporan warga | tiket, kategori, keterangan, lokasi, nama, whatsapp, status, tanggal tiap status, balasan, ringkasan AI | milik Desa; opsional Proyek; punya Foto |
| Jejak | Catatan perubahan | waktu, pelaku, aksi, jenis objek, objek, nilai lama, nilai baru | milik Desa |
| Batas laporan | Hitungan kirim per IP | hash IP, waktu | — |

---

## 7. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-SRS-1 | Batas maksimal: jumlah foto per laporan dan per update progres, panjang keterangan laporan dan catatan progres? | No | Closed | Keputusan user 2026-12-10: laporan 3 foto + keterangan maks 1000 (FR-06); update progres 1–5 foto + catatan wajib 20–1000 mengikuti kanvas S-11b (FR-15) |
| Q-SRS-2 | Apakah form Tambah proyek (S-11a) punya pilihan bidang, atau pos proyek selalu di Bidang 2 Pelaksanaan Pembangunan? | No | Closed | Keputusan user 2026-12-10: ada pilihan bidang, bawaan Bidang 2, mengikuti kanvas S-11a (FR-14) |
