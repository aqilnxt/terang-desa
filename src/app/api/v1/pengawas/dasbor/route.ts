import { NextResponse } from "next/server";
import { cekApi } from "@/server/services/auth";
import { ambilNamaLingkup } from "@/server/repositories/publik";
import { dataDasborPengawas } from "@/server/services/pengawas";

/** API-25 — dasbor pengawas (FR-19). Hanya baca, hanya wilayahnya (RULE-12). */
export async function GET() {
  try {
    const c = await cekApi("pengawas");
    if (!c.ok) {
      return NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status });
    }
    const d = await dataDasborPengawas(c.pengguna, await ambilNamaLingkup(null, c.pengguna.wilayahId));
    return NextResponse.json({ data: d });
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Ada gangguan. Coba lagi sebentar lagi." } }, { status: 500 });
  }
}
