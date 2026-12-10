import "server-only";
import { supabaseLayanan } from "./supabase";

// Service role hanya untuk insert laporan publik, nomor tiket, dan batas laporan (TDD ADR-02).

/** Jumlah laporan dari satu hash IP sejak waktu tertentu (RULE-06). */
export async function hitungKirim(ipHash: string, sejak: Date): Promise<number> {
  const { count, error } = await supabaseLayanan()
    .from("batas_laporan")
    .select("ip_hash", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("waktu", sejak.toISOString());
  if (error) {
    throw error;
  }
  return count ?? 0;
}

export async function catatKirim(ipHash: string): Promise<void> {
  const { error } = await supabaseLayanan().from("batas_laporan").insert({ ip_hash: ipHash });
  if (error) {
    throw error;
  }
}

/** Nomor tiket TD-YYMM-NNNN (RULE-03). */
export async function ambilNomorTiket(): Promise<string> {
  const { data, error } = await supabaseLayanan().rpc("ambil_nomor_tiket");
  if (error) {
    throw error;
  }
  return data as string;
}

export type LaporanBaru = {
  tiket: string;
  desa_id: string;
  proyek_id: string | null;
  kategori: string;
  keterangan: string;
  lat: number;
  lng: number;
  lokasi_label: string | null;
  nama: string | null;
  whatsapp: string | null;
};

export async function simpanLaporan(l: LaporanBaru): Promise<{ id: string; diterimaPada: string }> {
  const { data, error } = await supabaseLayanan().from("laporan").insert(l).select("id, diterima_pada").single();
  if (error) {
    throw error;
  }
  return { id: data.id, diterimaPada: data.diterima_pada };
}

export async function hapusLaporan(id: string): Promise<void> {
  await supabaseLayanan().from("laporan").delete().eq("id", id);
}

/** Unggah foto ke bucket privat foto-laporan (ADR-09) lalu catat di tabel foto. */
export async function simpanFotoLaporan(laporanId: string, foto: { path: string; isi: Uint8Array; mime: string }[]): Promise<void> {
  const db = supabaseLayanan();
  for (const f of foto) {
    const { error } = await db.storage.from("foto-laporan").upload(f.path, f.isi, { contentType: f.mime });
    if (error) {
      throw error;
    }
  }
  const { error } = await db.from("foto").insert(foto.map((f) => ({ laporan_id: laporanId, path: f.path, mime: f.mime, ukuran: f.isi.byteLength })));
  if (error) {
    throw error;
  }
}

export async function hapusFotoLaporan(paths: string[]): Promise<void> {
  if (paths.length > 0) {
    await supabaseLayanan().storage.from("foto-laporan").remove(paths);
  }
}
