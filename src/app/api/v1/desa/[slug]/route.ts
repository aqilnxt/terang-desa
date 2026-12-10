import { NextResponse } from "next/server";
import { dataDesa } from "@/server/services/portal";

/** API-02 — ringkasan APBDes, bidang, skor, dan proyek beralarm satu desa. */
export async function GET(_: Request, { params }: RouteContext<"/api/v1/desa/[slug]">) {
  const { slug } = await params;
  try {
    const h = await dataDesa(slug);
    if (!h) {
      return NextResponse.json({ error: { code: "NOT_FOUND", message: "Desa atau proyek ini tidak ada atau sudah dipindah." } }, { status: 404 });
    }
    const { id, slug: s, nama, wilayah, skor, tahun, pendapatan, belanja, realisasi, serapan, sisa, rataProgres, alarmAktif } = h.desa;
    return NextResponse.json({
      data: {
        desa: { id, slug: s, nama, wilayah, skor: skor.nilai, tingkat: skor.tingkat, peringkat: skor.peringkat, belanja, serapan, rataProgres, alarmAktif },
        apbdes: { tahun, pendapatan, belanja, realisasi, serapan, sisa, rataProgres },
        bidang: h.bidang,
        skor,
        proyekAlarm: h.proyekAlarm,
      },
    });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
