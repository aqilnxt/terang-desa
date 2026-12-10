import "server-only";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** Cookie sesi hanya dibaca server (tanpa klien Supabase di browser): httpOnly, Secure di produksi (TDD Security). @supabase/ssr tidak meneruskan httpOnly dari cookieOptions, jadi dipaksa saat menulis. */
export const OPSI_COOKIE = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const };

/** Klien dengan sesi pengguna (cookie). Dipakai untuk semua akses yang dibatasi RLS (TDD ADR-02). */
export async function supabaseSesi() {
  // sesi selalu butuh request sungguhan; supabase-js membaca Date.now() saat memuat sesi (Cache Components menolaknya saat prerender)
  await connection();
  const toko = await cookies();
  return createServerClient(URL, ANON, {
    cookies: {
      getAll: () => toko.getAll(),
      setAll: (daftar) => {
        try {
          daftar.forEach(({ name, value, options }) => toko.set(name, value, { ...options, ...OPSI_COOKIE }));
        } catch {
          // dipanggil dari Server Component: cookie tidak bisa ditulis, sesi diperbarui di route handler
        }
      },
    },
  });
}

/** Klien publik tanpa sesi untuk data baca-publik. */
export function supabasePublik() {
  return createClient(URL, ANON, { auth: { persistSession: false } });
}

/** Service role: hanya untuk insert laporan publik, nomor tiket, batas laporan (TDD ADR-02). Jangan dipakai untuk akses internal. */
export function supabaseLayanan() {
  return createClient(URL, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}
