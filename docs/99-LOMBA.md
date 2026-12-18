# 99 — LOMBA — Terang Desa

> Add-on khusus lomba. Dipakai bersama kelas B atau C, hanya jika project ini untuk lomba.
> Pemilik tunggal: info & jadwal lomba, kriteria penilaian, aturan lomba, deliverable, pitch.
> Aturan di §3 berlaku sebagai **hard rule** untuk agent (AGENTS.md §5 Competition).

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.1 |
| Updated | 2026-12-18 |
| Derived from | PROMPT-AWAL 1.0, PRD 1.0, TDD 1.0, guidebook lomba (Rulebook Web App Techcomfest 2027, General Rulebook Techcomfest 2027) |

### Change Log

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-06 | Initial draft (pass 1: §1–§4 dari guidebook; §5–§8 menunggu PRD/TDD) |
| 0.2 | 2026-12-09 | Tambah Q-LOMBA-6 (aset pihak ketiga: foto, ikon, font) atas persetujuan user |
| 0.3 | 2026-12-09 | §3 Assets: kutipan §G.4 dibetulkan sesuai rulebook (tanpa "sendiri"); Q-LOMBA-6 ditulis ulang, Blocking → No karena teks aturan tidak mewajibkan aset buatan sendiri |
| 0.4 | 2026-12-10 | Q-LOMBA-6 Closed atas keputusan user: aset berlisensi bebas boleh, kredit foto dicantumkan |
| 0.5 | 2026-12-10 | Pass 2: kolom Proof §2, §5–§8 dari PRD 0.1 dan TDD 0.1; Q-LOMBA-4 Closed (tanpa UI kit, ADR-05) |
| 1.0 | 2026-12-10 | Approved by user |
| 1.1 | 2026-12-18 | §4: tautan repo, demo, dan video dicatat, status ☑ (Submission belum); Q-LOMBA-2 Closed |

---

## 1. Competition Info

- **Competition:** Web Application Competition — TECHCOMFEST 2027 ("CHAMPIONS OF THE DEEP: Pioneer of Ultimate Tech Core")
- **Organizer:** UKM Polytechnic Computer Club (PCC), Politeknik Negeri Semarang
- **Theme / track:** "Dive into the Ultimate Tech Core of Digital Innovation" — Sub-Tema 1 Smart Governance & Public Service (SDG 16)
- **Type:** Long-form (sekitar 7 minggu: pendaftaran 27 Okt 2026, penyisihan s.d. 18 Des 2026, final 27 Jan 2027)
- **Guidebook:** Rulebook WEB APP Techcomfest 2027.pdf, General Rulebook Techcomfest 2027.pdf (lokal di laptop user); website https://techcomfest.ukmpcc.org

| Phase | Date & time | Deliverable |
|---|---|---|
| Registration | 2026-12-17 (penutupan Gelombang II) | Akun, tim, berkas PDF `WebApplication-NamaTim.pdf`, pembayaran — sudah selesai |
| Proposal / idea | — (tidak ada di guidebook) | — |
| **Feature freeze** (internal) | 2026-12-16 23:59 | Only fixes & polish after this |
| Final submission | 2026-12-18 23:59 | Tautan video demo, repo GitHub, web ter-hosting diinput di website Techcomfest |
| Demo day / pitching | 2027-01-27 | Presentasi luring final di Politeknik Negeri Semarang (hanya 10 finalis) |
| Announcement | 2027-01-06 | Pengumuman finalis via Instagram @techcomfest |

Tanggal lain dari guidebook:
- Konfirmasi finalis ke narahubung Web App: 2027-01-02 s.d. 2027-01-09 (Rulebook Web App I.3.d)
- Registrasi ulang finalis: 2027-01-09 s.d. 2027-01-16 (General Rulebook)
- Technical meeting: 2027-01-20

## 2. Judging Criteria

Penyisihan, oleh dewan juri (Rulebook Web App §H):

