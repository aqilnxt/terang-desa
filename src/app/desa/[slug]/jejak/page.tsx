import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { DaftarJejak } from "@/components/desa/DaftarJejak";
import { JudulHalaman } from "@/components/ui/JudulHalaman";
import { SumberData } from "@/components/ui/SumberData";
import { SkeletonBaris } from "@/components/ui/Feedback";
import { ambilDesaRingkas } from "@/server/repositories/publik";
import { dataJejak } from "@/server/services/jejak";

export async function generateMetadata({ params }: PageProps<"/desa/[slug]/jejak">): Promise<Metadata> {
  const d = await ambilDesaRingkas((await params).slug);
  return { title: d ? `Jejak perubahan Desa ${d.nama} · Terang Desa` : "Halaman tidak ditemukan · Terang Desa" };
}

/** SCR-07 JEJAK_PERUBAHAN (S-07-jejak). */
export default function HalamanJejak({ params }: PageProps<"/desa/[slug]/jejak">) {
  return (
    <Suspense fallback={<IsiMemuat />}>
      <Isi params={params} />
    </Suspense>
  );
}

const KELAS_ISI = "mx-auto flex min-h-dvh w-full max-w-content flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:px-8 lg:pb-16 lg:pt-8";

async function Isi({ params }: Pick<PageProps<"/desa/[slug]/jejak">, "params">) {
  const { slug } = await params;
  const [desa, h] = await Promise.all([ambilDesaRingkas(slug), dataJejak(slug, {})]);
  if (!desa || !h.ok) {
    notFound();
  }
  return (
    <>
      <HeaderPublik desa={{ nama: desa.nama, slug }} aktif="jejak" />
      <main className={KELAS_ISI}>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-md">
          <Link href={`/desa/${slug}`} className="text-text-secondary hover:text-text-primary">
            Desa {desa.nama}
          </Link>
          <ChevronRight className="size-3.5 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <span aria-current="page" className="font-semibold">
            Jejak perubahan
          </span>
        </nav>
        <JudulHalaman
          judul="Jejak perubahan"
          deskripsi="Setiap perubahan angka anggaran, progres proyek, dan status laporan tercatat otomatis. Catatan tidak bisa diubah atau dihapus."
          sumber={<SumberData>dicatat otomatis oleh sistem setiap ada perubahan data</SumberData>}
        />
        <DaftarJejak slug={slug} awal={h.data} meta={h.meta} />
      </main>
      <FooterPublik desaSlug={slug} />
    </>
  );
}

function IsiMemuat() {
  return (
    <>
      <HeaderPublik aktif="jejak" />
      <main className={KELAS_ISI} aria-busy>
        <div className="h-20 w-2/3 animate-pulse rounded-lg bg-surface" />
        <SkeletonBaris />
        <SkeletonBaris />
        <SkeletonBaris />
      </main>
    </>
  );
}
