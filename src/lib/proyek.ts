// Saring, urut, dan hitung proyek per status (FR-03). Dipakai API-03 dan layar SCR-03.

export const FILTER_STATUS = ["semua", "alarm", "berjalan", "selesai"] as const;
export type FilterStatus = (typeof FILTER_STATUS)[number];
export const MAKS_CARI = 100;

type Proyek = { nama: string; lokasi: string; alarm: boolean; status: "berjalan" | "selesai" };

/** Kelompok tampilan: alarm adalah tanda tambahan, jadi "berjalan" di filter berarti berjalan tanpa alarm. */
export function kelompok(p: Proyek): Exclude<FilterStatus, "semua"> {
  return p.alarm ? "alarm" : p.status;
}

const URUTAN = { alarm: 0, berjalan: 1, selesai: 2 };

/** Alarm dulu, lalu berjalan, lalu selesai (FR-03 Behavior 1). Urutan dalam kelompok tetap. */
export function urutProyek<T extends Proyek>(daftar: T[]): T[] {
  return [...daftar].sort((a, b) => URUTAN[kelompok(a)] - URUTAN[kelompok(b)]);
}

export function hitungStatus(daftar: Proyek[]): Record<FilterStatus, number> {
  const n = { semua: daftar.length, alarm: 0, berjalan: 0, selesai: 0 };
  for (const p of daftar) {
    n[kelompok(p)]++;
  }
  return n;
}

/** Cari nama atau lokasi (tidak peka huruf besar) lalu saring status. */
export function saringProyek<T extends Proyek>(daftar: T[], q: string, status: FilterStatus): T[] {
  const kata = q.trim().toLowerCase();
  return daftar.filter(
    (p) =>
      (status === "semua" || kelompok(p) === status) &&
      (!kata || p.nama.toLowerCase().includes(kata) || p.lokasi.toLowerCase().includes(kata)),
  );
}
