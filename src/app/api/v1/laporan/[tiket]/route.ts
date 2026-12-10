import { NextResponse } from "next/server";
import { lacakTiket } from "@/server/services/laporan";

/** API-06 — lacak tiket: status, langkah, balasan, isi laporan, foto signed URL; pelapor hanya anonim/bernama (RULE-10). */
export async function GET(_: Request, { params }: RouteContext<"/api/v1/laporan/[tiket]">) {
  try {
    const h = await lacakTiket((await params).tiket);
    if (!h.ok) {
      return h.code === "VALIDATION_ERROR"
        ? NextResponse.json({ error: { code: h.code, message: "Nomor tiket belum lengkap. Contoh: TD-2612-0417", fields: { tiket: "Nomor tiket belum lengkap. Contoh: TD-2612-0417" } } }, { status: 400 })
        : NextResponse.json({ error: { code: h.code, message: `Tiket ${h.tiket} tidak ditemukan` } }, { status: 404 });
    }
    const { bernama, ...l } = h.laporan;
    return NextResponse.json({ data: { ...l, proyek: h.proyek, pelapor: bernama ? "bernama" : "anonim" } });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
