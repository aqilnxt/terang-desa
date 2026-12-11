import { NextResponse } from "next/server";
import { cekApi } from "@/server/services/auth";
import { tambahPos } from "@/server/services/anggaran";
import { gangguan, jawabGagal } from "../_jawab";

/** API-13 — tambah pos anggaran; jejak ditulis trigger (RULE-08). */
export async function POST(req: Request) {
  try {
    const c = await cekApi("admin_desa");
    if (!c.ok) {
      return NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status });
    }
    const h = await tambahPos(c.pengguna, await req.json().catch(() => ({})));
    return h.ok ? NextResponse.json({ data: { id: h.id } }, { status: 201 }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}