| ID | Criterion | Weight | How we score it | Proof (F-xx / artifact) |
|---|---|---|---|---|
| JC-01 | Kesesuaian Tema & Solusi | 25% | Relevansi jelas dengan salah satu sub-tema; kejelasan masalah yang diselesaikan dan dampak solusi | BRD §1–§4; F-13 alarm, F-15 jejak, F-05/F-06 lapor + lacak |
| JC-02 | Fungsionalitas & Kinerja Web | 30% | Bisa diakses lancar lewat tautan hosting; fitur utama berfungsi tanpa bug/error fatal; kecepatan pemuatan dan responsivitas | F-01–F-13 (Must); SRS NFR-01–NFR-04; TDD §9.4 checklist |
| JC-03 | Desain UI/UX & Estetika Visual | 25% | Kemudahan navigasi dan kenyamanan antarmuka; konsistensi tata letak, skema warna, tipografi, estetika visual | docs/DESIGN.md (V1 Hangat), UI-UX SCR-01–SCR-14, 5 ukuran responsif |
| JC-04 | Kelengkapan & Kualitas Demo Video | 20% | Video penjelasan dan alur kerja aplikasi jelas, runtut, informatif; konsep produk mudah dipahami | PRD §6 Demo Script (12 langkah, 6 menit) |

Final: juara 1–3 dari akumulasi nilai juri plus penilaian Best Presentation, Best Visual Aesthetics, dan Best Spirit (Rulebook Web App I.3.h, J.1).

## 3. Competition Rules

| Rule | Detail | Source |
|---|---|---|
| AI usage | Boleh, dengan syarat: tetap bertanggung jawab atas keamanan data pengguna; memahami dan mampu menjelaskan bagian yang dibantu AI; mampu menunjukkan dan mempertanggungjawabkan kode sumber saat verifikasi | Rulebook Web App §G.6 |
| Allowed / forbidden tech | Framework apa pun boleh (mis. React, Laravel, Tailwind). Dilarang website builder seperti Wix atau WordPress | Rulebook Web App §G.3 |
| Template | Dilarang menggunakan template | Rulebook Web App §G.5 |
| Assets | "Icon, logo, font, dan aset lainnya disediakan oleh masing-masing peserta." (kutipan persis; tidak ada kata "sendiri" atau "buatan sendiri") | Rulebook Web App §G.4 |
| Pre-existing code | Karya orisinal, belum pernah dipublikasikan, dan belum pernah diikutsertakan dalam lomba sejenis | Rulebook Web App §G.1 |
| Team size | Maksimal 3 orang dari sekolah/instansi yang sama; satu peserta hanya satu bidang lomba | Rulebook Web App §E.2–E.3 |
| Content | Dilarang mengandung unsur SARA, pornografi, promosi; dilarang melanggar hukum Indonesia | Rulebook Web App §G.5 |
| Theme | Wajib sesuai satu sub-tema; tidak sesuai tema mengurangi nilai | Rulebook Web App §C, §G.2 |
| Source code at final | Wajib dapat menunjukkan kode sumber apabila juri meminta | Rulebook Web App §D |
| Data | Tidak diatur di guidebook (lihat Q-LOMBA-1) | — |

## 4. Deliverables

| Deliverable | Spec (format, duration, size) | Deadline | Owner | Status |
|---|---|---|---|---|
| Source code repo | Tautan repository GitHub; frontend + backend dijadikan monorepo; dapat diakses panitia dan juri. Tautan: https://github.com/aqilnxt/terang-desa (publik, diperiksa tanpa login 2026-12-18) | 2026-12-18 23:59 | — | ☑ |
| Demo link | Aplikasi ter-hosting, dapat diakses publik. Tautan: https://terang-desa.vercel.app (diperiksa tanpa login 2026-12-18) | 2026-12-18 23:59 | — | ☑ |
| Demo video | Google Drive, akses viewer; menjelaskan alur dan fitur utama aplikasi; durasi tidak diatur (Q-LOMBA-2). Tautan: https://drive.google.com/file/d/1bgYHVQQJPeOrbycNzBziUbGrmlHfN_HD/view?usp=sharing (3 mnt 7 dtk, akses "siapa saja yang memiliki link", Viewer) | 2026-12-18 23:59 | — | ☑ |
| Submission | Ketiga tautan diinput di website Techcomfest (menu Submission, "Kumpulkan Karya") | 2026-12-18 23:59 | Ketua tim | ☐ |
| Konfirmasi finalis | WhatsApp narahubung Web App (jika lolos) | 2027-01-09 | Ketua tim | ☐ |

## 5. Differentiators

- **Existing alternatives:** Baliho/papan informasi APBDes, situs profil desa berisi berita, kanal pengaduan umum (BRD §4).
- **Why ours is better (for the judges):** Alarm kejanggalan otomatis dari data (F-13), QR di papan proyek yang langsung ke detail + tombol lapor (F-14), jejak perubahan publik yang tidak bisa dihapus (F-15), skor transparansi antar desa (F-17), laporan anonim yang bisa dilacak sampai selesai (F-05, F-06).

