import { NextResponse } from "next/server";
import { cekApi } from "@/server/services/auth";
import { hapusPos, ubahPos } from "@/server/services/anggaran";
import { gangguan, jawabGagal } from "../../_jawab";

type Ctx = RouteContext<"/api/v1/admin/anggaran/pos/[id]">;

/** API-14 — ubah anggaran/realisasi pos (minimal satu); dana terpakai proyek ikut berubah (RULE-07). */
export async function PATCH(req: Request, { params }: Ctx) {
  try {
    const c = await cekApi("admin_desa");
    if (!c.ok) {
      return NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status });
    }
    const body = await req.json().catch(() => ({}));
    const h = await ubahPos(c.pengguna, (await params).id, { anggaran: body?.anggaran, realisasi: body?.realisasi });
    if (!h.ok) {
      return jawabGagal(h);
    }
    const proyek = h.pos.proyek && { id: h.pos.proyek.id, danaTerpakai: h.pos.anggaran ? Math.floor((h.pos.realisasi * 100) / h.pos.anggaran) : 0 };
    return NextResponse.json({ data: { pos: h.pos, proyek } });
  } catch {
    return gangguan();
  }
}

/** API-15 — hapus pos; pos milik proyek → POS_IN_USE. */
export async function DELETE(_: Request, { params }: Ctx) {
  try {
    const c = await cekApi("admin_desa");
    if (!c.ok) {
      return NextResponse.json({ error: { code: c.code, message: c.message } }, { status: c.status });
    }
    const h = await hapusPos(c.pengguna, (await params).id);
    return h.ok ? new NextResponse(null, { status: 204 }) : jawabGagal(h);
  } catch {
    return gangguan();
  }
}
