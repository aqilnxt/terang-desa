import "server-only";
import { KATEGORI, STATUS_LAPORAN, validasiStatusLaporan, type StatusLaporan } from "@/lib/laporan";
import { ambilLaporanAdmin, ambilLaporanDesaAdmin, ubahLaporanDb, type BarisLaporanAdmin, type DetailLaporanAdmin } from "@/server/repositories/admin";
import type { Pengguna } from "@/server/services/auth";

export type Saring = { status?: string; kategori?: string; q?: string };
type Gagal = { ok: false; code: "VALIDATION_ERROR"; fields: Record<string, string> } | { ok: false; code: "INVALID_TRANSITION" | "FORBIDDEN" | "NOT_FOUND" };

/** Laporan desa admin terbaru dulu + jumlah per status (FR-17, API-21). Saringan di memori: laporan satu desa sedikit. */
export async function daftarLaporanAdmin(p: Pengguna, s: Saring = {}): Promise<{ laporan: BarisLaporanAdmin[]; jumlah: Record<StatusLaporan, number> }> {
  const semua = p.desaId ? await ambilLaporanDesaAdmin(p.desaId) : [];
  const jumlah = Object.fromEntries(STATUS_LAPORAN.map((x) => [x, semua.filter((l) => l.status === x).length])) as Record<StatusLaporan, number>;
  const q = (s.q ?? "").trim().toLowerCase();
  const laporan = semua.filter(
    (l) =>
      (!s.status || l.status === s.status) &&
      (!s.kategori || !(s.kategori in KATEGORI) || l.kategori === s.kategori) &&
      (!q || l.tiket.toLowerCase().includes(q) || (l.proyek ?? "").toLowerCase().includes(q)),
  );
  return { laporan, jumlah };
}

/** Detail laporan untuk admin desanya (FR-17, API-22, RULE-10/11). */
export async function detailLaporanAdmin(p: Pengguna, id: string): Promise<{ ok: true; laporan: DetailLaporanAdmin } | Gagal> {
  const x = /^[0-9a-f-]{36}$/i.test(id) ? await ambilLaporanAdmin(id) : null;
  if (!x) {
    return { ok: false, code: "NOT_FOUND" };
  }
  return x.desaId === p.desaId ? { ok: true, laporan: x } : { ok: false, code: "FORBIDDEN" };
}

/** Status maju + balasan (FR-18, API-23, RULE-04, RULE-08: trigger menulis jejak). */
export async function ubahStatusLaporan(p: Pengguna, id: string, body: { status?: unknown; balasan?: unknown }): Promise<{ ok: true; laporan: DetailLaporanAdmin } | Gagal> {
  const d = await detailLaporanAdmin(p, id);
  if (!d.ok) {
    return d;
  }
  const v = validasiStatusLaporan(d.laporan.status, body);
  if (v.mundur) {
    return { ok: false, code: "INVALID_TRANSITION" };
  }
  if (Object.keys(v.fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields: v.fields };
  }
  const status = body.status as StatusLaporan;
  const balasan = typeof body.balasan === "string" ? body.balasan.trim() : "";
  const hasil = await ubahLaporanDb(id, {
    status,
    ...(balasan && { balasan, dibalas_oleh: p.id, dibalas_nama: `${p.nama}, ${p.jabatan}` }),
  });
  if (hasil !== "ok") {
    return { ok: false, code: hasil === "mundur" ? "INVALID_TRANSITION" : "FORBIDDEN" };
  }
  return detailLaporanAdmin(p, id);
}
