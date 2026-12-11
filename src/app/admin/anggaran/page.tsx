import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { TabelAnggaran } from "@/components/admin/TabelAnggaran";
import { ButtonLink } from "@/components/ui/Button";
import { SkeletonBaris } from "@/components/ui/Feedback";
import { rupiahPendek, rupiahPenuh, tanggal } from "@/lib/format";
import { sesiInternal } from "@/server/services/auth";
import { dataAnggaran } from "@/server/services/anggaran";
import { ambilUpdateTerakhirDesa } from "@/server/repositories/publik";

export const metadata: Metadata = { title: "Kelola anggaran · Terang Desa" };

/** SCR-10 KELOLA_ANGGARAN (S-10, form S-10a, hapus S-10b). */
export default function HalamanAnggaran({ searchParams }: PageProps<"/admin/anggaran">) {
  return (
    <Suspense fallback={<SkeletonBaris />}>
      <Isi searchParams={searchParams} />
    </Suspense>
  );
}

async function Isi({ searchParams }: Pick<PageProps<"/admin/anggaran">, "searchParams">) {
  const p = await sesiInternal("admin_desa");
  const [d, q] = await Promise.all([dataAnggaran(p), searchParams]);
  if (!d) {
    return null;
  }
  const belanja = d.bidang.reduce((n, b) => n + b.anggaran, 0);
  const realisasi = d.bidang.reduce((n, b) => n + b.realisasi, 0);
  const terakhir = p.desaId ? await ambilUpdateTerakhirDesa(p.desaId) : null;
  const kartu = [
    { label: `Pendapatan ${d.tahun}`, nilai: rupiahPendek(d.pendapatan), ket: rupiahPenuh(d.pendapatan) },
    { label: `Belanja ${d.tahun}`, nilai: rupiahPendek(belanja), ket: `${rupiahPenuh(belanja)} · ${d.bidang.length} bidang` },
    { label: "Realisasi", nilai: rupiahPendek(realisasi), ket: `${belanja ? Math.floor((realisasi * 100) / belanja) : 0}% dari belanja${terakhir ? ` · s.d. ${tanggal(terakhir)}` : ""}` },
  ];

  return (
    <ShellInternal
      peran="admin_desa"
      aktif="anggaran"
      pengguna={p}
      lingkup={p.lingkup}
      judul="Anggaran"
      aksi={
        <span className="hidden md:inline-flex">
          <ButtonLink href="/admin/anggaran?tambah=1" varian="accent" ikon={<Plus className="size-5" strokeWidth={1.75} aria-hidden />}>
            Tambah pos
          </ButtonLink>
        </span>
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        {kartu.map((k) => (
          <section key={k.label} className="flex flex-col gap-1 rounded-xl bg-surface p-5">
            <h2 className="text-body-md text-text-secondary">{k.label}</h2>
            <p className="tnum text-kpi">{k.nilai}</p>
            <p className="tnum text-label-sm font-normal text-text-secondary">{k.ket}</p>
          </section>
        ))}
      </div>
      <div className="md:hidden">
        <ButtonLink href="/admin/anggaran?tambah=1" varian="accent" penuh ikon={<Plus className="size-5" strokeWidth={1.75} aria-hidden />}>
          Tambah pos
        </ButtonLink>
      </div>
      <TabelAnggaran bidang={d.bidang} pelaku={p.nama} bukaTambah={q.tambah === "1"} />
    </ShellInternal>
  );
}
