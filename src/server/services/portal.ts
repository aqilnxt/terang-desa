import "server-only";
import {
  ambilBidang,
  ambilDaftarDesa,
  ambilDesa,
  ambilDesaRingkas,
  ambilFotoTerbaru,
  ambilProyekAlarm,
  ambilLaporanProyek,
  ambilProyek,
  ambilProyekDesa,
  ambilRiwayat,
  ambilProyekPapan,
  ambilStatusProyek,
  ambilTahunApbdes,
  ambilUpdateTerakhir,
  type BarisBidang,
  type BarisDesa,
  type BarisDesaDetail,
  type BarisLaporanPublik,
  type BarisRiwayat,
  type BarisProyek,
} from "@/server/repositories/publik";
import { hitungStatus, urutProyek, type FilterStatus } from "@/lib/proyek";

export type ProyekKartu = BarisProyek & { foto: string | null };

export type Beranda = {
  tahun: number | null;
  wilayah: string;
  updateTerakhir: string | null;
  desa: BarisDesa[];
  perluDiperhatikan: ProyekKartu[];
  papan: (BarisProyek & { desaNama: string }) | null;
  angka: { belanja: number; serapan: number; berjalan: number; selesai: number; alarm: number; desaAlarm: number };
};

const MAKS_PERLU_DIPERHATIKAN = 2;

/** Urutan "Perlu diperhatikan" (FR-01): selisih terbesar, lalu yang paling lama tanpa update. */
function urutAlarm(a: BarisProyek, b: BarisProyek) {
  return b.selisihPoin - a.selisihPoin || b.hariTanpaUpdate - a.hariTanpaUpdate;
}

/** Data beranda portal (FR-01, API-01). */
export async function dataBeranda(): Promise<Beranda> {
  const [desa, alarm, papan, updateTerakhir, tahun, status] = await Promise.all([
    ambilDaftarDesa(),
    ambilProyekAlarm(),
    // Papan contoh di "Cara kerja" memakai proyek Rabat beton Sukamaju (sama dengan kanvas S-01)
    ambilProyekPapan("sukamaju", "RBT-03"),
    ambilUpdateTerakhir(),
    ambilTahunApbdes(),
    ambilStatusProyek(),
  ]);
  const pilihan = alarm.sort(urutAlarm).slice(0, MAKS_PERLU_DIPERHATIKAN);
  const foto = await ambilFotoTerbaru(pilihan.map((p) => p.id));
  return {
    tahun,
    wilayah: desa[0]?.wilayah ?? "",
    updateTerakhir,
    desa,
    perluDiperhatikan: pilihan.map((p) => ({ ...p, foto: foto[p.id] ?? null })),
    papan,
    angka: {
      belanja: desa.reduce((n, d) => n + d.belanja, 0),
      serapan: desa.length ? Math.round(desa.reduce((n, d) => n + d.serapan, 0) / desa.length) : 0,
      berjalan: status.filter((s) => s === "berjalan").length,
      selesai: status.filter((s) => s === "selesai").length,
      alarm: alarm.length,
      desaAlarm: desa.filter((d) => d.alarmAktif > 0).length,
    },
  };
}

export type HalamanDesa = {
  desa: BarisDesaDetail;
  bidang: BarisBidang[];
  proyekAlarm: ProyekKartu[];
  proyekLain: ProyekKartu[];
  jumlahProyek: number;
  jumlahBerjalan: number;
  updateTerakhir: string | null;
  /** Proyek tanpa update > 30 hari (RULE-02 kebaruan), untuk keterangan skor. */
  proyekDiam: { jumlah: number; hariTerlama: number };
};

const BATAS_DIAM_HARI = 30;

/** Halaman desa (FR-02, FR-23, API-02). Null bila desa tidak ada. */
export async function dataDesa(slug: string): Promise<HalamanDesa | null> {
  const desa = await ambilDesa(slug);
  if (!desa) {
    return null;
  }
  const [proyek, bidang] = await Promise.all([ambilProyekDesa(desa.id), ambilBidang(desa.id, desa.tahun)]);
  const foto = await ambilFotoTerbaru(proyek.map((p) => p.id));
  const kartu = (p: BarisProyek): ProyekKartu => ({ ...p, foto: foto[p.id] ?? null });
  const diam = proyek.filter((p) => p.hariTanpaUpdate > BATAS_DIAM_HARI);
  return {
    desa,
    bidang,
    proyekAlarm: proyek.filter((p) => p.alarm).sort(urutAlarm).map(kartu),
    // FR-03: berjalan dulu, lalu selesai
    proyekLain: proyek
      .filter((p) => !p.alarm)
      .sort((a, b) => Number(a.status === "selesai") - Number(b.status === "selesai"))
      .map(kartu),
    jumlahProyek: proyek.length,
    jumlahBerjalan: proyek.filter((p) => p.status === "berjalan").length,
    updateTerakhir: proyek.reduce<string | null>((t, p) => (!t || p.updateTerakhir > t ? p.updateTerakhir : t), null),
    proyekDiam: { jumlah: diam.length, hariTerlama: Math.max(0, ...diam.map((p) => p.hariTanpaUpdate)) },
  };
}

