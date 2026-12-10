// Buat akun login seed (TDD §9.3). Jalan setelah `supabase db reset`.
// Kata sandi dari SEED_PASSWORD di .env.local, tidak pernah di repo.
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const password = process.env.SEED_PASSWORD;

if (!url || !serviceKey || !password) {
  console.error("Isi NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, dan SEED_PASSWORD di .env.local");
  process.exit(1);
}

const db = createClient(url, serviceKey, { auth: { persistSession: false } });

const AKUN = [
  { email: "admin.mekarjaya@terangdesa.test", nama: "Wahyuni", jabatan: "Sekretaris Desa", peran: "admin_desa", desa: "mekarjaya" },
  { email: "admin.sukamaju@terangdesa.test", nama: "Sudarto", jabatan: "Sekretaris Desa", peran: "admin_desa", desa: "sukamaju" },
  { email: "admin.sidoluhur@terangdesa.test", nama: "Bambang Riyanto", jabatan: "Kaur Perencanaan", peran: "admin_desa", desa: "sidoluhur" },
  { email: "pengawas.mekarsari@terangdesa.test", nama: "Fajar Nugroho", jabatan: "Pendamping Desa Kecamatan Mekarsari", peran: "pengawas", wilayah: "Kecamatan Mekarsari" },
];

async function idDesa(slug) {
  const { data, error } = await db.from("desa").select("id").eq("slug", slug).single();
  if (error) throw error;
  return data.id;
}

async function idWilayah(nama) {
  const { data, error } = await db.from("wilayah").select("id").eq("nama", nama).single();
  if (error) throw error;
  return data.id;
}

async function userId(email) {
  const created = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (!created.error) {
    return created.data.user.id;
  }
  // sudah ada: cari lalu samakan kata sandi
  const { data, error } = await db.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  const user = data.users.find((u) => u.email === email);
  if (!user) throw created.error;
  await db.auth.admin.updateUserById(user.id, { password });
  return user.id;
}

for (const a of AKUN) {
  const id = await userId(a.email);
  const baris = {
    id,
    nama: a.nama,
    jabatan: a.jabatan,
    peran: a.peran,
    desa_id: a.desa ? await idDesa(a.desa) : null,
    wilayah_id: a.wilayah ? await idWilayah(a.wilayah) : null,
    gagal_masuk: 0,
    terkunci_sampai: null,
  };
  const { error } = await db.from("pengguna").upsert(baris);
  if (error) throw error;
  console.log(`ok  ${a.email} (${a.peran})`);
}
