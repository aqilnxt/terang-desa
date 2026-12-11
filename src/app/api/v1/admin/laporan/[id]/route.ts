import { NextResponse } from "next/server";
import { detailLaporanAdmin, ubahStatusLaporan } from "@/server/services/kelolaLaporan";
import { gangguan, tolak } from "../../proyek/_jawab";
import { jawabGagal } from "../_jawab";

/** API-22 — detail laporan (nama/WhatsApp hanya admin desanya, RULE-10). */
export async function GET(_req: Request, { params }: RouteContext<"/api/v1/admin/laporan/[id]">) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const h = await detailLaporanAdmin(c.pengguna, (await params).id);
    return h.ok ? NextResponse.json({ data: h.laporan }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}

/** API-23 — status maju + balasan; mundur → 409 INVALID_TRANSITION. */
export async function PATCH(req: Request, { params }: RouteContext<"/api/v1/admin/laporan/[id]">) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const b = await req.json().catch(() => ({}));
    const h = await ubahStatusLaporan(c.pengguna, (await params).id, b && typeof b === "object" ? b : {});
    return h.ok ? NextResponse.json({ data: h.laporan }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}
