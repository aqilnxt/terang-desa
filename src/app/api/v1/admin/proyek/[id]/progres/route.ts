import { NextResponse } from "next/server";
import { MAKS_FOTO_PROGRES } from "@/lib/proyek";
import { alarmDari, tambahProgres } from "@/server/services/proyek";
import { gangguan, jawabGagal, tolak } from "../../_jawab";

// isian teks + foto maksimal; badan lebih besar ditolak sebelum dibaca
const MAKS_BADAN = MAKS_FOTO_PROGRES * 5 * 1024 * 1024 + 64 * 1024;

/** API-19 — update progres fisik (multipart: progres, catatan, foto[] 1–5); dana terpakai tidak diubah (RULE-07). */
export async function POST(req: Request, { params }: RouteContext<"/api/v1/admin/proyek/[id]/progres">) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    if (Number(req.headers.get("content-length") ?? 0) > MAKS_BADAN) {
      return jawabGagal({ code: "FILE_TOO_LARGE", fields: { foto: "Total foto terlalu besar" } });
    }
    const h = await tambahProgres(c.pengguna, (await params).id, await req.formData());
    if (!h.ok) {
      return jawabGagal(h);
    }
    return NextResponse.json({ data: { progres: h.proyek.progres, updateTerakhir: h.proyek.updateTerakhir, alarm: alarmDari(h.proyek) } }, { status: 201 });
  } catch {
    return gangguan();
  }
}
