// Aturan isian laporan warga (FR-06, SRS 1.2). Dipakai form (UX) dan server (penentu).

export const KATEGORI = {
  pekerjaan_mangkrak: "Pekerjaan mangkrak",
  barang_tidak_sesuai: "Barang tidak sesuai",
  lainnya: "Lainnya",
} as const;
export type Kategori = keyof typeof KATEGORI;

export const MIN_KETERANGAN = 20;
export const MAKS_KETERANGAN = 1000;
export const MAKS_FOTO = 3;
export const MAKS_UKURAN_FOTO = 5 * 1024 * 1024;
export const TIPE_FOTO = ["image/jpeg", "image/png"];

export type IsianLaporan = {
  kategori: string;
  keterangan: string;
  lat: number | null;
  lng: number | null;
  nama: string;
  whatsapp: string;
  foto: { type: string; size: number }[];
};

/** Nomor seluler Indonesia: diawali 08 atau 628, 10–15 digit (spasi dan tanda hubung diabaikan). */
export function waValid(nomor: string): boolean {
  return /^(08|628)\d+$/.test(nomor) && nomor.length >= 10 && nomor.length <= 15;
}

export function rapikanWa(nomor: string): string {
  return nomor.replace(/[\s-]/g, "");
}

/** Semua isian yang salah sekaligus (FR-06 Behavior 1). Teks error dari UI-UX §5.1. */
export function validasiLaporan(x: IsianLaporan): Record<string, string> {
  const e: Record<string, string> = {};
  if (!(x.kategori in KATEGORI)) {
    e.kategori = "Pilih kategori laporan";
  }
  const ket = x.keterangan.trim();
  if (ket.length < MIN_KETERANGAN) {
    e.keterangan = `Keterangan minimal ${MIN_KETERANGAN} karakter`;
  } else if (ket.length > MAKS_KETERANGAN) {
    e.keterangan = `Keterangan maksimal ${MAKS_KETERANGAN} karakter`;
  }
  if (x.lat === null || x.lng === null || Math.abs(x.lat) > 90 || Math.abs(x.lng) > 180) {
    e.lokasi = "Tandai titik lokasi di peta";
  }
  const nama = x.nama.trim();
  if (nama && (nama.length < 2 || nama.length > 80)) {
    e.nama = "Nama 2–80 karakter";
  }
  const wa = rapikanWa(x.whatsapp);
  if (wa && !waValid(wa)) {
    e.whatsapp = "Nomor WhatsApp belum benar, contoh 0812 3456 7890";
  }
  if (x.foto.length > MAKS_FOTO) {
    e.foto = `Maksimal ${MAKS_FOTO} foto`;
  } else {
    const salahTipe = x.foto.find((f) => !TIPE_FOTO.includes(f.type));
    const besar = x.foto.find((f) => f.size > MAKS_UKURAN_FOTO);
    if (salahTipe) {
      e.foto = "Foto harus berformat JPG atau PNG";
    } else if (besar) {
      e.foto = `Ukuran foto ${(besar.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB melebihi batas 5 MB`;
    }
  }
  return e;
}

/** Tipe dari isi berkas, bukan dari nama atau tipe kiriman klien. */
export function tipeAsli(b: Uint8Array): "image/jpeg" | "image/png" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    return "image/jpeg";
  }
  if ([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((x, i) => b[i] === x)) {
    return "image/png";
  }
  return null;
}

// Status laporan hanya maju (RULE-04, FR-18).
export const STATUS_LAPORAN = ["diterima", "ditinjau", "ditanggapi", "selesai"] as const;
export type StatusLaporan = (typeof STATUS_LAPORAN)[number];
export const LABEL_STATUS: Record<StatusLaporan, string> = { diterima: "Diterima", ditinjau: "Ditinjau", ditanggapi: "Ditanggapi", selesai: "Selesai" };
export const MIN_BALASAN = 10;
export const MAKS_BALASAN = 1000;

/** Status sesudah `lama` yang boleh dipilih (boleh melompat maju). */
export function statusBerikut(lama: StatusLaporan): StatusLaporan[] {
  return STATUS_LAPORAN.slice(STATUS_LAPORAN.indexOf(lama) + 1);
}

/** Validasi ubah status + balasan (FR-18). `mundur` = status bukan sesudah status sekarang. */
export function validasiStatusLaporan(lama: StatusLaporan, x: { status?: unknown; balasan?: unknown }): { mundur: true } | { mundur: false; fields: Record<string, string> } {
  if (typeof x.status !== "string" || !(STATUS_LAPORAN as readonly string[]).includes(x.status)) {
    return { mundur: false, fields: { status: "Pilih status laporan" } };
  }
  if (!statusBerikut(lama).includes(x.status as StatusLaporan)) {
    return { mundur: true };
  }
  const fields: Record<string, string> = {};
  if (x.status === "ditanggapi" || x.status === "selesai") {
    const b = typeof x.balasan === "string" ? x.balasan.trim() : "";
    if (b.length < MIN_BALASAN) {
      fields.balasan = `Balasan minimal ${MIN_BALASAN} karakter`;
    } else if (b.length > MAKS_BALASAN) {
      fields.balasan = `Balasan maksimal ${MAKS_BALASAN} karakter`;
    }
  }
  return { mundur: false, fields };
}
