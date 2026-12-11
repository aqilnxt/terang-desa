import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { KelolaProyek } from "@/components/admin/KelolaProyek";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { ButtonLink } from "@/components/ui/Button";
import { SkeletonBaris } from "@/components/ui/Feedback";
import { FILTER_STATUS, type FilterStatus } from "@/lib/proyek";
import { sesiInternal } from "@/server/services/auth";
import { dataKelolaProyek } from "@/server/services/proyek";

export const metadata: Metadata = { title: "Kelola proyek · Terang Desa" };

/** SCR-11 KELOLA_PROYEK (S-11, form S-11a, progres S-11b, QR S-11c, toast S-11d). */
export default function HalamanProyekAdmin({ searchParams }: PageProps<"/admin/proyek">) {
  return (
    <Suspense fallback={<SkeletonBaris />}>
      <Isi searchParams={searchParams} />
    </Suspense>
  );
}

async function Isi({ searchParams }: Pick<PageProps<"/admin/proyek">, "searchParams">) {
  const p = await sesiInternal("admin_desa");
  const [d, q] = await Promise.all([dataKelolaProyek(p), searchParams]);
  if (!d) {
    return null;
  }
  const status = (FILTER_STATUS as readonly unknown[]).includes(q.status) ? (q.status as FilterStatus) : "semua";

  return (
    <ShellInternal
      peran="admin_desa"
      aktif="proyek"
      pengguna={p}
      lingkup={p.lingkup}
      judul="Proyek"
      aksi={
        <span className="hidden md:inline-flex">
          <ButtonLink href="/admin/proyek?tambah=1" varian="accent" ikon={<Plus className="size-5" strokeWidth={1.75} aria-hidden />}>
            Tambah proyek
          </ButtonLink>
        </span>
      }
    >
      <KelolaProyek
        proyek={d.proyek}
        bidang={d.bidang}
        pusat={d.pusat}
        situs={process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}
        bukaTambah={q.tambah === "1"}
        statusAwal={status}
      />
    </ShellInternal>
  );
}
