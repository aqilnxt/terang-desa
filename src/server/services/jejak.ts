import "server-only";
import { ambilDesaRingkas, ambilJejak, ambilProyekDesa, type BarisJejak } from "@/server/repositories/publik";
import { JENIS_JEJAK, selisihJejak, type JenisJejak } from "@/lib/jejak";
import { MAKS_CARI } from "@/lib/proyek";

export type ItemJejak = Omit<BarisJejak, "objekId" | "objekTipe" | "objekNama" | "pelaku" | "jabatan"> & {
  pelaku: string;
  jabatan: string;
  objek: { id: string | null; nama: string; tipe: string; alarm: boolean };
  selisih: string | null;
  /** Tujuan tautan nama objek (UI-UX SCR-07); null bila objek sudah dihapus. */
  tautan: string | null;
};

export type HasilJejak =
  | { ok: true; data: ItemJejak[]; meta: { page: number; limit: number; total: number; sejak: string | null } }
  | { ok: false; code: "NOT_FOUND" | "VALIDATION_ERROR" };

/** Jejak perubahan publik satu desa (FR-21, API-07): filter jenis, cari, halaman. */
export async function dataJejak(slug: string, q: { jenis?: string; q?: string; page?: string; limit?: string }): Promise<HasilJejak> {
  const jenis = (q.jenis ?? "semua") as JenisJejak;
  const page = q.page === undefined ? 1 : Number(q.page);
  const limit = q.limit === undefined ? 20 : Number(q.limit);
  if (!JENIS_JEJAK.includes(jenis) || !Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return { ok: false, code: "VALIDATION_ERROR" };
  }
  const desa = await ambilDesaRingkas(slug);
  if (!desa) {
    return { ok: false, code: "NOT_FOUND" };
  }
  const [h, proyek] = await Promise.all([
    ambilJejak(desa.id, { jenis: jenis === "semua" ? undefined : jenis, q: q.q?.trim().slice(0, MAKS_CARI) || undefined, dari: (page - 1) * limit, jumlah: limit }),
    ambilProyekDesa(desa.id),
  ]);
  const data = h.baris.map((r): ItemJejak => {
    // pos milik proyek dicatat dengan tipe "proyek" tapi objek_id = id pos
    const p = r.objekTipe === "proyek" ? proyek.find((x) => x.id === r.objekId || x.posId === r.objekId) : undefined;
    const tautan = p ? `/proyek/${p.id}` : r.objekTipe === "laporan" ? `/lacak?tiket=${encodeURIComponent(r.objekNama)}` : (r.objekTipe === "pos" || r.objekTipe === "bidang") ? `/desa/${slug}` : null;
    return {
      id: r.id,
      waktu: r.waktu,
      pelaku: r.pelaku,
      jabatan: r.jabatan,
      aksi: r.aksi,
      jenis: r.jenis,
      nilaiLama: r.nilaiLama,
      nilaiBaru: r.nilaiBaru,
      satuan: r.satuan,
      objek: { id: r.objekId, nama: r.objekNama, tipe: r.objekTipe, alarm: p?.alarm ?? false },
      selisih: selisihJejak(r.satuan, r.nilaiLama, r.nilaiBaru),
      tautan,
    };
  });
  return { ok: true, data, meta: { page, limit, total: h.total, sejak: h.sejak } };
}
