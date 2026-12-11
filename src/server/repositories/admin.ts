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
  id: string;
  tiket: string;
  kategori: "pekerjaan_mangkrak" | "barang_tidak_sesuai" | "lainnya";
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
    .select("id, tiket, kategori, status, nama, diterima_pada, proyek:proyek_id(nama)")
    .eq("desa_id", desaId)
    .order("diterima_pada", { ascending: false });
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({
    id: r.id,
    tiket: r.tiket,
    kategori: r.kategori,
    status: r.status,
    nama: r.nama,
    proyek: (r.proyek as unknown as { nama: string } | null)?.nama ?? null,
    diterimaPada: r.diterima_pada,
  }));
}

export type DetailLaporanAdmin = BarisLaporanAdmin & {
  desaId: string;
  keterangan: string;
  lokasi: { lat: number; lng: number; label: string | null };
  whatsapp: string | null;
  langkah: { diterima: string; ditinjau: string | null; ditanggapi: string | null; selesai: string | null };
  balasan: { isi: string; oleh: string | null } | null;
  foto: string[];
  proyekData: { id: string; danaTerpakai: number; progres: number; targetSelesai: string; alarm: boolean } | null;
};

/** Satu laporan untuk admin desa (RLS admin_baca): data pelapor lengkap + signed URL foto 60 menit lewat policy admin_baca_foto_laporan (ADR-09, DEC-31). */
export async function ambilLaporanAdmin(id: string): Promise<DetailLaporanAdmin | null> {
  const db = await supabaseSesi();
  const { data: r, error } = await db
    .from("laporan")
    .select(
      "id, tiket, desa_id, kategori, status, nama, whatsapp, keterangan, lat, lng, lokasi_label, diterima_pada, ditinjau_pada, ditanggapi_pada, selesai_pada, balasan, dibalas_nama, proyek_id, proyek:proyek_id(nama), foto(path)",
    )
    .eq("id", id)
    .maybeSingle();
  if (error) {
    throw error;
  }
  if (!r) {
    return null;
  }
  const paths = (r.foto as { path: string }[]).map((f) => f.path).sort();
  let foto: string[] = [];
  if (paths.length > 0) {
    const { data: tanda, error: e } = await db.storage.from("foto-laporan").createSignedUrls(paths, 60 * 60);
    if (e) {
      throw e;
    }
    foto = tanda.flatMap((t) => (t.signedUrl ? [t.signedUrl] : []));
  }
  let proyekData: DetailLaporanAdmin["proyekData"] = null;
  if (r.proyek_id) {
    const { data: p } = await db.from("v_proyek_status").select("id, dana_terpakai, progres, target_selesai, alarm").eq("id", r.proyek_id).maybeSingle();
    proyekData = p ? { id: p.id, danaTerpakai: p.dana_terpakai, progres: p.progres, targetSelesai: p.target_selesai, alarm: p.alarm } : null;
  }
  return {
    id: r.id,
    tiket: r.tiket,
    desaId: r.desa_id,
    kategori: r.kategori,
    status: r.status,
    nama: r.nama,
    whatsapp: r.whatsapp,
    proyek: (r.proyek as unknown as { nama: string } | null)?.nama ?? null,
    diterimaPada: r.diterima_pada,
    keterangan: r.keterangan,
    lokasi: { lat: Number(r.lat), lng: Number(r.lng), label: r.lokasi_label },
    langkah: { diterima: r.diterima_pada, ditinjau: r.ditinjau_pada, ditanggapi: r.ditanggapi_pada, selesai: r.selesai_pada },
    balasan: r.balasan ? { isi: r.balasan, oleh: r.dibalas_nama } : null,
    foto,
    proyekData,
  };
}

