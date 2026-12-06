# 00 — PROMPT-AWAL — Terang Desa

> Input mentah dari user, sumber pertama untuk BRD.
> **Frozen**: jangan diubah setelah BRD dibuat. Perubahan ide dicatat di BRD/PRD (+ Change Log), bukan di sini.
> Agent hanya membaca file ini saat menulis atau merevisi docs.

## Meta

| Field | Value |
|---|---|
| Status | Approved |
| Version | 1.0 |
| Updated | 2026-12-06 |
| Derived from | — |

---

## 1. Project

Gua lagi bikin Terang Desa: web transparansi Dana Desa (APBDes).

## 2. For

Ini buat warga desa yang ingin tahu dan mengawasi penggunaan dana desa, perangkat desa (admin) yang wajib membuka informasi anggaran, dan pengawas (BPD/kecamatan/pendamping desa).

## 3. Goal

Tujuannya membuat anggaran dan proyek desa bisa dilihat, dipantau, dan dilaporkan warga secara transparan, untuk lomba Web Application Techcomfest 2027 Sub-tema 1 Smart Governance & Public Service (SDG 16).

## 4. Stack

Stack yang dipakai Next.js App Router + Tailwind + Supabase (Postgres, Auth, Storage) + Leaflet/OSM + Recharts, deploy ke Vercel, satu repo.

## 5. Style

Gaya yang gua mau belum ditentukan; arah gaya dipilih lewat referensi dan versi design di canvas.

## 6. Extra Notes

- Deadline submit 18 Des 2026 23.59 WIB, tim 3 orang, dilarang pakai template, semua aset buatan sendiri.
- Fitur wajib: halaman publik ringkasan APBDes + grafik per bidang, daftar & detail proyek (anggaran, realisasi, progres %, timeline foto bukti), peta proyek, lapor warga dengan nomor tiket & lacak status, dashboard admin (kelola anggaran/proyek/progres, kelola laporan), login role admin/pengawas.
- Fitur "wow": alarm kejanggalan, QR di papan proyek, audit log publik, slider foto sebelum-sesudah, skor transparansi antar desa, ringkasan AI (opsional).
- Portal banyak desa: halaman depan = daftar desa + peringkat skor transparansi, klik desa → halaman publik desa itu (seed 3 desa).
- Pengawas: dashboard baca-saja (semua desa di wilayahnya, alarm kejanggalan, laporan warga), tanpa bisa mengubah data.
- Laporan warga: boleh anonim, nama/no HP opsional.
- Platform: Web responsif.
