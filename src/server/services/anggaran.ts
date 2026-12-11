import "server-only";
import { validasiPos, type IsianPos } from "@/lib/anggaran";
import { ambilAnggaranDesa, ambilPos, hapusPosDb, simpanPosBaru, ubahPosDb, type BarisPos } from "@/server/repositories/admin";
import type { Pengguna } from "@/server/services/auth";

const tahunIni = () => Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date()));

export type BidangAnggaran = { id: number; nama: string; anggaran: number; realisasi: number; pos: BarisPos[] };

/** Anggaran desa admin tahun berjalan, bidang → pos (FR-13, API-12). */
export async function dataAnggaran(p: Pengguna) {
  if (!p.desaId) {
    return null;
  }
  const a = await ambilAnggaranDesa(p.desaId, tahunIni());
  if (!a) {
    return null;
  }
  const bidang: BidangAnggaran[] = a.bidang.map((b) => {
    // pos milik proyek dulu (seperti kanvas S-10), lalu anggaran terbesar
    const pos = a.pos.filter((x) => x.bidangId === b.id).sort((x, y) => Number(!x.proyek) - Number(!y.proyek) || y.anggaran - x.anggaran);
    return { id: b.id, nama: b.nama, anggaran: pos.reduce((n, x) => n + x.anggaran, 0), realisasi: pos.reduce((n, x) => n + x.realisasi, 0), pos };
  });
  return { apbdesId: a.apbdesId, tahun: a.tahun, pendapatan: a.pendapatan, bidang };
}

type Gagal = { ok: false; code: "VALIDATION_ERROR"; fields: Record<string, string> } | { ok: false; code: "FORBIDDEN" | "NOT_FOUND" } | { ok: false; code: "POS_IN_USE"; proyek: string };

/** Tambah pos ke APBDes tahun berjalan desa admin (API-13). Jejak oleh trigger (RULE-08). */
export async function tambahPos(p: Pengguna, x: IsianPos): Promise<{ ok: true; id: string } | Gagal> {
  const fields = validasiPos(x, "tambah");
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields };
  }
  const a = p.desaId ? await ambilAnggaranDesa(p.desaId, tahunIni()) : null;
  if (!a) {
    return { ok: false, code: "FORBIDDEN" };
  }
  const id = await simpanPosBaru({
    apbdes_id: a.apbdesId,
    bidang_id: x.bidangId as number,
    nama: (x.nama as string).trim(),
    keterangan: typeof x.keterangan === "string" && x.keterangan.trim() ? x.keterangan.trim() : null,
    anggaran: x.anggaran as number,
    realisasi: x.realisasi as number,
  });
  return { ok: true, id };
}

/** Pos milik desa admin? (RULE-11; RLS juga menolak, ini memberi kode FORBIDDEN yang jelas). */
async function posMilik(p: Pengguna, id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return { ok: false as const, code: "NOT_FOUND" as const };
  }
  const pos = await ambilPos(id);
  if (!pos) {
    return { ok: false as const, code: "NOT_FOUND" as const };
  }
  if (pos.desaId !== p.desaId) {
    return { ok: false as const, code: "FORBIDDEN" as const };
  }
  return { ok: true as const, pos };
}

/** Ubah anggaran/realisasi pos (API-14); dana terpakai proyek ikut berubah (RULE-07). */
export async function ubahPos(p: Pengguna, id: string, x: IsianPos): Promise<{ ok: true; pos: BarisPos } | Gagal> {
  const m = await posMilik(p, id);
  if (!m.ok) {
    return m;
  }
  const fields = validasiPos(x, "ubah", m.pos);
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields };
  }
  const patch = { ...(x.anggaran !== undefined && { anggaran: x.anggaran as number }), ...(x.realisasi !== undefined && { realisasi: x.realisasi as number }) };
  if ((await ubahPosDb(id, patch)) === 0) {
    return { ok: false, code: "FORBIDDEN" };
  }
  return { ok: true, pos: { ...m.pos, ...patch } };
}

/** Hapus pos (API-15); pos milik proyek ditolak (FR-13 Behavior 2). */
export async function hapusPos(p: Pengguna, id: string): Promise<{ ok: true } | Gagal> {
  const m = await posMilik(p, id);
  if (!m.ok) {
    return m;
  }
  if (m.pos.proyek) {
    return { ok: false, code: "POS_IN_USE", proyek: m.pos.proyek.nama };
  }
  const h = await hapusPosDb(id);
  return h === "ok" ? { ok: true } : h === "dipakai" ? { ok: false, code: "POS_IN_USE", proyek: m.pos.nama } : { ok: false, code: "FORBIDDEN" };
}
