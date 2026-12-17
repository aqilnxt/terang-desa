import "server-only";
import { supabasePublik } from "./supabase";

const URL_STORAGE = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/foto-progres`;

export function urlFotoProgres(path: string): string {
  return `${URL_STORAGE}/${path}`;
}

export type BarisDesa = {
  id: string;
  slug: string;
  nama: string;
  inisial: string;
  wilayah: string;
  skor: number;
  tingkat: "tinggi" | "sedang" | "rendah";
  peringkat: number;
  belanja: number;
  serapan: number;
  rataProgres: number;
  alarmAktif: number;
};

/** Desa + skor (v_desa_skor) + ringkasan (v_desa_ringkasan), urut peringkat. */
export async function ambilDaftarDesa(): Promise<BarisDesa[]> {
  const db = supabasePublik();
  const [desa, skor, ringkasan] = await Promise.all([
    db.from("desa").select("id, slug, nama, inisial, wilayah:wilayah_id(nama)"),
    db.from("v_desa_skor").select("desa_id, skor, tingkat, peringkat"),
    db.from("v_desa_ringkasan").select("desa_id, belanja, serapan, rata_progres, alarm_aktif"),
  ]);
  for (const r of [desa, skor, ringkasan]) {
    if (r.error) {
      throw r.error;
    }
  }
  return (desa.data ?? [])
    .map((d) => {
      const s = skor.data!.find((x) => x.desa_id === d.id);
      const g = ringkasan.data!.find((x) => x.desa_id === d.id);
      const w = d.wilayah as unknown as { nama: string } | null;
      return {
        id: d.id,
        slug: d.slug,
        nama: d.nama,
        inisial: d.inisial,
        wilayah: w?.nama ?? "",
        skor: s?.skor ?? 0,
        tingkat: s?.tingkat ?? "rendah",
        peringkat: s?.peringkat ?? 0,
        belanja: Number(g?.belanja ?? 0),
        serapan: g?.serapan ?? 0,
        rataProgres: g?.rata_progres ?? 0,
        alarmAktif: g?.alarm_aktif ?? 0,
      };
    })
    .sort((a, b) => a.peringkat - b.peringkat);
}

export type BarisProyek = {
  id: string;
  desaId: string;
  nama: string;
  lokasi: string;
  lat: number | null;
  lng: number | null;
  anggaran: number;
  realisasi: number;
  danaTerpakai: number;
  progres: number;
  status: "berjalan" | "selesai";
  alarm: boolean;
  selisihPoin: number;
  terlambatHari: number;
  hariTanpaUpdate: number;
  tanggalMulai: string;
  targetSelesai: string;
  pelaksana: string | null;
  kodePapan: string;
  sumberDana: string;
  updateTerakhir: string;
  bidangId: number;
  posId: string;
};

const KOLOM_PROYEK =
  "id, desa_id, pos_id, bidang_id, nama, lokasi, lat, lng, anggaran, realisasi, dana_terpakai, progres, status, alarm, selisih_poin, terlambat_hari, hari_tanpa_update, tanggal_mulai, target_selesai, pelaksana, kode_papan, sumber_dana, update_terakhir";

type Mentah = Record<string, unknown>;

function keProyek(r: Mentah): BarisProyek {
  return {
    id: r.id as string,
    desaId: r.desa_id as string,
    nama: r.nama as string,
    lokasi: r.lokasi as string,
    lat: r.lat === null ? null : Number(r.lat),
    lng: r.lng === null ? null : Number(r.lng),
    anggaran: Number(r.anggaran),
    realisasi: Number(r.realisasi),
    danaTerpakai: r.dana_terpakai as number,
    progres: r.progres as number,
    status: r.status as BarisProyek["status"],
    alarm: r.alarm as boolean,
    selisihPoin: r.selisih_poin as number,
    terlambatHari: r.terlambat_hari as number,
    hariTanpaUpdate: r.hari_tanpa_update as number,
    tanggalMulai: r.tanggal_mulai as string,
    targetSelesai: r.target_selesai as string,
    pelaksana: (r.pelaksana as string | null) ?? null,
    kodePapan: r.kode_papan as string,
    sumberDana: r.sumber_dana as string,
    updateTerakhir: r.update_terakhir as string,
    bidangId: r.bidang_id as number,
    posId: r.pos_id as string,
  };
}

/** Status semua proyek lintas desa, untuk angka kecamatan di beranda. */
export async function ambilStatusProyek(): Promise<BarisProyek["status"][]> {
  const { data, error } = await supabasePublik().from("v_proyek_status").select("status");
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => r.status as BarisProyek["status"]);
}

/** Semua proyek beralarm lintas desa (RULE-01). */
export async function ambilProyekAlarm(): Promise<BarisProyek[]> {
  const { data, error } = await supabasePublik().from("v_proyek_status").select(KOLOM_PROYEK).eq("alarm", true);
  if (error) {
    throw error;
  }
  return (data ?? []).map(keProyek);
}

/** Proyek tertentu berdasarkan nama dan desa, untuk contoh Papan proyek di beranda. */
export async function ambilProyekPapan(slugDesa: string, kodePapan: string): Promise<(BarisProyek & { desaNama: string }) | null> {
  const db = supabasePublik();
  const { data: desa } = await db.from("desa").select("id, nama").eq("slug", slugDesa).maybeSingle();
  if (!desa) {
    return null;
  }
  const { data, error } = await db.from("v_proyek_status").select(KOLOM_PROYEK).eq("desa_id", desa.id).eq("kode_papan", kodePapan).maybeSingle();
  if (error) {
    throw error;
  }
  return data ? { ...keProyek(data), desaNama: desa.nama } : null;
}

/** Foto progres terbaru per proyek. */
export async function ambilFotoTerbaru(proyekIds: string[]): Promise<Record<string, string>> {
  if (proyekIds.length === 0) {
    return {};
  }
  const { data, error } = await supabasePublik()
    .from("progres")
    .select("proyek_id, dibuat_pada, foto(path)")
    .in("proyek_id", proyekIds)
    .order("dibuat_pada", { ascending: false });
  if (error) {
    throw error;
  }
  const hasil: Record<string, string> = {};
  for (const p of data ?? []) {
    const foto = (p.foto as { path: string }[])[0];
    if (foto && !hasil[p.proyek_id]) {
      hasil[p.proyek_id] = urlFotoProgres(foto.path);
    }
  }
  return hasil;
}

/** Waktu data terakhir diperbarui (update proyek terbaru). */
export async function ambilUpdateTerakhir(): Promise<string | null> {
  const { data } = await supabasePublik().from("proyek").select("update_terakhir").order("update_terakhir", { ascending: false }).limit(1).maybeSingle();
  return data?.update_terakhir ?? null;
}

/** Tahun APBDes yang sedang berjalan. */
export async function ambilTahunApbdes(): Promise<number | null> {
  const { data } = await supabasePublik().from("apbdes").select("tahun").order("tahun", { ascending: false }).limit(1).maybeSingle();
  return data?.tahun ?? null;
}

export type BarisDesaDetail = {
  id: string;
  slug: string;
  nama: string;
  wilayah: string;
  tahun: number;
  pendapatan: number;
  belanja: number;
  realisasi: number;
  serapan: number;
  sisa: number;
  rataProgres: number;
  alarmAktif: number;
  skor: { nilai: number; tingkat: "tinggi" | "sedang" | "rendah"; kelengkapan: number; kebaruan: number; tindakLanjut: number; peringkat: number; dari: number };
};

/** Satu desa + ringkasan APBDes tahun berjalan + skor dan komponennya (FR-02, FR-23). Null bila slug atau APBDes tahun ini tidak ada. */
export async function ambilDesa(slug: string): Promise<BarisDesaDetail | null> {
  const db = supabasePublik();
  const { data: d, error } = await db.from("desa").select("id, slug, nama, wilayah_id, wilayah:wilayah_id(nama)").eq("slug", slug).maybeSingle();
  if (error) {
    throw error;
  }
  if (!d) {
    return null;
  }
  const [ringkasan, skor, dari] = await Promise.all([
    db.from("v_desa_ringkasan").select("tahun, pendapatan, belanja, realisasi, serapan, sisa, rata_progres, alarm_aktif").eq("desa_id", d.id).maybeSingle(),
    db.from("v_desa_skor").select("skor, tingkat, kelengkapan, kebaruan, tindak_lanjut, peringkat").eq("desa_id", d.id).maybeSingle(),
    db.from("desa").select("id", { count: "exact", head: true }).eq("wilayah_id", d.wilayah_id),
  ]);
  for (const r of [ringkasan, skor, dari]) {
    if (r.error) {
      throw r.error;
    }
  }
  const g = ringkasan.data;
  const s = skor.data;
  if (!g || !s) {
    return null;
  }
  return {
    id: d.id,
    slug: d.slug,
    nama: d.nama,
    wilayah: (d.wilayah as unknown as { nama: string } | null)?.nama ?? "",
    tahun: g.tahun,
    pendapatan: Number(g.pendapatan),
    belanja: Number(g.belanja),
    realisasi: Number(g.realisasi),
    serapan: g.serapan,
    sisa: Number(g.sisa),
    rataProgres: g.rata_progres,
    alarmAktif: g.alarm_aktif,
    skor: {
      nilai: s.skor,
      tingkat: s.tingkat,
      kelengkapan: s.kelengkapan,
      kebaruan: s.kebaruan,
      tindakLanjut: s.tindak_lanjut,
      peringkat: s.peringkat,
      dari: dari.count ?? 0,
    },
  };
}

/** Semua proyek satu desa. */
export async function ambilProyekDesa(desaId: string): Promise<BarisProyek[]> {
  const { data, error } = await supabasePublik().from("v_proyek_status").select(KOLOM_PROYEK).eq("desa_id", desaId);
  if (error) {
    throw error;
  }
  return (data ?? []).map(keProyek);
}

export type BarisBidang = { id: number; nama: string; anggaran: number; realisasi: number };

/** Anggaran dan realisasi per bidang APBDes satu desa pada satu tahun. */
export async function ambilBidang(desaId: string, tahun: number): Promise<BarisBidang[]> {
  const db = supabasePublik();
  const [bidang, pos] = await Promise.all([
    db.from("bidang").select("id, nama").order("id"),
    db.from("pos_anggaran").select("bidang_id, anggaran, realisasi, apbdes!inner(desa_id, tahun)").eq("apbdes.desa_id", desaId).eq("apbdes.tahun", tahun),
  ]);
  for (const r of [bidang, pos]) {
    if (r.error) {
      throw r.error;
    }
  }
  return (bidang.data ?? []).map((b) => {
    const milik = pos.data!.filter((p) => p.bidang_id === b.id);
    return {
      id: b.id,
      nama: b.nama,
      anggaran: milik.reduce((n, p) => n + Number(p.anggaran), 0),
      realisasi: milik.reduce((n, p) => n + Number(p.realisasi), 0),
    };
  });
}

/** Satu proyek + nama desa. */
export async function ambilProyek(id: string): Promise<(BarisProyek & { desaNama: string; desaSlug: string }) | null> {
  const { data, error } = await supabasePublik().from("v_proyek_status").select(`${KOLOM_PROYEK}, desa:desa_id(nama, slug)`).eq("id", id).maybeSingle();
  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }
  const d = data.desa as unknown as { nama: string; slug: string };
  return { ...keProyek(data), desaNama: d.nama, desaSlug: d.slug };
}

export type BarisRiwayat = { id: string; progres: number; catatan: string | null; dibuatPada: string; oleh: string; foto: string[] };

/** Riwayat progres satu proyek, terbaru dulu (FR-04 Behavior 2). */
export async function ambilRiwayat(proyekId: string): Promise<BarisRiwayat[]> {
  const { data, error } = await supabasePublik()
    .from("progres")
    .select("id, progres, catatan, oleh_nama, dibuat_pada, foto(path)")
    .eq("proyek_id", proyekId)
    .order("dibuat_pada", { ascending: false });
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({
    id: r.id,
    progres: r.progres,
    catatan: r.catatan,
    dibuatPada: r.dibuat_pada,
    oleh: r.oleh_nama,
    foto: (r.foto as { path: string }[]).map((f) => urlFotoProgres(f.path)),
  }));
}

export type BarisLaporanPublik = {
  tiket: string;
  kategori: "pekerjaan_mangkrak" | "barang_tidak_sesuai" | "lainnya";
  status: "diterima" | "ditinjau" | "ditanggapi" | "selesai";
  diterimaPada: string;
  dibalasPada: string | null;
  bernama: boolean;
};

/** Laporan warga satu proyek lewat v_laporan_publik, tanpa identitas pelapor (RULE-10). */
export async function ambilLaporanProyek(proyekId: string): Promise<BarisLaporanPublik[]> {
  const { data, error } = await supabasePublik()
    .from("v_laporan_publik")
    .select("tiket, kategori, status, diterima_pada, ditanggapi_pada, bernama")
    .eq("proyek_id", proyekId)
    .order("diterima_pada", { ascending: false });
  if (error) {
    throw error;
  }
  return (data ?? []).map((r) => ({
    tiket: r.tiket,
    kategori: r.kategori,
    status: r.status,
    diterimaPada: r.diterima_pada,
    dibalasPada: r.ditanggapi_pada,
    bernama: r.bernama,
  }));
}

export type BarisDesaRingkas = { id: string; slug: string; nama: string; lat: number | null; lng: number | null };

/** Desa dasar untuk form lapor. */
export async function ambilDesaRingkas(slug: string): Promise<BarisDesaRingkas | null> {
  const { data, error } = await supabasePublik().from("desa").select("id, slug, nama, lat, lng").eq("slug", slug).maybeSingle();
  if (error) {
    throw error;
  }
  return data ? { ...data, lat: data.lat === null ? null : Number(data.lat), lng: data.lng === null ? null : Number(data.lng) } : null;
}

/** Nama desa (admin) atau wilayah (pengawas) untuk top bar internal. */
export async function ambilNamaLingkup(desaId: string | null, wilayahId: string | null): Promise<string> {
  const db = supabasePublik();
  const { data } = desaId
    ? await db.from("desa").select("nama").eq("id", desaId).maybeSingle()
    : await db.from("wilayah").select("nama").eq("id", wilayahId ?? "").maybeSingle();
  return data ? (desaId ? `Desa ${data.nama}` : data.nama) : "";
}

/** Waktu update proyek terbaru satu desa. */
export async function ambilUpdateTerakhirDesa(desaId: string): Promise<string | null> {
  const { data } = await supabasePublik().from("proyek").select("update_terakhir").eq("desa_id", desaId).order("update_terakhir", { ascending: false }).limit(1).maybeSingle();
  return data?.update_terakhir ?? null;
}

export type BarisJejak = {
  id: string;
  waktu: string;
  pelaku: string;
  jabatan: string;
  aksi: string;
  jenis: "anggaran" | "proyek" | "laporan";
  objekId: string | null;
  objekTipe: string;
  objekNama: string;
  nilaiLama: string | null;
  nilaiBaru: string | null;
  satuan: "rupiah" | "persen" | "status" | "teks";
};

/** Jejak satu desa, terbaru dulu (RULE-09: hanya baca). q mencari nama objek atau pelaku. */
export async function ambilJejak(desaId: string, o: { jenis?: string; q?: string; dari: number; jumlah: number }): Promise<{ baris: BarisJejak[]; total: number; sejak: string | null }> {
  const db = supabasePublik();
  let kueri = db
    .from("jejak")
    .select("id, waktu, pelaku_nama, pelaku_jabatan, aksi, jenis, objek_id, objek_tipe, objek_nama, nilai_lama, nilai_baru, satuan", { count: "exact" })
    .eq("desa_id", desaId);
  if (o.jenis) {
    kueri = kueri.eq("jenis", o.jenis as BarisJejak["jenis"]);
  }
  if (o.q) {
    // karakter pemisah filter PostgREST dan wildcard dibuang dari masukan
    const aman = o.q.replace(/[%_,()*\\]/g, " ").trim();
    kueri = kueri.or(`objek_nama.ilike.%${aman}%,pelaku_nama.ilike.%${aman}%`);
  }
  const [hasil, awal] = await Promise.all([
    kueri.order("waktu", { ascending: false }).range(o.dari, o.dari + o.jumlah - 1),
    db.from("jejak").select("waktu").eq("desa_id", desaId).order("waktu", { ascending: true }).limit(1).maybeSingle(),
  ]);
  if (hasil.error) {
    throw hasil.error;
  }
  return {
    baris: (hasil.data ?? []).map((r) => ({
      id: r.id,
      waktu: r.waktu,
      pelaku: r.pelaku_nama,
      jabatan: r.pelaku_jabatan,
      aksi: r.aksi,
      jenis: r.jenis,
      objekId: r.objek_id,
      objekTipe: r.objek_tipe,
      objekNama: r.objek_nama,
      nilaiLama: r.nilai_lama,
      nilaiBaru: r.nilai_baru,
      satuan: r.satuan,
    })),
    total: hasil.count ?? 0,
    sejak: awal.data?.waktu ?? null,
  };
}
