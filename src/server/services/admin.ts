import "server-only";
import { ambilLaporanDesaAdmin, ambilSerapanBulanan, ambilSlugDesa, type BarisLaporanAdmin } from "@/server/repositories/admin";
import { ambilDesa, ambilFotoTerbaru, ambilProyekDesa, type BarisDesaDetail, type BarisProyek } from "@/server/repositories/publik";
import { urutProyek } from "@/lib/proyek";
import { hariLalu } from "@/lib/format";
import type { Pengguna } from "@/server/services/auth";

const SEPEKAN_HARI = 7;

export type DasborAdmin = {
  desa: BarisDesaDetail;
  alarm: BarisProyek[];
  serapanBulanan: { bulan: string; realisasi: number }[];
  laporan: BarisLaporanAdmin[];
  laporanSepekan: number;
  belumDitanggapi: number;
  targetTerdekat: BarisProyek | null;
  proyekBerjalan: (BarisProyek & { foto: string | null })[];
};

/** Dasbor admin desa (FR-12, API-11): hanya desa milik admin (RULE-11). Null bila desa tidak ditemukan. */
export async function dataDasborAdmin(p: Pengguna): Promise<DasborAdmin | null> {
  const slug = p.desaId ? await ambilSlugDesa(p.desaId) : null;
  const desa = slug ? await ambilDesa(slug) : null;
  if (!desa) {
    return null;
  }
  const [proyek, serapanBulanan, laporan] = await Promise.all([ambilProyekDesa(desa.id), ambilSerapanBulanan(desa.id, desa.tahun), ambilLaporanDesaAdmin(desa.id)]);
  const berjalan = urutProyek(proyek.filter((x) => x.status === "berjalan"));
  const foto = await ambilFotoTerbaru(berjalan.map((x) => x.id));
  // target terdekat: proyek berjalan yang targetnya belum lewat, paling dekat
  const akanDatang = berjalan.filter((x) => hariLalu(x.targetSelesai) <= 0).sort((a, b) => a.targetSelesai.localeCompare(b.targetSelesai));
  return {
    desa,
    alarm: urutProyek(proyek.filter((x) => x.alarm)),
    serapanBulanan,
    laporan,
    laporanSepekan: laporan.filter((l) => hariLalu(l.diterimaPada) < SEPEKAN_HARI).length,
    belumDitanggapi: laporan.filter((l) => l.status === "diterima" || l.status === "ditinjau").length,
    targetTerdekat: akanDatang[0] ?? null,
    proyekBerjalan: berjalan.map((x) => ({ ...x, foto: foto[x.id] ?? null })),
  };
}
