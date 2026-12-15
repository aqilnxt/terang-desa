import { NextResponse, type NextRequest } from "next/server";
import { MAKS_FOTO, MAKS_UKURAN_FOTO } from "@/lib/laporan";
import { kirimLaporan } from "@/server/services/laporan";

const PESAN = {
  VALIDATION_ERROR: "Laporan belum bisa dikirim. Periksa isian yang ditandai.",
  FILE_TOO_LARGE: "Ukuran foto melebihi batas 5 MB",
  UNSUPPORTED_FILE: "Foto harus berformat JPG atau PNG",
  RATE_LIMITED: "Kamu sudah mengirim 5 laporan dalam 1 jam. Coba lagi sebentar lagi.",
  NOT_FOUND: "Desa atau proyek ini tidak ada atau sudah dipindah.",
};
const STATUS = { VALIDATION_ERROR: 400, FILE_TOO_LARGE: 400, UNSUPPORTED_FILE: 400, RATE_LIMITED: 429, NOT_FOUND: 404 };
// isian teks + foto maksimal; badan lebih besar ditolak sebelum dibaca
const MAKS_BADAN = MAKS_FOTO * MAKS_UKURAN_FOTO + 64 * 1024;

/** API-05 — kirim laporan warga (multipart/form-data), publik tanpa login. */
export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > MAKS_BADAN) {
    return NextResponse.json({ error: { code: "FILE_TOO_LARGE", message: PESAN.FILE_TOO_LARGE, fields: { foto: "Total foto terlalu besar" } } }, { status: 413 });
  }
  // IP dari proxy (Vercel mengisi x-forwarded-for); hanya disimpan sebagai hash (RULE-06)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "tanpa-ip";
  try {
    const form = await req.formData().catch(() => null);
    if (!form) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: PESAN.VALIDATION_ERROR } }, { status: 400 });
    }
    const h = await kirimLaporan(form, req.nextUrl.searchParams.get("desa"), ip);
    if (h.ok) {
      return NextResponse.json({ data: { tiket: h.tiket, status: "diterima", diterimaPada: h.diterimaPada } }, { status: 201 });
    }
    return NextResponse.json({ error: { code: h.code, message: PESAN[h.code], ...("fields" in h ? { fields: h.fields } : {}) } }, { status: STATUS[h.code] });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
