import { NextResponse, type NextRequest } from "next/server";
import { dataJejak } from "@/server/services/jejak";

/** API-07 — jejak perubahan satu desa (FR-21). */
export async function GET(req: NextRequest, { params }: RouteContext<"/api/v1/desa/[slug]/jejak">) {
  try {
    const sp = req.nextUrl.searchParams;
    const h = await dataJejak((await params).slug, { jenis: sp.get("jenis") ?? undefined, q: sp.get("q") ?? undefined, page: sp.get("page") ?? undefined, limit: sp.get("limit") ?? undefined });
    if (!h.ok) {
      return h.code === "NOT_FOUND"
        ? NextResponse.json({ error: { code: "NOT_FOUND", message: "Desa atau proyek ini tidak ada atau sudah dipindah." } }, { status: 404 })
        : NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Periksa isian yang ditandai merah." } }, { status: 400 });
    }
    return NextResponse.json({ data: h.data, meta: h.meta });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
