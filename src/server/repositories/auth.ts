import "server-only";
import { supabasePublik, supabaseSesi } from "./supabase";

/** Jam terkunci atau null (RULE-05); email tak dikenal = null. */
export async function cekKunci(email: string): Promise<string | null> {
  const { data, error } = await supabasePublik().rpc("cek_kunci", { p_email: email });
  if (error) {
    throw error;
  }
  return data as string | null;
}

/** Tambah hitungan gagal; kembalikan jam terkunci bila kiriman ini mengunci akun. */
export async function catatGagal(email: string): Promise<string | null> {
  const { data, error } = await supabasePublik().rpc("catat_gagal_masuk", { p_email: email });
  if (error) {
    throw error;
  }
  return data as string | null;
}

export type Pengguna = {
  id: string;
  nama: string;
  jabatan: string;
  peran: "admin_desa" | "pengawas";
  desaId: string | null;
  wilayahId: string | null;
};

async function barisPengguna(db: Awaited<ReturnType<typeof supabaseSesi>>, id: string): Promise<Pengguna | null> {
  const { data, error } = await db.from("pengguna").select("id, nama, jabatan, peran, desa_id, wilayah_id").eq("id", id).maybeSingle();
  if (error) {
    throw error;
  }
  return data ? { id: data.id, nama: data.nama, jabatan: data.jabatan, peran: data.peran, desaId: data.desa_id, wilayahId: data.wilayah_id } : null;
}

/** Masuk dengan Supabase Auth; cookie sesi ditulis lewat helper SSR. Null bila email/kata sandi salah atau akun tanpa peran. */
export async function masuk(email: string, password: string): Promise<Pengguna | null> {
  const db = await supabaseSesi();
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    return null;
  }
  const p = await barisPengguna(db, data.user.id);
  if (!p) {
    await db.auth.signOut();
    return null;
  }
  const { error: e } = await db.rpc("reset_gagal_masuk");
  if (e) {
    throw e;
  }
  return p;
}

export async function keluar(): Promise<void> {
  const db = await supabaseSesi();
  await db.auth.signOut();
}

/** Pengguna dari sesi cookie (diverifikasi ke Supabase Auth), atau null. */
export async function penggunaSesi(): Promise<Pengguna | null> {
  const db = await supabaseSesi();
  const { data } = await db.auth.getUser();
  return data.user ? barisPengguna(db, data.user.id) : null;
}
