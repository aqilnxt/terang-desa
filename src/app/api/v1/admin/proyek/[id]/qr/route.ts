import { type NextRequest } from "next/server";
import { qrProyek } from "@/server/services/proyek";
import { gangguan, jawabGagal, tolak } from "../../_jawab";

/** API-20 — QR berisi URL detail proyek; `format` png (bawaan, untuk unduh) atau svg (pratinjau). */
export async function GET(req: NextRequest, { params }: RouteContext<"/api/v1/admin/proyek/[id]/qr">) {
  try {
    const c = await tolak();
    if (c.jawab) {
      return c.jawab;
    }
    const format = req.nextUrl.searchParams.get("format") === "svg" ? "svg" : "png";
    const h = await qrProyek(c.pengguna, (await params).id, format);
    if (!h.ok) {
      return jawabGagal(h);
    }
    return new Response(typeof h.isi === "string" ? h.isi : new Uint8Array(h.isi), {
      headers: {
        "content-type": format === "svg" ? "image/svg+xml" : "image/png",
        "content-disposition": `inline; filename="qr-${h.kode}.${format}"`,
        "cache-control": "private, no-store",
      },
    });
  } catch {
    return gangguan();
  }
}
