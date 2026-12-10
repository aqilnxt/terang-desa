import "server-only";
import {
  ambilDaftarDesa,
  ambilFotoTerbaru,
  ambilProyekAlarm,
  ambilProyekPapan,
  ambilTahunApbdes,
  ambilUpdateTerakhir,
  type BarisDesa,
  type BarisProyek,
} from "@/server/repositories/publik";

export type ProyekKartu = BarisProyek & { foto: string | null };

export type Beranda = {
  tahun: number | null;
  wilayah: string;
  updateTerakhir: string | null;
  desa: BarisDesa[];
  perluDiperhatikan: ProyekKartu[];
  papan: (BarisProyek & { desaNama: string }) | null;
};

const MAKS_PERLU_DIPERHATIKAN = 2;

/** Urutan "Perlu diperhatikan" (FR-01): selisih terbesar, lalu yang paling lama tanpa update. */
function urutAlarm(a: BarisProyek, b: BarisProyek) {
  return b.selisihPoin - a.selisihPoin || b.hariTanpaUpdate - a.hariTanpaUpdate;
}

/** Data beranda portal (FR-01, API-01). */
export async function dataBeranda(): Promise<Beranda> {
  const [desa, alarm, papan, updateTerakhir, tahun] = await Promise.all([
    ambilDaftarDesa(),
    ambilProyekAlarm(),
    // Papan contoh di "Cara kerja" memakai proyek Rabat beton Sukamaju (sama dengan kanvas S-01)
    ambilProyekPapan("sukamaju", "RBT-03"),
    ambilUpdateTerakhir(),
    ambilTahunApbdes(),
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
  };
}
