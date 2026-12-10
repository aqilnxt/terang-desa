import { Suspense } from "react";
import type { Metadata } from "next";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { sesiInternal } from "@/server/services/auth";

export const metadata: Metadata = { title: "Dasbor admin desa · Terang Desa" };

// shortcut: isi dasbor menyusul di langkah 13; halaman ini dulu menguji penjaga peran (FR-11)
export default function Halaman() {
  return (
    <Suspense fallback={null}>
      <Isi />
    </Suspense>
  );
}

async function Isi() {
  const p = await sesiInternal("admin_desa");
  return (
    <ShellInternal peran="admin_desa" aktif="dasbor" pengguna={p} lingkup={p.lingkup} judul="Dasbor">
      <p className="text-body-md text-text-secondary">Masuk sebagai {p.nama}, {p.jabatan}.</p>
    </ShellInternal>
  );
}
