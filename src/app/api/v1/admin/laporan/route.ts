import { NextResponse, type NextRequest } from "next/server";
import { daftarLaporanAdmin } from "@/server/services/kelolaLaporan";
import { gangguan, tolak } from "../proyek/_jawab";

/** API-21 — laporan desa admin, saring status/kategori/q, halaman page/limit. */
export async function GET(req: NextRequest) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const sp = req.nextUrl.searchParams;
    const { laporan, jumlah } = await daftarLaporanAdmin(c.pengguna, { status: sp.get("status") ?? undefined, kategori: sp.get("kategori") ?? undefined, q: sp.get("q") ?? undefined });
    const page = Math.max(1, Number(sp.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(sp.get("limit")) || 20));
    return NextResponse.json({ data: laporan.slice((page - 1) * limit, page * limit), meta: { jumlah, page, limit, total: laporan.length } });
  } catch {
    return gangguan();
  }
}
