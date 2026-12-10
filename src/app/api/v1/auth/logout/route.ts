import { NextResponse, type NextRequest } from "next/server";
import { keluar, penggunaSesi } from "@/server/services/auth";

/** API-10 — keluar (FR-11). Form HTML dari ShellInternal diarahkan ke halaman masuk, klien API dapat 204. */
export async function POST(req: NextRequest) {
  if (!(await penggunaSesi())) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Sesi kamu sudah berakhir. Silakan masuk lagi." } }, { status: 401 });
  }
  await keluar();
  if (req.headers.get("accept")?.includes("text/html")) {
    return NextResponse.redirect(new URL("/masuk", req.url), 303);
  }
  return new NextResponse(null, { status: 204 });
}
