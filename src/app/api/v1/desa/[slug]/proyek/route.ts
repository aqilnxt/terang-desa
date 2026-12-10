import { NextResponse, type NextRequest } from "next/server";
import { FILTER_STATUS, MAKS_CARI, saringProyek, type FilterStatus } from "@/lib/proyek";
import { dataProyekDesa } from "@/server/services/portal";

/** API-03 — daftar proyek satu desa + jumlah per status + titik peta. */
export async function GET(req: NextRequest, { params }: RouteContext<"/api/v1/desa/[slug]/proyek">) {
  const { slug } = await params;
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const status = req.nextUrl.searchParams.get("status") ?? "semua";
  const fields: Record<string, string> = {};
  if (q.length > MAKS_CARI) {
    fields.q = `Maksimal ${MAKS_CARI} karakter`;
  }
  if (!FILTER_STATUS.includes(status as FilterStatus)) {
    fields.status = `Salah satu: ${FILTER_STATUS.join(", ")}`;
  }
  if (Object.keys(fields).length > 0) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Parameter tidak valid.", fields } }, { status: 400 });
  }
  try {
    const h = await dataProyekDesa(slug);
    if (!h) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Desa atau proyek ini tidak ada atau sudah dipindah." } }, { status: 404 });
    }
    return NextResponse.json({ data: saringProyek(h.proyek, q, status as FilterStatus), meta: { jumlah: h.jumlah } });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