## 6. Demo

Rujuk PRD §6 (Demo Script) dan TDD §8–§9 (Mocked, Demo Readiness).

## 7. Pitch Outline

| Part | Duration | Content |
|---|---|---|
| Problem | 1 min | Warga sulit tahu ke mana dana desa dipakai; kejanggalan telat ketahuan (BRD §1) |
| Solution | 1 min | Terang Desa: portal multi-desa, alarm, lapor + lacak, jejak publik (BRD §4) |
| Live demo | 5 min | §6 (PRD §6 Demo Script) |
| Differentiators & impact | 1 min | §5, JC-01; dampak ke SDG 16 |
| Closing / ask | 1 min | Rencana lanjutan: data resmi, notifikasi WhatsApp, ringkasan AI |

## 8. Judge Q&A Prep

| Likely question | Answer | Who answers |
|---|---|---|
| Why this tech stack? | Next.js render server cepat untuk halaman publik, Supabase memberi auth + RLS + storage tanpa server sendiri, Vercel deploy instan (TDD §3, ADR-01, ADR-02) | — (Q-BRD-1) |
| How does it scale / make money? | Satu instans melayani banyak desa per kecamatan/kabupaten; model layanan untuk pemerintah daerah | — (Q-BRD-1) |
| What is mocked vs real? | TDD §8: data desa fiktif, WhatsApp tidak terkirim, akun dari seed, foto contoh | — (Q-BRD-1) |
| Bagaimana alarm dihitung? | SRS RULE-01: selisih dana vs fisik > 30 poin, lewat target, atau > 30 hari tanpa update | — (Q-BRD-1) |
| Bagaimana privasi pelapor dijaga? | SRS RULE-10, TDD ADR-08, ADR-09 | — (Q-BRD-1) |

---

## 10. Open Questions

| ID | Question | Blocking | Status | Answer |
|---|---|---|---|---|
| Q-LOMBA-1 | Apakah data dummy/fiktif (desa, anggaran, proyek) diperbolehkan? Guidebook tidak mengatur. | No | Open | — |
| Q-LOMBA-2 | Berapa durasi dan format maksimal video demo? Guidebook tidak menyebut. | No | Closed | Dicek ulang 2026-12-18 pada Rulebook Web App dan General Rulebook: tidak ada batas durasi atau format. Video final 3 mnt 7 dtk. |
| Q-LOMBA-3 | Durasi dan format presentasi final? Menunggu Rulebook Tahap Final / technical meeting. | No | Open | — |
| Q-LOMBA-4 | Apakah library UI/komponen open-source (bukan template halaman) dihitung "template"? Guidebook tidak mendefinisikan. | No | Closed | Keputusan user 2026-12-10: tidak memakai UI kit atau template dasbor; komponen dibuat sendiri dengan Tailwind, library hanya yang fungsional (Leaflet, Recharts, QR, zod). TDD ADR-05 |
| Q-LOMBA-5 | Jadwal finalis tidak konsisten: konfirmasi 2–9 Jan (Rulebook Web App) vs registrasi ulang 9–16 Jan (General Rulebook). | No | Open | — |
| Q-LOMBA-6 | Rulebook §G.4: "Icon, logo, font, dan aset lainnya disediakan oleh masing-masing peserta." Apakah artinya panitia tidak menyediakan aset (peserta boleh memakai aset berlisensi bebas: foto Unsplash, ikon Lucide ISC, font Inter OFL), atau semua aset wajib buatan sendiri? Rulebook tidak mengatur hak cipta/lisensi; General Rulebook tidak menyebut aset. Logo Terang Desa dibuat sendiri. Jalur konfirmasi: narahubung Rulebook §K. | No | Closed | Rulebook dibaca ulang 2026-12-10: tidak ada larangan aset pihak ketiga. §G.4 hanya menyatakan aset disediakan peserta (bukan panitia); §G.1 orisinalitas berlaku untuk web app, bukan tiap aset; §G.5 melarang template, SARA/pornografi/promosi, dan pelanggaran hukum; General Rulebook tidak mengatur aset. Keputusan user: pakai aset berlisensi bebas (Unsplash, Lucide ISC, Inter OFL) dan cantumkan kredit foto di halaman Tentang atau README. |
