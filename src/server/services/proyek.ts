import "server-only";
import { randomUUID } from "node:crypto";
import QRCode from "qrcode";
import { tahunIni } from "@/lib/format";
import { tipeAsli } from "@/lib/laporan";
import { kodePapan, saringProyek, urutProyek, validasiProgres, validasiProyek, type FilterStatus, type IsianProyek } from "@/lib/proyek";
import { ambilAnggaranDesa, ambilSlugDesa, simpanProgres, simpanProyekBaru, ubahProyekDb } from "@/server/repositories/admin";
import { ambilBidang, ambilDesaRingkas, ambilProyek, ambilProyekDesa, type BarisProyek } from "@/server/repositories/publik";
import type { Pengguna } from "@/server/services/auth";

type Gagal =
  | { ok: false; code: "VALIDATION_ERROR" | "FILE_TOO_LARGE" | "UNSUPPORTED_FILE"; fields: Record<string, string> }
  | { ok: false; code: "FORBIDDEN" | "NOT_FOUND" };

/** Proyek desa admin, alarm dulu, bisa dicari dan disaring (FR-14, API-16). */
export async function daftarProyekAdmin(p: Pengguna, q = "", status: FilterStatus = "semua"): Promise<BarisProyek[]> {
  return p.desaId ? saringProyek(urutProyek(await ambilProyekDesa(p.desaId)), q, status) : [];
}

/** Data layar SCR-11: semua proyek desa, daftar bidang (form), dan titik desa (pusat peta). */
export async function dataKelolaProyek(p: Pengguna) {
  if (!p.desaId) {
    return null;
  }
  const [proyek, bidang, slug] = await Promise.all([daftarProyekAdmin(p), ambilBidang(p.desaId, tahunIni()), ambilSlugDesa(p.desaId)]);
  const desa = slug ? await ambilDesaRingkas(slug) : null;
  const pusat = desa?.lat != null && desa.lng != null ? { lat: desa.lat, lng: desa.lng } : null;
  return { proyek, bidang: bidang.map((b) => ({ id: b.id, nama: b.nama })), pusat };
}

/** Proyek milik desa admin? (RULE-11; RLS juga menolak, ini memberi kode FORBIDDEN yang jelas). */
async function proyekMilik(p: Pengguna, id: string): Promise<{ ok: true; proyek: BarisProyek } | Gagal> {
  const x = /^[0-9a-f-]{36}$/i.test(id) ? await ambilProyek(id) : null;
  if (!x) {
    return { ok: false, code: "NOT_FOUND" };
  }
  return x.desaId === p.desaId ? { ok: true, proyek: x } : { ok: false, code: "FORBIDDEN" };
}

const teks = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const titik = (v: unknown) => (typeof v === "number" ? v : null);

/** Tambah proyek + pos anggaran terhubung (realisasi 0) + kode papan (FR-14, API-17). */
export async function tambahProyek(p: Pengguna, x: IsianProyek): Promise<{ ok: true; proyek: BarisProyek } | Gagal> {
  const fields = validasiProyek(x);
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields };
  }
  const [a, ada] = p.desaId ? await Promise.all([ambilAnggaranDesa(p.desaId, tahunIni()), ambilProyekDesa(p.desaId)]) : [null, []];
  if (!a || !p.desaId) {
    return { ok: false, code: "FORBIDDEN" };
  }
  const nama = teks(x.nama);
  const lokasi = teks(x.lokasi);
  const id = await simpanProyekBaru(
    { apbdes_id: a.apbdesId, bidang_id: x.bidangId as number, nama, keterangan: `Proyek · ${lokasi}`, anggaran: x.anggaran as number },
    {
      desa_id: p.desaId,
      nama,
      lokasi,
      lat: titik(x.lat),
      lng: titik(x.lng),
      tanggal_mulai: x.tanggalMulai as string,
      target_selesai: x.targetSelesai as string,
      pelaksana: teks(x.pelaksana) || null,
      // shortcut: dua admin menambah proyek berawalan sama bersamaan bisa bentrok unique (desa, kode); cukup diulang
      kode_papan: kodePapan(nama, ada.map((r) => r.kodePapan)),
    },
  );
  return { ok: true, proyek: (await ambilProyek(id))! };
}

