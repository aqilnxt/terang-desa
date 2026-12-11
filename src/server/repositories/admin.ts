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

export type BarisPos = {
  id: string;
  bidangId: number;
  nama: string;
  keterangan: string | null;
  anggaran: number;
  realisasi: number;
  proyek: { id: string; nama: string } | null;
};

/** APBDes tahun berjalan + semua pos (pos milik proyek ditandai). */
export async function ambilAnggaranDesa(desaId: string, tahun: number) {
  const db = await supabaseSesi();
  const [apbdes, bidang] = await Promise.all([
    db.from("apbdes").select("id, tahun, pendapatan").eq("desa_id", desaId).eq("tahun", tahun).maybeSingle(),
    db.from("bidang").select("id, nama").order("id"),
  ]);
  if (apbdes.error || bidang.error) {
    throw apbdes.error ?? bidang.error;
  }
  if (!apbdes.data) {
    return null;
  }
  const { data, error } = await db
    .from("pos_anggaran")
    .select("id, bidang_id, nama, keterangan, anggaran, realisasi, proyek(id, nama)")
    .eq("apbdes_id", apbdes.data.id)
    .order("anggaran", { ascending: false });
  if (error) {
    throw error;
  }
  const pos: BarisPos[] = (data ?? []).map((r) => {
    const pr = r.proyek as unknown as { id: string; nama: string }[] | { id: string; nama: string } | null;
    return {
      id: r.id,
      bidangId: r.bidang_id,
      nama: r.nama,
      keterangan: r.keterangan,
      anggaran: Number(r.anggaran),
      realisasi: Number(r.realisasi),
      proyek: Array.isArray(pr) ? (pr[0] ?? null) : pr,
    };
  });
  return { apbdesId: apbdes.data.id as string, tahun: apbdes.data.tahun as number, pendapatan: Number(apbdes.data.pendapatan), bidang: bidang.data ?? [], pos };
}

/** Satu pos + desa pemiliknya (untuk cek RULE-11 sebelum ubah/hapus). */
export async function ambilPos(id: string): Promise<(BarisPos & { desaId: string }) | null> {
  const db = await supabaseSesi();
  const { data, error } = await db
    .from("pos_anggaran")
    .select("id, bidang_id, nama, keterangan, anggaran, realisasi, apbdes!inner(desa_id), proyek(id, nama)")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }
  const pr = data.proyek as unknown as { id: string; nama: string }[] | { id: string; nama: string } | null;
  return {
    id: data.id,
    bidangId: data.bidang_id,
    nama: data.nama,
    keterangan: data.keterangan,
    anggaran: Number(data.anggaran),
    realisasi: Number(data.realisasi),
    proyek: Array.isArray(pr) ? (pr[0] ?? null) : pr,
    desaId: (data.apbdes as unknown as { desa_id: string }).desa_id,
  };
}

/** Insert lewat sesi admin: RLS admin_tulis + trigger jejak (RULE-08). */
export async function simpanPosBaru(p: { apbdes_id: string; bidang_id: number; nama: string; keterangan: string | null; anggaran: number; realisasi: number }) {
  const db = await supabaseSesi();
  const { data, error } = await db.from("pos_anggaran").insert(p).select("id").single();
  if (error) {
    throw error;
  }
  return data.id as string;
}

/** Ubah anggaran/realisasi; kembalikan jumlah baris yang berubah (0 = ditolak RLS). */
export async function ubahPosDb(id: string, patch: { anggaran?: number; realisasi?: number }): Promise<number> {
  const db = await supabaseSesi();
  const { data, error } = await db.from("pos_anggaran").update(patch).eq("id", id).select("id");
  if (error) {
    throw error;
  }
  return data?.length ?? 0;
}

/** Hapus pos; "dipakai" bila masih terhubung ke proyek (foreign key). */
export async function hapusPosDb(id: string): Promise<"ok" | "dipakai" | "ditolak"> {
  const db = await supabaseSesi();
  const { data, error } = await db.from("pos_anggaran").delete().eq("id", id).select("id");
  if (error) {
    if (error.code === "23503") {
      return "dipakai";
    }
    throw error;
  }
  return data?.length ? "ok" : "ditolak";
}
