import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { OPSI_COOKIE } from "@/server/repositories/supabase";

/** Segarkan cookie sesi Supabase dan tolak area internal tanpa sesi (FR-11). Peran dicek lagi di layout dan route handler. */
export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const db = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (daftar) => {
        daftar.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        daftar.forEach(({ name, value, options }) => res.cookies.set(name, value, { ...options, ...OPSI_COOKIE }));
      },
    },
  });
  const { data } = await db.auth.getClaims();
  if (!data?.claims) {
    if (req.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Sesi kamu sudah berakhir. Silakan masuk lagi." } }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/masuk", req.url));
  }
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/pengawas/:path*", "/api/v1/admin/:path*", "/api/v1/pengawas/:path*"],
};
