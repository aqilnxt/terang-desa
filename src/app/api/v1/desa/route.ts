import { NextResponse } from "next/server";
import { dataBeranda } from "@/server/services/portal";

/** API-01 — peringkat desa + proyek beralarm untuk beranda. */
export async function GET() {
  try {
    const b = await dataBeranda();
    return NextResponse.json({
      data: {
        desa: b.desa,
        perluDiperhatikan: b.perluDiperhatikan,
      },
    });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
