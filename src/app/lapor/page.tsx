import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { FormLapor } from "@/components/laporan/FormLapor";
import { SetelahKirim } from "@/components/laporan/SetelahKirim";
import { KartuDesa } from "@/components/beranda/KartuDesa";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { dataLapor } from "@/server/services/portal";

export const metadata: Metadata = { title: "Lapor kejanggalan · Terang Desa" };

/** SCR-05 LAPOR (S-05-lapor, error S-05a, terkirim S-05b). */
export default function HalamanLapor({ searchParams }: PageProps<"/lapor">) {
  return (
    <Suspense fallback={<IsiMemuat />}>
      <Isi searchParams={searchParams} />
    </Suspense>
  );
}

const KELAS_ISI = "mx-auto flex min-h-dvh w-full max-w-260 flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:px-8 lg:pb-18 lg:pt-12 xl:px-0";

function Judul() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-h1 font-bold">Lapor kejanggalan</h1>
      <p className="text-body-lg text-text-secondary">Ceritakan apa yang kamu lihat. Foto dan lokasi membantu perangkat desa memeriksa lebih cepat. Nama dan kontak boleh dikosongkan.</p>
    </div>
  );
}

async function Isi({ searchParams }: Pick<PageProps<"/lapor">, "searchParams">) {
  const q = await searchParams;
  const satu = (v: string | string[] | undefined) => (typeof v === "string" ? v : null);
  const h = await dataLapor(satu(q.proyek), satu(q.desa));
  if (h === null) {
    notFound();
  }

  // tanpa proyek dan desa (header / footer di luar halaman desa): pilih desa dulu
  if (h.jenis === "pilih-desa") {
    return (
      <>
        <HeaderPublik />
        <main className={KELAS_ISI}>
          <Judul />
          <h2 className="text-h3">Pilih desa yang ingin kamu laporkan</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {h.desa.map((d) => (
              <KartuDesa key={d.id} desa={d} tahun={h.tahun} href={`/lapor?desa=${d.slug}`} />
            ))}
          </div>
        </main>
        <FooterPublik ajakan={false} />
      </>
    );
  }

  const { desa, proyek, proyekAwal } = h;
  return (
    <>
      <HeaderPublik desa={{ nama: desa.nama, slug: desa.slug }} />
      <main className={KELAS_ISI}>
        <FormLapor
          desa={desa}
          proyek={proyek}
          proyekAwal={proyekAwal}
          samping={<SetelahKirim />}
          kepala={
            <>
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-md">
                <Link href={`/desa/${desa.slug}`} className="text-text-secondary hover:text-text-primary">
                  Desa {desa.nama}
                </Link>
                <ChevronRight className="size-3.5 text-text-secondary" strokeWidth={1.75} aria-hidden />
                <span aria-current="page" className="font-semibold">
                  Lapor kejanggalan
                </span>
              </nav>
              <Judul />
            </>
          }
        />
      </main>
      <FooterPublik ajakan={false} desaSlug={desa.slug} />
    </>
  );
}

function IsiMemuat() {
  return (
    <>
      <HeaderPublik />
      <main className={KELAS_ISI} aria-busy>
        <SkeletonKartu />
        <SkeletonKartu />
      </main>
    </>
  );
}
