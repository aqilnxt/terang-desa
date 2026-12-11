import { NextResponse } from "next/server";

const STATUS = { VALIDATION_ERROR: 400, FORBIDDEN: 403, NOT_FOUND: 404, INVALID_TRANSITION: 409 } as const;

/** Jawaban gagal bersama untuk API-21–API-23 (teks UI-UX §5.1). */
export function jawabGagal(h: { code: keyof typeof STATUS; fields?: Record<string, string> }) {
  const message = {
    VALIDATION_ERROR: "Periksa isian yang ditandai merah.",
    FORBIDDEN: "Kamu tidak punya akses ke data ini.",
    NOT_FOUND: "Laporan ini tidak ditemukan.",
    INVALID_TRANSITION: "Status laporan tidak bisa dikembalikan ke langkah sebelumnya.",
  }[h.code];
  return NextResponse.json({ error: { code: h.code, message, ...(h.fields && { fields: h.fields }) } }, { status: STATUS[h.code] });
}
