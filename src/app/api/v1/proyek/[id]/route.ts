import { NextResponse } from "next/server";
import { dataProyek } from "@/server/services/portal";

/** API-04 — detail proyek, riwayat progres, foto sebelum-sesudah, laporan tanpa identitas pelapor. */
export async function GET(_: Request, { params }: RouteContext<"/api/v1/proyek/[id]">) {
  const { id } = await params;
  try {
    const h = await dataProyek(id);
    if (!h) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Desa atau proyek ini tidak ada atau sudah dipindah." } }, { status: 404 });
    }
    return NextResponse.json({ data: h });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