/** Ubah proyek (FR-14, API-18): isian opsional, minimal satu; nama/lokasi/bidang/anggaran ikut ke pos terhubung. */
export async function ubahProyek(p: Pengguna, id: string, x: IsianProyek): Promise<{ ok: true; proyek: BarisProyek } | Gagal> {
  const m = await proyekMilik(p, id);
  if (!m.ok) {
    return m;
  }
  const l = m.proyek;
  const lama = { nama: l.nama, bidangId: l.bidangId, lokasi: l.lokasi, lat: l.lat, lng: l.lng, anggaran: l.anggaran, tanggalMulai: l.tanggalMulai, targetSelesai: l.targetSelesai, pelaksana: l.pelaksana, realisasi: l.realisasi };
  const fields = validasiProyek(x, lama);
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields };
  }
  const proyek = {
    ...(x.nama !== undefined && { nama: teks(x.nama) }),
    ...(x.lokasi !== undefined && { lokasi: teks(x.lokasi) }),
    ...(x.lat !== undefined && { lat: titik(x.lat) }),
    ...(x.lng !== undefined && { lng: titik(x.lng) }),
    ...(x.tanggalMulai !== undefined && { tanggal_mulai: x.tanggalMulai as string }),
    ...(x.targetSelesai !== undefined && { target_selesai: x.targetSelesai as string }),
    ...(x.pelaksana !== undefined && { pelaksana: teks(x.pelaksana) || null }),
  };
  const pos = {
    ...(x.nama !== undefined && { nama: teks(x.nama) }),
    ...(x.lokasi !== undefined && { keterangan: `Proyek · ${teks(x.lokasi)}` }),
    ...(x.bidangId !== undefined && { bidang_id: x.bidangId as number }),
    ...(x.anggaran !== undefined && { anggaran: x.anggaran as number }),
  };
  if ((await ubahProyekDb(id, l.posId, proyek, pos)) === 0) {
    return { ok: false, code: "FORBIDDEN" };
  }
  return { ok: true, proyek: (await ambilProyek(id))! };
}

export type Alarm = { aktif: boolean; selisihPoin: number; terlambatHari: number; hariTanpaUpdate: number; alasan: ("selisih" | "terlambat" | "tanpa_update")[] };

/** Bentuk `Alarm` API-SPEC §5 dari baris proyek (RULE-01). */
export function alarmDari(x: BarisProyek): Alarm {
  const alasan: Alarm["alasan"] = [];
  if (x.alarm && x.selisihPoin > 30) {
    alasan.push("selisih");
  }
  if (x.alarm && x.terlambatHari > 0) {
    alasan.push("terlambat");
  }
  if (x.alarm && x.hariTanpaUpdate > 30) {
    alasan.push("tanpa_update");
  }
  return { aktif: x.alarm, selisihPoin: x.selisihPoin, terlambatHari: x.terlambatHari, hariTanpaUpdate: x.hariTanpaUpdate, alasan };
}

/** Update progres fisik + foto bukti + catatan (FR-15, API-19). Dana terpakai tidak diubah di sini (RULE-07). */
export async function tambahProgres(p: Pengguna, id: string, form: FormData): Promise<{ ok: true; proyek: BarisProyek } | Gagal> {
  const m = await proyekMilik(p, id);
  if (!m.ok) {
    return m;
  }
  const berkas = form.getAll("foto").filter((f): f is File => f instanceof File && f.size > 0);
  // tipe dibaca dari 8 byte awal; isi penuh baru dibaca setelah lolos validasi
  const tipe = await Promise.all(berkas.map(async (f) => tipeAsli(new Uint8Array(await f.slice(0, 8).arrayBuffer()))));
  const angka = form.get("progres");
  const progres = typeof angka === "string" && /^\d{1,3}$/.test(angka.trim()) ? Number(angka) : NaN;
  const catatan = form.get("catatan");
  const fields = validasiProgres({ progres, catatan, foto: berkas.map((f, i) => ({ type: tipe[i] ?? "lain", size: f.size })) });
  if (Object.keys(fields).length > 0) {
    const hanyaFoto = Object.keys(fields).length === 1 && fields.foto;
    const code = hanyaFoto && fields.foto.startsWith("Ukuran") ? "FILE_TOO_LARGE" : hanyaFoto && fields.foto.startsWith("Foto harus") ? "UNSUPPORTED_FILE" : "VALIDATION_ERROR";
    return { ok: false, code, fields };
  }
  const kunci = randomUUID();
  const foto = await Promise.all(
    berkas.map(async (f, i) => {
      const mime = tipe[i]!;
      return { path: `${id}/${kunci}-${i + 1}.${mime === "image/png" ? "png" : "jpg"}`, isi: new Uint8Array(await f.arrayBuffer()), mime };
    }),
  );
  await simpanProgres(id, { progres, catatan: teks(catatan), dibuat_oleh: p.id, oleh_nama: p.nama }, foto);
  return { ok: true, proyek: (await ambilProyek(id))! };
}

/** QR berisi URL detail proyek (FR-16, API-20). */
export async function qrProyek(p: Pengguna, id: string, format: "png" | "svg"): Promise<{ ok: true; isi: string | Buffer; kode: string } | Gagal> {
  const m = await proyekMilik(p, id);
  if (!m.ok) {
    return m;
  }
  const url = `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/proyek/${id}`;
  const warna = { dark: "#1a1c1f", light: "#ffffff" };
  const isi = format === "svg" ? await QRCode.toString(url, { type: "svg", margin: 1, color: warna }) : await QRCode.toBuffer(url, { type: "png", width: 720, margin: 2, color: warna });
  return { ok: true, isi, kode: m.proyek.kodePapan };
}
