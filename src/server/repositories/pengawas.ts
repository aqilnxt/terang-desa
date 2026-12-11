import "server-only";
import { supabaseSesi } from "./supabase";

// Pengawas membaca wilayahnya lewat sesi: RLS menegakkan RULE-12 (hanya baca, hanya wilayah sendiri).

export type TitikDesa = { id: string; lat: number | null; lng: number | null };

/** Desa di wilayah pengawas + titiknya untuk peta kecamatan. */
export async function ambilDesaWilayah(wilayahId: string): Promise<TitikDesa[]> {
  const db = await supabaseSesi();
  const { data, error } = await db.from("desa").select("id, lat, lng").eq("wilayah_id", wilayahId);
  if (error) {
    throw error;
  }
  return (data ?? []).map((d) => ({ id: d.id, lat: d.lat === null ? null : Number(d.lat), lng: d.lng === null ? null : Number(d.lng) }));
}

export type BarisLaporanWilayah = {
  id: string;
  tiket: string;
  desaId: string;
  kategori: "pekerjaan_mangkrak" | "barang_tidak_sesuai" | "lainnya";
  status: "diterima" | "ditinjau" | "ditanggapi" | "selesai";
  pelapor: string | null;
  proyek: string | null;
  diterimaPada: string;
};

/** Laporan semua desa di wilayah, terbaru dulu. Tanpa kolom whatsapp (RULE-10). */
export async function ambilLaporanWilayah(): Promise<BarisLaporanWilayah[]> {
  const db = await supabaseSesi();
  const { data, error } = await db
    .from("laporan")
    .select("id, tiket, desa_id, kategori, status, nama, diterima_pada, proyek:proyek_id(nama)")
    .order("diterima_pada", { ascending: false });
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({
    id: r.id,
    tiket: r.tiket,
    desaId: r.desa_id,
    kategori: r.kategori,
    status: r.status,
    pelapor: r.nama,
    proyek: (r.proyek as unknown as { nama: string } | null)?.nama ?? null,
    diterimaPada: r.diterima_pada,
  }));
}
