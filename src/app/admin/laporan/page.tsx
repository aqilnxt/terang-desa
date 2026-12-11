import { Suspense } from "react";
import type { Metadata } from "next";
import { KelolaLaporan } from "@/components/admin/KelolaLaporan";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { SkeletonBaris } from "@/components/ui/Feedback";
import { sesiInternal } from "@/server/services/auth";
import { daftarLaporanAdmin } from "@/server/services/kelolaLaporan";

export const metadata: Metadata = { title: "Laporan warga · Terang Desa" };

/** SCR-12 KELOLA_LAPORAN (S-12, detail S-12a, kosong S-12b). */
export default function HalamanLaporanAdmin({ searchParams }: PageProps<"/admin/laporan">) {
  return (
    <Suspense fallback={<SkeletonBaris />}>
      <Isi searchParams={searchParams} />
    </Suspense>
  );
}

async function Isi({ searchParams }: Pick<PageProps<"/admin/laporan">, "searchParams">) {
  const p = await sesiInternal("admin_desa");
  const [{ laporan, jumlah }, q] = await Promise.all([daftarLaporanAdmin(p), searchParams]);
  return (
    <ShellInternal peran="admin_desa" aktif="laporan" pengguna={p} lingkup={p.lingkup} judul="Laporan warga" badge={{ laporan: jumlah.diterima + jumlah.ditinjau }}>
      <KelolaLaporan laporan={laporan} jumlah={jumlah} desa={p.lingkup} tiketAwal={typeof q.tiket === "string" ? q.tiket : null} />
    </ShellInternal>
  );
}
