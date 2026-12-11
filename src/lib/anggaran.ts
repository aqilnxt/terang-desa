// Aturan isian pos anggaran (FR-13). Dipakai form (UX) dan server (penentu).

export const MAKS_ANGGARAN = 100_000_000_000;

export type IsianPos = { bidangId?: unknown; nama?: unknown; keterangan?: unknown; anggaran?: unknown; realisasi?: unknown };

const bulat = (v: unknown) => typeof v === "number" && Number.isInteger(v);

/** Validasi tambah pos (semua isian) atau ubah (hanya anggaran/realisasi; `lama` = nilai tersimpan). */
export function validasiPos(x: IsianPos, mode: "tambah" | "ubah", lama?: { anggaran: number; realisasi: number }): Record<string, string> {
  const e: Record<string, string> = {};
  if (mode === "tambah") {
    if (!bulat(x.bidangId) || (x.bidangId as number) < 1 || (x.bidangId as number) > 5) {
      e.bidangId = "Pilih bidang";
    }
    const nama = typeof x.nama === "string" ? x.nama.trim() : "";
    if (nama.length < 3 || nama.length > 120) {
      e.nama = "Nama pos 3–120 karakter";
    }
    if (x.keterangan !== undefined && x.keterangan !== null && (typeof x.keterangan !== "string" || x.keterangan.trim().length > 200)) {
      e.keterangan = "Keterangan maksimal 200 karakter";
    }
  } else if (x.anggaran === undefined && x.realisasi === undefined) {
    e.anggaran = "Ubah anggaran atau realisasi";
  }
  const anggaran = x.anggaran === undefined ? lama?.anggaran : x.anggaran;
  const realisasi = x.realisasi === undefined ? lama?.realisasi : x.realisasi;
  if (!bulat(anggaran) || (anggaran as number) < 0 || (anggaran as number) > MAKS_ANGGARAN) {
    e.anggaran = "Anggaran berupa rupiah bulat, 0 sampai 100 miliar";
  }
  if (!bulat(realisasi) || (realisasi as number) < 0) {
    e.realisasi = "Realisasi berupa rupiah bulat, tidak boleh minus";
  } else if (!e.anggaran && (realisasi as number) > (anggaran as number)) {
    e.realisasi = "Realisasi tidak boleh melebihi anggaran";
  }
  return e;
}

/** "Rp157.250.000" / "157.250.000" → 157250000; kosong → undefined. */
export function bacaRupiah(teks: string): number | undefined {
  const angka = teks.replace(/[^\d]/g, "");
  return angka === "" ? undefined : Number(angka);
}
