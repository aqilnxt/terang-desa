import { NextResponse } from "next/server";
import type { IsianProyek } from "@/lib/proyek";
import { cekApi } from "@/server/services/auth";

const STATUS = { VALIDATION_ERROR: 400, FORBIDDEN: 403, NOT_FOUND: 404, FILE_TOO_LARGE: 413, UNSUPPORTED_FILE: 415 } as const;

/** Jawaban gagal bersama untuk API-16–API-20 (teks UI-UX §5.1). */
export function jawabGagal(h: { code: keyof typeof STATUS; fields?: Record<string, string> }) {
  const message = {
    VALIDATION_ERROR: "Periksa isian yang ditandai merah.",
    FORBIDDEN: "Kamu tidak punya akses ke data ini.",
    NOT_FOUND: "Proyek ini tidak ada atau sudah dipindah.",
    FILE_TOO_LARGE: h.fields?.foto ?? "Ukuran foto melebihi batas 5 MB",
    UNSUPPORTED_FILE: "Foto harus berformat JPG atau PNG",
  }[h.code];
  return NextResponse.json({ error: { code: h.code, message, ...(h.fields && { fields: h.fields }) } }, { status: STATUS[h.code] });
}

export const gangguan = () => NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });

/** Sesi admin desa wajib (FR-11): `jawab` terisi = ditolak (401/403). */
export async function tolak() {
  const c = await cekApi("admin_desa");
  return c.ok ? { pengguna: c.pengguna } : { jawab: NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status }) };
}

const KUNCI = ["nama", "bidangId", "lokasi", "lat", "lng", "anggaran", "tanggalMulai", "targetSelesai", "pelaksana"] as const;

/** Ambil hanya isian API-17 dari body JSON. */
export function isianDari(body: unknown): IsianProyek {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  return Object.fromEntries(KUNCI.filter((k) => b[k] !== undefined).map((k) => [k, b[k]]));
}
