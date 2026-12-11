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

// Aturan isian kelola proyek (FR-14) dan update progres (FR-15). Dipakai form (UX) dan server (penentu).

export const MAKS_FOTO_PROGRES = 5;
const MAKS_ANGGARAN_PROYEK = 100_000_000_000;

export type IsianProyek = {
  nama?: unknown;
  bidangId?: unknown;
  lokasi?: unknown;
  lat?: unknown;
  lng?: unknown;
  anggaran?: unknown;
  tanggalMulai?: unknown;
  targetSelesai?: unknown;
  pelaksana?: unknown;
};

const teksPanjang = (v: unknown, min: number, maks: number) => typeof v === "string" && v.trim().length >= min && v.trim().length <= maks;
const tanggalValid = (v: unknown) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

/** Tambah (`lama` kosong: semua isian wajib) atau ubah (`lama` = nilai tersimpan, minimal satu isian berubah). */
export function validasiProyek(x: IsianProyek, lama?: Required<IsianProyek> & { realisasi: number }): Record<string, string> {
  const e: Record<string, string> = {};
  const diisi = Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined));
  if (lama && Object.keys(diisi).length === 0) {
    e.nama = "Ubah minimal satu isian";
    return e;
  }
  const v = { ...lama, ...diisi } as IsianProyek;
  if (!teksPanjang(v.nama, 3, 120)) {
    e.nama = "Nama proyek 3–120 karakter";
  }
  if (!Number.isInteger(v.bidangId) || (v.bidangId as number) < 1 || (v.bidangId as number) > 5) {
    e.bidangId = "Pilih bidang";
  }
  if (!teksPanjang(v.lokasi, 3, 160)) {
    e.lokasi = "Lokasi 3–160 karakter";
  }
  const adaTitik = v.lat !== null && v.lat !== undefined;
  if (adaTitik !== (v.lng !== null && v.lng !== undefined) || (adaTitik && (typeof v.lat !== "number" || typeof v.lng !== "number" || Math.abs(v.lat) > 90 || Math.abs(v.lng) > 180))) {
    e.titik = "Titik lokasi belum benar";
  }
  if (!Number.isInteger(v.anggaran) || (v.anggaran as number) <= 0 || (v.anggaran as number) > MAKS_ANGGARAN_PROYEK) {
    e.anggaran = "Anggaran berupa rupiah bulat lebih dari 0";
  } else if (lama && (v.anggaran as number) < lama.realisasi) {
    e.anggaran = "Anggaran tidak boleh kurang dari realisasi yang sudah tercatat";
  }
  if (!tanggalValid(v.tanggalMulai)) {
    e.tanggalMulai = "Isi tanggal mulai";
  }
  if (!tanggalValid(v.targetSelesai)) {
    e.targetSelesai = "Isi target selesai";
  } else if (!e.tanggalMulai && (v.targetSelesai as string) < (v.tanggalMulai as string)) {
    e.targetSelesai = "Target selesai harus sesudah tanggal mulai";
  }
  if (v.pelaksana !== undefined && v.pelaksana !== null && (typeof v.pelaksana !== "string" || v.pelaksana.trim().length > 120)) {
    e.pelaksana = "Pelaksana maksimal 120 karakter";
  }
  return e;
}

export type IsianProgres = { progres: unknown; catatan: unknown; foto: { type: string; size: number }[] };

/** Teks error dari UI-UX §5.1. */
export function validasiProgres(x: IsianProgres): Record<string, string> {
  const e: Record<string, string> = {};
  if (!Number.isInteger(x.progres) || (x.progres as number) < 0 || (x.progres as number) > 100) {
    e.progres = "Progres berupa angka bulat 0–100";
  }
  if (!teksPanjang(x.catatan, 20, 1000)) {
    e.catatan = typeof x.catatan === "string" && x.catatan.trim().length > 1000 ? "Catatan maksimal 1000 karakter" : "Catatan minimal 20 karakter";
  }
  const salahTipe = x.foto.find((f) => f.type !== "image/jpeg" && f.type !== "image/png");
  const besar = x.foto.find((f) => f.size > 5 * 1024 * 1024);
  if (x.foto.length === 0) {
    e.foto = "Tambahkan minimal 1 foto bukti";
  } else if (x.foto.length > MAKS_FOTO_PROGRES) {
    e.foto = `Maksimal ${MAKS_FOTO_PROGRES} foto`;
  } else if (salahTipe) {
    e.foto = "Foto harus berformat JPG atau PNG";
  } else if (besar) {
    e.foto = `Ukuran foto ${(besar.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB melebihi batas 5 MB`;
  }
  return e;
}

/** Kode papan unik per desa (FR-14 Behavior 1): huruf awal + konsonan kata pertama, lalu nomor urut. "Rabat beton…" → RBT-04 bila RBT-03 sudah ada. */
export function kodePapan(nama: string, ada: string[]): string {
  const kata = (nama.trim().split(/\s+/)[0] ?? "").toUpperCase().normalize("NFD").replace(/[^A-Z]/g, "");
  const awal = ((kata[0] ?? "") + kata.slice(1).replace(/[AEIOU]/g, "") + "XXX").slice(0, 3);
  const n = Math.max(0, ...ada.filter((k) => k.startsWith(`${awal}-`)).map((k) => Number(k.slice(4)) || 0)) + 1;
  return `${awal}-${String(n).padStart(2, "0")}`;
}
