import { NextResponse } from "next/server";
import { masuk } from "@/server/services/auth";

const jam = (t: string) =>
  new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }).format(new Date(t)).replace(":", ".");

/** API-09 — masuk admin desa / pengawas; cookie sesi httpOnly lewat helper SSR Supabase. */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const h = await masuk(body?.email, body?.password);
    if (h.ok) {
      return NextResponse.json({ data: { peran: h.pengguna.peran, nama: h.pengguna.nama, tujuan: h.tujuan } });
    }
    if (h.code === "VALIDATION_ERROR") {
      return NextResponse.json({ error: { code: h.code, message: "Periksa email dan kata sandi.", fields: h.fields } }, { status: 400 });
    }
    if (h.code === "ACCOUNT_LOCKED") {
      return NextResponse.json({ error: { code: h.code, message: `Terlalu banyak percobaan. Coba lagi pukul ${jam(h.sampai)}.`, sampai: h.sampai } }, { status: 423 });
    }
    // pesan umum: tidak menyebut isian mana yang salah (FR-09 Behavior 1)
    return NextResponse.json({ error: { code: h.code, message: "Email atau kata sandi salah" } }, { status: 401 });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
