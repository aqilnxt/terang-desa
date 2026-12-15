# 01 — BRD — Terang Desa

> Business Requirements Document. Menjawab: **kenapa** project ini ada, **apa ukuran suksesnya**, dan **kapan** harus selesai.
> Pemilik tunggal: tujuan, scope bisnis, timeline & deadline.
> Bukan tempat untuk: fitur (→ PRD), requirement sistem (→ SRS), keputusan teknis (→ TDD).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.1 |
| Updated | 2026-12-15 |
| Derived from | PROMPT-AWAL 1.0, DESIGN 3.3, 99-LOMBA 1.0 |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-10 | Initial draft |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-15 | Peran tim diisi, Q-BRD-1 Closed (keputusan user) |

---

## 1. Background & Problem

- **Context:** Setiap desa mengelola Dana Desa lewat APBDes dan wajib membuka informasinya ke warga. Di lapangan informasi itu biasanya hanya ada di papan proyek, baliho APBDes, atau dokumen di balai desa.
- **Core problem:** Warga sulit tahu ke mana uang desa dipakai, sejauh mana proyek berjalan, dan ke mana harus melapor kalau ada yang janggal. Pengawas (BPD, kecamatan, pendamping desa) juga harus mengumpulkan data dari banyak desa secara manual.
- **Affected:** Warga desa, perangkat desa (admin) yang wajib transparan, pengawas wilayah.
- **Impact:** Kejanggalan seperti dana sudah banyak terpakai tetapi pekerjaan fisik belum jalan baru ketahuan terlambat, laporan warga tidak tercatat dan tidak ada tindak lanjut yang bisa dilacak, dan kepercayaan warga ke pemerintah desa turun.

## 2. Objectives

| ID | Objective | Metric | Target |
|---|---|---|---|
| BR-01 | Warga bisa melihat ke mana dana desa dipakai tanpa login | Bagian APBDes (pendapatan, belanja, realisasi per bidang) dan proyek yang tampil publik per desa | 3 desa seed, 100% bidang dan proyek tampil |
| BR-02 | Kejanggalan proyek ketahuan otomatis, bukan menunggu laporan | Proyek yang memenuhi aturan alarm (SRS) ditandai alarm di semua layar terkait | 100% proyek yang memenuhi aturan ditandai saat halaman dimuat |
| BR-03 | Warga bisa melapor dan melacak tindak lanjutnya | Laporan terkirim tanpa akun dan langsung mendapat nomor tiket; status bisa dilacak | Alur lapor selesai ≤ 3 menit di HP; 100% laporan punya nomor tiket |
| BR-04 | Perangkat desa mudah memperbarui data dan setiap perubahan tercatat terbuka | Update progres + foto bukti; perubahan masuk jejak perubahan publik | Update progres ≤ 2 menit; 100% perubahan angka tercatat di jejak |
| BR-05 | Pengawas memantau semua desa di wilayahnya tanpa bisa mengubah data | Dasbor pengawas berisi skor, alarm, dan laporan semua desa wilayahnya | 3 desa Kecamatan Mekarsari tampil; 0 aksi ubah tersedia untuk pengawas |
| BR-06 | Lolos penyisihan Web App Techcomfest 2027 | Karya terkumpul tepat waktu dan demo berjalan | Submit 2026-12-18 23:59 WIB; Demo Script PRD §6 jalan tanpa error |

## 3. Current vs Target Process

| | Current (As-Is) | Target (To-Be) |
|---|---|---|
| Melihat anggaran | Baliho APBDes setahun sekali atau minta dokumen ke balai desa | Halaman publik per desa: ringkasan APBDes, realisasi per bidang, skor transparansi |
| Memantau proyek | Melihat langsung ke lokasi; papan proyek hanya berisi nilai anggaran | Detail proyek dengan dana terpakai vs progres fisik, timeline foto, sebelum-sesudah; QR di papan proyek membuka halaman ini |
| Menemukan kejanggalan | Bergantung pada warga yang curiga | Alarm otomatis saat dana jauh di atas progres fisik, lewat target, atau lama tanpa update |
| Melapor | Lewat mulut ke perangkat desa, tidak ada bukti dan tidak bisa dilacak | Form lapor dengan foto dan lokasi, boleh anonim, nomor tiket, status bisa dilacak |
| Pengawasan | Pengawas mengumpulkan data per desa secara manual | Dasbor pengawas baca-saja untuk semua desa di wilayahnya |
| Pain point | Informasi tertutup, perubahan angka tidak terlihat | solved by jejak perubahan publik yang tidak bisa diubah atau dihapus |

## 4. Solution Concept

