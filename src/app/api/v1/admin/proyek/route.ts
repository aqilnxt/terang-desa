import { NextResponse, type NextRequest } from "next/server";
import { FILTER_STATUS, MAKS_CARI, type FilterStatus } from "@/lib/proyek";
import { daftarProyekAdmin, tambahProyek } from "@/server/services/proyek";
import { gangguan, isianDari, jawabGagal, tolak } from "./_jawab";

/** API-16 — proyek desa admin; `q` cari nama/lokasi, `status` semua/alarm/berjalan/selesai. */
export async function GET(req: NextRequest) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, MAKS_CARI);
    const s = req.nextUrl.searchParams.get("status") ?? "semua";
    const status: FilterStatus = (FILTER_STATUS as readonly string[]).includes(s) ? (s as FilterStatus) : "semua";
    return NextResponse.json({ data: await daftarProyekAdmin(c.pengguna, q, status) });
  } catch {
    return gangguan();
  }
}

/** API-17 — tambah proyek + pos anggaran terhubung + kode papan; jejak oleh trigger (RULE-08). */
export async function POST(req: Request) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const h = await tambahProyek(c.pengguna, isianDari(await req.json().catch(() => ({}))));
    return h.ok ? NextResponse.json({ data: h.proyek }, { status: 201 }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}
