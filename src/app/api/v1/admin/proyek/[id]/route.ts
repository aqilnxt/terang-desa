import { NextResponse } from "next/server";
import { ubahProyek } from "@/server/services/proyek";
import { gangguan, isianDari, jawabGagal, tolak } from "../_jawab";

/** API-18 — ubah proyek; isian API-17 semua opsional. */
export async function PATCH(req: Request, { params }: RouteContext<"/api/v1/admin/proyek/[id]">) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const h = await ubahProyek(c.pengguna, (await params).id, isianDari(await req.json().catch(() => ({}))));
    return h.ok ? NextResponse.json({ data: h.proyek }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}