export type HalamanProyekDesa = {
  desa: { nama: string; slug: string; tahun: number };
  proyek: ProyekKartu[];
  jumlah: Record<FilterStatus, number>;
  updateTerakhir: string | null;
};

/** Daftar proyek satu desa + jumlah per status + titik peta (FR-03, FR-05, API-03). Null bila desa tidak ada. */
export async function dataProyekDesa(slug: string): Promise<HalamanProyekDesa | null> {
  const desa = await ambilDesa(slug);
  if (!desa) {
    return null;
  }
  const proyek = await ambilProyekDesa(desa.id);
  const foto = await ambilFotoTerbaru(proyek.map((p) => p.id));
  return {
    desa: { nama: desa.nama, slug: desa.slug, tahun: desa.tahun },
    proyek: urutProyek(proyek.sort(urutAlarm)).map((p) => ({ ...p, foto: foto[p.id] ?? null })),
    jumlah: hitungStatus(proyek),
    updateTerakhir: proyek.reduce<string | null>((t, p) => (!t || p.updateTerakhir > t ? p.updateTerakhir : t), null),
  };
}

export type HalamanProyek = {
  proyek: BarisProyek & { desaNama: string; desaSlug: string };
  riwayat: BarisRiwayat[];
  /** Null bila kurang dari 2 entri berfoto (API-04). */
  sebelumSesudah: { sebelum: { url: string; tanggal: string }; sesudah: { url: string; tanggal: string } } | null;
  laporan: BarisLaporanPublik[];
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Detail proyek untuk halaman detail dan tujuan QR (FR-04, FR-22, API-04). Null bila id tidak ada. */
export async function dataProyek(id: string): Promise<HalamanProyek | null> {
  if (!UUID.test(id)) {
    return null;
  }
  const proyek = await ambilProyek(id);
  if (!proyek) {
    return null;
  }
  const [riwayat, laporan] = await Promise.all([ambilRiwayat(id), ambilLaporanProyek(id)]);
  const berfoto = riwayat.filter((r) => r.foto.length > 0);
  const awal = berfoto.at(-1);
  const akhir = berfoto[0];
  return {
    proyek,
    riwayat,
    sebelumSesudah:
      berfoto.length >= 2 && awal && akhir
        ? { sebelum: { url: awal.foto[0], tanggal: awal.dibuatPada }, sesudah: { url: akhir.foto[0], tanggal: akhir.dibuatPada } }
        : null,
    laporan,
  };
}

export type HalamanLapor =
  | { jenis: "pilih-desa"; desa: BarisDesa[]; tahun: number | null }
  | {
      jenis: "form";
      desa: { nama: string; slug: string; lat: number | null; lng: number | null };
      proyek: ProyekKartu[];
      proyekAwal: string | null;
    };

/** Data form lapor (SCR-05): proyek dari QR/detail, atau desa dari menu; tanpa keduanya → pilih desa. Null bila tidak ada. */
export async function dataLapor(proyekId: string | null, desaSlug: string | null): Promise<HalamanLapor | null> {
  let slug = desaSlug;
  if (proyekId) {
    const p = UUID.test(proyekId) ? await ambilProyek(proyekId) : null;
    if (!p) {
      return null;
    }
    slug = p.desaSlug;
  }
  if (!slug) {
    const [desa, tahun] = await Promise.all([ambilDaftarDesa(), ambilTahunApbdes()]);
    return { jenis: "pilih-desa", desa, tahun };
  }
  const desa = await ambilDesaRingkas(slug);
  if (!desa) {
    return null;
  }
  const proyek = urutProyek(await ambilProyekDesa(desa.id));
  const foto = await ambilFotoTerbaru(proyek.map((p) => p.id));
  return {
    jenis: "form",
    desa: { nama: desa.nama, slug: desa.slug, lat: desa.lat, lng: desa.lng },
    proyek: proyek.map((p) => ({ ...p, foto: foto[p.id] ?? null })),
    proyekAwal: proyekId,
  };
}
