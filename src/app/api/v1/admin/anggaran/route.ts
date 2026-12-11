import { NextResponse } from "next/server";
import { cekApi } from "@/server/services/auth";
import { dataAnggaran } from "@/server/services/anggaran";

/** API-12 — bidang → pos anggaran tahun berjalan desa admin (FR-13). */
export async function GET() {
  try {
    const c = await cekApi("admin_desa");
    if (!c.ok) {
      return NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status });
    }
    const d = await dataAnggaran(c.pengguna);
    if (!d) {
      return NextResponse.json({ error: { code: "FORBIDDEN", message: "Kamu tidak punya akses ke data ini." } }, { status: 403 });
    }
    return NextResponse.json({ data: { tahun: d.tahun, bidang: d.bidang } });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
