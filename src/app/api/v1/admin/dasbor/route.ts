import { NextResponse } from "next/server";
import { penggunaSesi } from "@/server/services/auth";
import { dataDasborAdmin } from "@/server/services/admin";

/** API-11 — dasbor admin desa (FR-12). Hanya admin_desa, hanya desanya sendiri (RULE-11). */
export async function GET() {
  try {
    const p = await penggunaSesi();
    if (!p) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Sesi kamu sudah berakhir. Silakan masuk lagi." } }, { status: 401 });
    }
    if (p.peran !== "admin_desa") {
      return NextResponse.json({ error: { code: "FORBIDDEN", message: "Kamu tidak punya akses ke data ini." } }, { status: 403 });
    }
    const d = await dataDasborAdmin(p);
    if (!d) {
      return NextResponse.json({ error: { code: "FORBIDDEN", message: "Kamu tidak punya akses ke data ini." } }, { status: 403 });
    }
    return NextResponse.json({
      data: {
        alarm: { jumlah: d.alarm.length, proyek: d.alarm },
        serapan: { persen: d.desa.serapan, realisasi: d.desa.realisasi, belanja: d.desa.belanja },
        serapanBulanan: d.serapanBulanan,
        laporanBaru: d.laporan.filter((l) => l.status === "diterima"),
        targetTerdekat: d.targetTerdekat,
        proyek: d.proyekBerjalan,
      },
    });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
