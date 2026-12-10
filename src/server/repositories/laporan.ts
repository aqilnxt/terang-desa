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

export type BarisLacak = {
  tiket: string;
  kategori: "pekerjaan_mangkrak" | "barang_tidak_sesuai" | "lainnya";
  status: "diterima" | "ditinjau" | "ditanggapi" | "selesai";
  langkah: { diterima: string; ditinjau: string | null; ditanggapi: string | null; selesai: string | null };
  proyekId: string | null;
  keterangan: string;
  lokasi: { lat: number; lng: number; label: string | null };
  balasan: { isi: string; oleh: string | null; pada: string | null } | null;
  bernama: boolean;
  foto: string[];
};

/** Satu laporan untuk lacak tiket (FR-08, DEC-20): kolom publik + signed URL foto 60 menit (ADR-09). Nama dan WhatsApp tidak dibaca. */
export async function ambilLaporanTiket(tiket: string): Promise<BarisLacak | null> {
  const db = supabaseLayanan();
  const [pub, isi] = await Promise.all([
    db.from("v_laporan_publik").select("tiket, kategori, status, diterima_pada, ditinjau_pada, ditanggapi_pada, selesai_pada, proyek_id, bernama").eq("tiket", tiket).maybeSingle(),
    db.from("laporan").select("id, keterangan, lat, lng, lokasi_label, balasan, dibalas_nama, ditanggapi_pada").eq("tiket", tiket).maybeSingle(),
  ]);
  if (pub.error) {
    throw pub.error;
  }
  if (isi.error) {
    throw isi.error;
  }
  if (!pub.data || !isi.data) {
    return null;
  }
  const { data: fotoBaris, error } = await db.from("foto").select("path").eq("laporan_id", isi.data.id).order("path");
  if (error) {
    throw error;
  }
  let foto: string[] = [];
  if (fotoBaris.length > 0) {
    const { data: tanda, error: e } = await db.storage.from("foto-laporan").createSignedUrls(
      fotoBaris.map((f) => f.path),
      60 * 60,
    );
    if (e) {
      throw e;
    }
    foto = tanda.flatMap((t) => (t.signedUrl ? [t.signedUrl] : []));
  }
  const p = pub.data;
  return {
    tiket: p.tiket,
    kategori: p.kategori,
    status: p.status,
    langkah: { diterima: p.diterima_pada, ditinjau: p.ditinjau_pada, ditanggapi: p.ditanggapi_pada, selesai: p.selesai_pada },
    proyekId: p.proyek_id,
    keterangan: isi.data.keterangan,
    lokasi: { lat: Number(isi.data.lat), lng: Number(isi.data.lng), label: isi.data.lokasi_label },
    balasan: isi.data.balasan ? { isi: isi.data.balasan, oleh: isi.data.dibalas_nama, pada: isi.data.ditanggapi_pada } : null,
    bernama: p.bernama,
    foto,
  };
}
