import "server-only";
import { ambilLaporanWilayah, ambilDesaWilayah, type BarisLaporanWilayah, type TitikDesa } from "@/server/repositories/pengawas";
import { ambilDaftarDesa, ambilProyekAlarm, type BarisDesa, type BarisProyek } from "@/server/repositories/publik";
import { urutProyek } from "@/lib/proyek";
import type { Pengguna } from "@/server/services/auth";

export type DesaWilayah = BarisDesa & Pick<TitikDesa, "lat" | "lng">;

export type DasborPengawas = {
  wilayah: { nama: string; belanja: number; serapan: number };
  desa: DesaWilayah[];
  alarm: (BarisProyek & { desaNama: string; desaSlug: string })[];
  laporan: (BarisLaporanWilayah & { desaNama: string; desaSlug: string; desaInisial: string })[];
};

/** Dasbor pengawas (FR-19, API-25): hanya desa di wilayahnya (RULE-12). Serapan wilayah = rata berbobot belanja. */
export async function dataDasborPengawas(p: Pengguna, namaWilayah: string): Promise<DasborPengawas> {
  const titik = await ambilDesaWilayah(p.wilayahId ?? "");
  const [semua, alarm, laporan] = await Promise.all([ambilDaftarDesa(), ambilProyekAlarm(), ambilLaporanWilayah()]);
  const desa = semua.flatMap((d) => {
    const t = titik.find((x) => x.id === d.id);
    return t ? [{ ...d, lat: t.lat, lng: t.lng }] : [];
  });
  const oleh = new Map(desa.map((d) => [d.id, d]));
  const belanja = desa.reduce((n, d) => n + d.belanja, 0);
  const serapan = belanja ? Math.floor(desa.reduce((n, d) => n + d.belanja * d.serapan, 0) / belanja) : 0;
  const nama = (id: string) => oleh.get(id)!;
  return {
    wilayah: { nama: namaWilayah, belanja, serapan },
    desa,
    alarm: urutProyek(alarm.filter((x) => oleh.has(x.desaId))).map((x) => ({ ...x, desaNama: nama(x.desaId).nama, desaSlug: nama(x.desaId).slug })),
    laporan: laporan.filter((l) => oleh.has(l.desaId)).map((l) => ({ ...l, desaNama: nama(l.desaId).nama, desaSlug: nama(l.desaId).slug, desaInisial: nama(l.desaId).inisial })),
  };
}
