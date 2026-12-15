import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { DaftarProyek } from "@/components/proyek/DaftarProyek";
import { JudulHalaman } from "@/components/ui/JudulHalaman";
import { SumberData } from "@/components/ui/SumberData";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { tanggal } from "@/lib/format";
import { dataProyekDesa } from "@/server/services/portal";

const BATAS_SELISIH = 30; // RULE-01 (a)

export async function generateMetadata({ params }: PageProps<"/desa/[slug]/proyek">): Promise<Metadata> {
  const h = await dataProyekDesa((await params).slug);
  return { title: h ? `Proyek Desa ${h.desa.nama} · Terang Desa` : "Halaman tidak ditemukan · Terang Desa" };
}

/** SCR-03 PROYEK_DESA (S-03-proyek, memuat S-03b). */
export default function HalamanProyekDesa({ params }: PageProps<"/desa/[slug]/proyek">) {
  return (
    <Suspense fallback={<IsiMemuat />}>
      <Isi params={params} />
    </Suspense>
  );
}

const KELAS_ISI = "flex min-h-dvh flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:px-8 lg:pb-16 lg:pt-8 xl:px-30 2xl:px-40";

async function Isi({ params }: Pick<PageProps<"/desa/[slug]/proyek">, "params">) {
  const h = await dataProyekDesa((await params).slug);
  if (!h) {
    notFound();
  }
  const { desa, jumlah } = h;
  const alarm = h.proyek.filter((p) => p.alarm);
  const deskripsi = [
    `${jumlah.semua} proyek tahun ${desa.tahun}`,
    alarm.length > 0 &&
      `${alarm.length} ditandai alarm${alarm.every((p) => p.selisihPoin > BATAS_SELISIH) ? " karena dana jauh di atas progres fisik" : ""}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <HeaderPublik desa={{ nama: desa.nama, slug: desa.slug }} aktif="proyek" />
      <main className={KELAS_ISI}>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-md">
          <Link href={`/desa/${desa.slug}`} className="text-text-secondary hover:text-text-primary">
            Desa {desa.nama}
          </Link>
          <ChevronRight className="size-3.5 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <span aria-current="page" className="font-semibold">
            Proyek
          </span>
        </nav>
        <JudulHalaman
          judul={`Proyek Desa ${desa.nama}`}
          deskripsi={`${deskripsi}.`}
          sumber={
            h.updateTerakhir && (
              <SumberData>
                data proyek dari perangkat Desa {desa.nama} · Diperbarui {tanggal(h.updateTerakhir)}
              </SumberData>
            )
          }
        />
        <DaftarProyek proyek={h.proyek} jumlah={jumlah} />
      </main>
      <FooterPublik desaSlug={desa.slug} />
    </>
  );
}

function IsiMemuat() {
  return (
    <>
      <HeaderPublik aktif="proyek" />
      <main className={KELAS_ISI} aria-busy>
        <div className="h-20 w-2/3 animate-pulse rounded-lg bg-surface" />
        <div className="flex items-start gap-6">
          <div className="grid flex-1 gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3">
            <SkeletonKartu />
            <SkeletonKartu />
            <SkeletonKartu />
            <SkeletonKartu />
          </div>
          <div className="hidden h-120 animate-pulse rounded-xl bg-surface lg:block lg:w-100 xl:w-120 2xl:w-100" />
        </div>
      </main>
    </>
  );
}
