import { LABEL_STATUS } from "@/lib/laporan";
import { rupiahPendek, tanggal } from "@/lib/format";

export const JENIS_JEJAK = ["semua", "anggaran", "proyek", "laporan"] as const;
export type JenisJejak = (typeof JENIS_JEJAK)[number];
export type Satuan = "rupiah" | "persen" | "status" | "teks";

/** Selisih baru − lama (API-07 `selisih`), hanya untuk rupiah dan persen; selain itu null. */
export function selisihJejak(satuan: Satuan, lama: string | null, baru: string | null): string | null {
  if ((satuan !== "rupiah" && satuan !== "persen") || lama === null || baru === null) {
    return null;
  }
  return String(Number(baru) - Number(lama));
}

/** Nilai jejak untuk tampilan: Rp157,25 jt, 55%, "Ditinjau", tanggal. null → "—". */
export function nilaiJejak(satuan: Satuan, v: string | null): string {
  if (v === null) {
    return "—";
  }
  if (satuan === "rupiah") {
    return rupiahPendek(Number(v));
  }
  if (satuan === "persen") {
    return `${v}%`;
  }
  if (satuan === "status") {
    return LABEL_STATUS[v as keyof typeof LABEL_STATUS] ?? v;
  }
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? tanggal(v) : v;
}

/** +Rp54,5 jt / −15 poin */
export function labelSelisih(satuan: Satuan, selisih: string | null): string | null {
  if (selisih === null) {
    return null;
  }
  const n = Number(selisih);
  const tanda = n < 0 ? "−" : "+";
  return satuan === "persen" ? `${tanda}${Math.abs(n)} poin` : `${tanda}${rupiahPendek(Math.abs(n))}`;
}
