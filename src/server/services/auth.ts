import "server-only";
import { redirect } from "next/navigation";
import { ambilNamaLingkup } from "@/server/repositories/publik";
import { catatGagal, cekKunci, keluar as keluarAuth, masuk as masukAuth, penggunaSesi, type Pengguna } from "@/server/repositories/auth";

export type { Pengguna };

const TUJUAN = { admin_desa: "/admin", pengawas: "/pengawas" } as const;

export type HasilMasuk =
  | { ok: true; pengguna: Pengguna; tujuan: string }
  | { ok: false; code: "VALIDATION_ERROR"; fields: Record<string, string> }
  | { ok: false; code: "INVALID_CREDENTIALS" }
  | { ok: false; code: "ACCOUNT_LOCKED"; sampai: string };

/** Masuk (FR-09) dengan kunci akun (FR-10, RULE-05, ADR-07). */
export async function masuk(email: unknown, password: unknown): Promise<HasilMasuk> {
  const fields: Record<string, string> = {};
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    fields.email = "Email belum benar";
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 72) {
    fields.password = "Kata sandi 8–72 karakter";
  }
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: "VALIDATION_ERROR", fields };
  }
  const e = (email as string).trim().toLowerCase();
  const terkunci = await cekKunci(e);
  if (terkunci) {
    return { ok: false, code: "ACCOUNT_LOCKED", sampai: terkunci };
  }
  const p = await masukAuth(e, password as string);
  if (!p) {
    const kunciBaru = await catatGagal(e);
    return kunciBaru ? { ok: false, code: "ACCOUNT_LOCKED", sampai: kunciBaru } : { ok: false, code: "INVALID_CREDENTIALS" };
  }
  return { ok: true, pengguna: p, tujuan: TUJUAN[p.peran] };
}

export const keluar = keluarAuth;
export { penggunaSesi };

/** Penjaga area internal (FR-11): tanpa sesi → halaman masuk; peran lain → dasbor perannya sendiri. */
export async function wajibPeran(peran: Pengguna["peran"]): Promise<Pengguna> {
  const p = await penggunaSesi();
  if (!p) {
    redirect("/masuk");
  }
  if (p.peran !== peran) {
    redirect(TUJUAN[p.peran]);
  }
  return p;
}

export function tujuanPeran(p: Pengguna): string {
  return TUJUAN[p.peran];
}

/** Pengguna + nama lingkup untuk ShellInternal. */
export async function sesiInternal(peran: Pengguna["peran"]): Promise<Pengguna & { lingkup: string }> {
  const p = await wajibPeran(peran);
  return { ...p, lingkup: await ambilNamaLingkup(p.desaId, p.wilayahId) };
}

export type CekApi = { ok: true; pengguna: Pengguna } | { ok: false; status: 401 | 403; code: "UNAUTHORIZED" | "FORBIDDEN"; message: string };

/** Penjaga route handler internal (FR-11): sesi wajib, peran harus cocok. */
export async function cekApi(peran: Pengguna["peran"]): Promise<CekApi> {
  const p = await penggunaSesi();
  if (!p) {
    return { ok: false, status: 401, code: "UNAUTHORIZED", message: "Sesi kamu sudah berakhir. Silakan masuk lagi." };
  }
  if (p.peran !== peran) {
    return { ok: false, status: 403, code: "FORBIDDEN", message: "Kamu tidak punya akses ke data ini." };
  }
  return { ok: true, pengguna: p };
}
