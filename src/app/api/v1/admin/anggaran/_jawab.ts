import { NextResponse } from "next/server";

const STATUS = { VALIDATION_ERROR: 400, FORBIDDEN: 403, NOT_FOUND: 404, POS_IN_USE: 409 } as const;

/** Jawaban gagal bersama untuk API-13/14/15 (teks UI-UX §5.1). */
export function jawabGagal(h: { code: keyof typeof STATUS; fields?: Record<string, string>; proyek?: string }) {
  const message = {
    VALIDATION_ERROR: "Periksa isian yang ditandai.",
    FORBIDDEN: "Kamu tidak punya akses ke data ini.",
    NOT_FOUND: "Pos anggaran tidak ditemukan.",
    POS_IN_USE: `Pos ini dipakai proyek ${h.proyek ?? ""}. Hapus atau pindahkan proyeknya dulu.`,
  }[h.code];
  return NextResponse.json({ error: { code: h.code, message, ...(h.fields && { fields: h.fields }) } }, { status: STATUS[h.code] });
}

export const gangguan = () => NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