/** Ubah status (+ balasan) lewat sesi admin; trigger laporan_status_maju menolak status mundur, jejak_laporan menulis jejak (RULE-04, RULE-08). */
export async function ubahLaporanDb(id: string, patch: { status: string; balasan?: string; dibalas_oleh?: string; dibalas_nama?: string }): Promise<"ok" | "mundur" | "ditolak"> {
  const db = await supabaseSesi();
  const { data, error } = await db.from("laporan").update(patch).eq("id", id).select("id");
  if (error) {
    if (error.message.includes("INVALID_TRANSITION")) {
      return "mundur";
    }
    throw error;
  }
  return data.length > 0 ? "ok" : "ditolak";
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

export type ProyekBaru = {
  desa_id: string;
  nama: string;
  lokasi: string;
  lat: number | null;
  lng: number | null;
  tanggal_mulai: string;
  target_selesai: string;
  pelaksana: string | null;
  kode_papan: string;
};

/** Pos proyek (realisasi 0) lalu proyeknya (FR-14 Behavior 1); jejak keduanya ditulis trigger (RULE-08). */
export async function simpanProyekBaru(pos: { apbdes_id: string; bidang_id: number; nama: string; keterangan: string; anggaran: number }, proyek: ProyekBaru): Promise<string> {
  const db = await supabaseSesi();
  const { data: p, error } = await db.from("pos_anggaran").insert({ ...pos, realisasi: 0 }).select("id").single();
  if (error) {
    throw error;
  }
  const { data, error: e } = await db.from("proyek").insert({ ...proyek, pos_id: p.id }).select("id").single();
  if (e) {
    // shortcut: dua insert tanpa transaksi, pos dihapus lagi bila proyek gagal (jejak tambah + hapus pos tetap ada); pindah ke fungsi SQL bila ini sering terjadi
    await db.from("pos_anggaran").delete().eq("id", p.id);
    throw e;
  }
  return data.id as string;
}

/** Ubah proyek + pos terhubungnya; 0 = ditolak RLS. */
export async function ubahProyekDb(id: string, posId: string, proyek: Partial<Omit<ProyekBaru, "desa_id" | "kode_papan">>, pos: { nama?: string; keterangan?: string; bidang_id?: number; anggaran?: number }): Promise<number> {
  const db = await supabaseSesi();
  if (Object.keys(proyek).length > 0) {
    const { data, error } = await db.from("proyek").update(proyek).eq("id", id).select("id");
    if (error) {
      throw error;
    }
    if (!data?.length) {
      return 0;
    }
  }
  if (Object.keys(pos).length > 0) {
    const { data, error } = await db.from("pos_anggaran").update(pos).eq("id", posId).select("id");
    if (error) {
      throw error;
    }
    return data?.length ?? 0;
  }
  return 1;
}

/** Foto ke bucket foto-progres (policy admin_unggah_progres), lalu entri progres + baris foto. Trigger memperbarui proyek dan jejak (RULE-08). */
export async function simpanProgres(
  proyekId: string,
  g: { progres: number; catatan: string; dibuat_oleh: string; oleh_nama: string },
  foto: { path: string; isi: Uint8Array; mime: string }[],
): Promise<void> {
  const db = await supabaseSesi();
  const simpan = db.storage.from("foto-progres");
  const terunggah: string[] = [];
  try {
    for (const f of foto) {
      const { error } = await simpan.upload(f.path, f.isi, { contentType: f.mime });
      if (error) {
        throw error;
      }
      terunggah.push(f.path);
    }
    const { data, error } = await db.from("progres").insert({ proyek_id: proyekId, ...g }).select("id").single();
    if (error) {
      throw error;
    }
    // shortcut: bila insert foto gagal, entri progres tetap ada tanpa foto (tidak ada policy hapus progres); pindah ke fungsi SQL bila perlu atomik
    const { error: e } = await db.from("foto").insert(foto.map((f) => ({ progres_id: data.id, path: f.path, mime: f.mime, ukuran: f.isi.byteLength })));
    if (e) {
      throw e;
    }
  } catch (err) {
    if (terunggah.length > 0) {
      await simpan.remove(terunggah);
    }
    throw err;
  }
}
