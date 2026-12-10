import "server-only";
import { supabaseSesi } from "./supabase";

// Area internal memakai sesi pengguna: RLS ikut menegakkan RULE-11 / RULE-12 (ADR-02).

export async function ambilSlugDesa(desaId: string): Promise<string | null> {
  const db = await supabaseSesi();
  const { data } = await db.from("desa").select("slug").eq("id", desaId).maybeSingle();
  return data?.slug ?? null;
}

/** Realisasi per bulan satu tahun (grafik serapan bulanan; TDD §8: dari seed). */
export async function ambilSerapanBulanan(desaId: string, tahun: number): Promise<{ bulan: string; realisasi: number }[]> {
  const db = await supabaseSesi();
  const { data, error } = await db
    .from("serapan_bulanan")
    .select("bulan, realisasi")
    .eq("desa_id", desaId)
    .gte("bulan", `${tahun}-01-01`)
    .lte("bulan", `${tahun}-12-31`)
    .order("bulan");
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({ bulan: r.bulan.slice(0, 7), realisasi: Number(r.realisasi) }));
}

export type BarisLaporanAdmin = {
  tiket: string;
  status: "diterima" | "ditinjau" | "ditanggapi" | "selesai";
  nama: string | null;
  proyek: string | null;
  diterimaPada: string;
};

/** Laporan desa admin, terbaru dulu (RLS admin_baca; nama hanya untuk admin desa terkait, RULE-10). */
export async function ambilLaporanDesaAdmin(desaId: string): Promise<BarisLaporanAdmin[]> {
  const db = await supabaseSesi();
  const { data, error } = await db
    .from("laporan")
    .select("tiket, status, nama, diterima_pada, proyek:proyek_id(nama)")
    .eq("desa_id", desaId)
    .order("diterima_pada", { ascending: false });
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({
    tiket: r.tiket,
    status: r.status,
    nama: r.nama,
    proyek: (r.proyek as unknown as { nama: string } | null)?.nama ?? null,
    diterimaPada: r.diterima_pada,
  }));
}