- **Solution:** Web app transparansi Dana Desa untuk banyak desa dalam satu kecamatan. Warga membuka portal, memilih desa, melihat APBDes dan proyek, lalu melapor bila ada yang janggal. Perangkat desa mengelola anggaran, proyek, progres, dan laporan. Pengawas memantau semua desa tanpa bisa mengubah data.
- **Existing alternatives:** Baliho dan papan informasi APBDes, situs profil desa yang hanya memuat berita, kanal pengaduan umum yang tidak terhubung ke data proyek.
- **Differentiators:**
  - Alarm kejanggalan otomatis dari data dana vs progres fisik vs jadwal.
  - QR di papan proyek yang langsung membuka detail proyek dan tombol lapor.
  - Jejak perubahan publik: setiap angka yang diubah terlihat siapa, kapan, dari berapa ke berapa.
  - Skor transparansi antar desa yang bisa dibandingkan.
  - Laporan warga terhubung ke proyeknya dan bisa dilacak sampai selesai.

## 5. Scope

### 5.1 In Scope

- Portal multi-desa dengan peringkat skor transparansi (seed 3 desa di 1 kecamatan).
- Halaman publik desa: ringkasan APBDes, realisasi per bidang, skor, alarm aktif.
- Daftar proyek + peta, detail proyek dengan timeline foto dan slider sebelum-sesudah.
- Lapor warga (boleh anonim) + nomor tiket + lacak tiket.
- Jejak perubahan publik per desa.
- Area admin desa: dasbor, kelola anggaran, kelola proyek + update progres + QR papan proyek, kelola laporan.
- Dasbor pengawas baca-saja per wilayah.
- Halaman tentang, pengelola, kebijakan privasi, dan kredit.
- Ringkasan AI laporan sebagai fitur Could yang dikerjakan setelah fitur Must dan Should selesai.

### 5.2 Out of Scope

- Pendaftaran akun mandiri dan lupa kata sandi (akun dibuat lewat seed).
- Pengiriman WhatsApp atau email sungguhan untuk kabar status tiket.
- Integrasi dengan sistem resmi pemerintah (Siskeudes, OM-SPAN) dan data desa sungguhan.
- Aplikasi mobile native; cukup web responsif.
- Multi-bahasa; semua UI berbahasa Indonesia.

## 6. Team & Roles

Tim **freelabs.id** (3 orang).

| Name | Role | Responsibility |
|---|---|---|
| Laode Aqila Rafif Alkhumaini | Team Leader | — |
| Alan Mifza Ibrahim | Frontend Developer | — |
| Arfa Ghazi Amr Arumi | UI/UX Designer | — |

## 7. Timeline

- **Deadline:** 2026-12-18 (23:59 WIB, sama dengan 99-LOMBA §1 Final submission)

| Milestone | Target date | Deliverable |
|---|---|---|
| Docs approved | 2026-12-11 | 01–06 Approved |
| MVP working | 2026-12-14 | Must features |
| Feature freeze | 2026-12-16 | Hanya perbaikan dan polish setelah 23:59 |
| Polish & demo ready | 2026-12-17 | TDD §9 checklist done, video demo selesai |
| Deadline | 2026-12-18 | Tautan repo GitHub, web ter-hosting, video demo diinput di website Techcomfest |

## 8. Constraints & Risks

- **Constraints:** Waktu 8 hari kerja dari docs ke submit; tim 3 orang; dilarang template dan website builder (99-LOMBA §3); stack Next.js + Supabase + Vercel (PROMPT-AWAL); data desa fiktif.

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| RISK-01 | Scope terlalu besar untuk 8 hari | High | Prioritas MoSCoW di PRD; Must dulu, Ringkasan AI ditunda; feature freeze 16 Des |
| RISK-02 | Juri menganggap library UI sebagai template | Med | Komponen dibuat sendiri dengan Tailwind; library hanya yang fungsional (peta, grafik, QR) |
| RISK-03 | Demo live gagal (hosting, kuota, koneksi) | High | Video demo direkam lebih dulu; seed data siap; fallback di TDD §9.5 |
| RISK-04 | Laporan palsu atau spam karena boleh anonim | Med | Batas kirim per perangkat (SRS), moderasi status oleh admin |
| RISK-05 | Data pribadi pelapor bocor | High | Nama dan nomor WhatsApp tidak pernah tampil publik; akses dibatasi peran |
| RISK-06 | Foto placeholder Unsplash dianggap melanggar aturan aset | Low | Q-LOMBA-6 Closed: aset berlisensi bebas boleh, kredit dicantumkan di halaman Tentang |

---

## 9. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-BRD-1 | Peran tiap anggota tim (ketua, frontend, backend, video/pitch)? | No | Closed | Team Leader: Laode Aqila Rafif Alkhumaini; Frontend Developer: Alan Mifza Ibrahim; UI/UX Designer: Arfa Ghazi Amr Arumi |
| Q-BRD-2 | Apakah data dummy/fiktif desa diperbolehkan lomba? (sama dengan Q-LOMBA-1) | No | Open | — |
