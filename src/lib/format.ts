// Format angka dan tanggal sesuai UI-UX §3 (uang, tanggal) dan NFR-11 (Asia/Jakarta).

const ZONA = "Asia/Jakarta";

const ribuan = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const desimal = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const miliar = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Rp185.000.000 — tabel admin dan Papan proyek. */
export function rupiahPenuh(nilai: number): string {
  return `Rp${ribuan.format(nilai)}`;
}

/** Rp185 jt, Rp157,25 jt, Rp1,32 M — layar publik dan kartu 360. */
export function rupiahPendek(nilai: number): string {
  if (Math.abs(nilai) >= 1_000_000_000) {
    return `Rp${miliar.format(Math.round(nilai / 10_000_000) / 100)} M`;
  }
  if (Math.abs(nilai) >= 1_000_000) {
    return `Rp${desimal.format(nilai / 1_000_000)} jt`;
  }
  return rupiahPenuh(nilai);
}

export function persen(nilai: number): string {
  return `${nilai}%`;
}

/** 8 Des 2026 */
export function tanggal(waktu: string | Date): string {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: ZONA })
    .format(new Date(waktu))
    .replace(".", "");
}

/** 8 Des 2026 · 14.12 */
export function tanggalWaktu(waktu: string | Date): string {
  const jam = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: ZONA })
    .format(new Date(waktu))
    .replace(":", ".");
  return `${tanggal(waktu)} · ${jam}`;
}

/** Selisih hari kalender (zona Asia/Jakarta) dari `waktu` sampai sekarang. */
export function hariLalu(waktu: string | Date, sekarang: Date = new Date()): number {
  const hari = (d: Date) => new Date(d.toLocaleDateString("en-CA", { timeZone: ZONA })).getTime();
  return Math.round((hari(sekarang) - hari(new Date(waktu))) / 86_400_000);
}

/** Tahun berjalan di zona Asia/Jakarta (APBDes aktif). */
export function tahunIni(): number {
  return Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: ZONA }).format(new Date()));
}
