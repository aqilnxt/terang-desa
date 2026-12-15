import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { JudulDesa } from "@/components/desa/JudulDesa";
import { IsiDesa } from "@/components/desa/IsiDesa";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { dataDesa } from "@/server/services/portal";

export async function generateMetadata({ params }: PageProps<"/desa/[slug]">): Promise<Metadata> {
  const h = await dataDesa((await params).slug);
  return { title: h ? `Desa ${h.desa.nama} · Terang Desa` : "Halaman tidak ditemukan · Terang Desa" };
}

/** SCR-02 DESA (S-02-desa). */
export default function HalamanDesa({ params }: PageProps<"/desa/[slug]">) {
  return (
    <Suspense fallback={<IsiMemuat />}>
      <Isi params={params} />
    </Suspense>
  );
}

async function Isi({ params }: Pick<PageProps<"/desa/[slug]">, "params">) {
  const { slug } = await params;
  const h = await dataDesa(slug);
  if (!h) {
    notFound();
  }
  return (
    <>
      <HeaderPublik desa={{ nama: h.desa.nama, slug: h.desa.slug }} aktif="beranda" />
      <main className="flex min-h-dvh flex-col">
        <JudulDesa desa={h.desa} jumlahBerjalan={h.jumlahBerjalan} updateTerakhir={h.updateTerakhir} />
        <IsiDesa h={h} />
      </main>
      <FooterPublik desaSlug={h.desa.slug} />
    </>
  );
}

function IsiMemuat() {
  return (
    <>
      <HeaderPublik aktif="beranda" />
      <main className="mx-auto grid min-h-dvh w-full content-start max-w-content gap-6 px-4 py-section-sm md:grid-cols-2 lg:grid-cols-3" aria-busy>
        <SkeletonKartu />
        <SkeletonKartu />
        <SkeletonKartu />
      </main>
    </>
  );
}
