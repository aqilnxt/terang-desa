import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { BarLapor } from "@/components/proyek/BarLapor";
import { JadwalProyek } from "@/components/proyek/JadwalProyek";
import { JudulProyek } from "@/components/proyek/JudulProyek";
import { LaporanProyek } from "@/components/proyek/LaporanProyek";
import { PanelAlarm } from "@/components/proyek/PanelAlarm";
import { SliderSebelumSesudah } from "@/components/proyek/SliderSebelumSesudah";
import { TimelineItem } from "@/components/proyek/TimelineItem";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { tanggal } from "@/lib/format";
import { dataProyek } from "@/server/services/portal";

export async function generateMetadata({ params }: PageProps<"/proyek/[id]">): Promise<Metadata> {
  const h = await dataProyek((await params).id);
  return { title: h ? `${h.proyek.nama} · Terang Desa` : "Halaman tidak ditemukan · Terang Desa" };
}

/** SCR-04 DETAIL_PROYEK (S-04-detail-proyek): juga tujuan QR papan proyek (FR-22). */
export default function HalamanProyek({ params }: PageProps<"/proyek/[id]">) {
  return (
    <Suspense fallback={<IsiMemuat />}>
      <Isi params={params} />
    </Suspense>
  );
}

const KELAS_ISI = "flex flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:px-8 lg:pb-16 lg:pt-8 xl:px-30 2xl:px-80";
const KARTU = "flex flex-col gap-4 rounded-xl bg-surface p-4 md:p-6";

async function Isi({ params }: Pick<PageProps<"/proyek/[id]">, "params">) {
  const h = await dataProyek((await params).id);
  if (!h) {
    notFound();
  }
  const { proyek: p, riwayat, sebelumSesudah, laporan } = h;
  const info = [
    ["Sumber dana", p.sumberDana],
    ["Mulai", tanggal(p.tanggalMulai)],
    ["Update terakhir", tanggal(p.updateTerakhir)],
    ["Kode papan", p.kodePapan],
  ];

  return (
    <>
      <HeaderPublik desa={{ nama: p.desaNama, slug: p.desaSlug }} aktif="proyek" />
      <main className="flex min-h-dvh flex-col">
        <JudulProyek proyek={p} foto={riwayat.find((r) => r.foto.length > 0)?.foto[0] ?? null} />
        <div className={KELAS_ISI}>
          {p.alarm && <PanelAlarm proyek={p} />}
          <div className="flex flex-col items-start gap-6 lg:flex-row">
            <div className="flex w-full min-w-0 flex-col gap-6 lg:flex-1">
              {sebelumSesudah && (
                <section className={KARTU} aria-labelledby="judul-foto">
                  <h2 id="judul-foto" className="text-h3">
                    Foto sebelum dan sesudah
                  </h2>
                  <SliderSebelumSesudah sebelum={sebelumSesudah.sebelum} sesudah={sebelumSesudah.sesudah} nama={p.nama} />
                  <p className="text-body-md text-text-secondary">Geser untuk membandingkan kondisi sebelum pengerjaan dan foto bukti terakhir.</p>
                </section>
              )}
              <JadwalProyek proyek={p} />
              {riwayat.length > 0 && (
                <section className={KARTU} aria-labelledby="judul-riwayat">
                  <h2 id="judul-riwayat" className="text-h3">
                    Riwayat progres
                  </h2>
                  <ol>
                    {riwayat.map((r, i) => (
                      <TimelineItem key={r.id} r={r} terakhir={i === riwayat.length - 1} />
                    ))}
                  </ol>
                </section>
              )}
            </div>
            <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-22 lg:w-85 lg:shrink-0 xl:w-100">
              <section className="flex flex-col gap-3 rounded-xl bg-surface p-6" aria-labelledby="judul-info">
                <h2 id="judul-info" className="text-h3">
                  Info proyek
                </h2>
                <dl className="flex flex-col gap-3">
                  {info.map(([label, nilai]) => (
                    <div key={label} className="flex items-center gap-3 text-body-md">
                      <dt className="flex-1 text-text-secondary">{label}</dt>
                      <dd className="tnum font-semibold">{nilai}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <LaporanProyek laporan={laporan} proyekId={p.id} />
            </aside>
          </div>
        </div>
      </main>
      <FooterPublik ajakan={false} desaSlug={p.desaSlug} />
      <BarLapor href={`/lapor?proyek=${p.id}`} targetId="lapor-atas" />
    </>
  );
}

function IsiMemuat() {
  return (
    <>
      <HeaderPublik aktif="proyek" />
      <main className="flex min-h-dvh flex-col" aria-busy>
        <div className="m-2 h-75 animate-pulse rounded-[20px] bg-surface md:m-3 md:h-65 lg:m-4 lg:h-67.5 xl:m-6 xl:h-72.5" />
        <div className={`${KELAS_ISI} lg:flex-row`}>
          <div className="grid flex-1 gap-6">
            <SkeletonKartu />
            <SkeletonKartu />
          </div>
          <div className="hidden lg:block lg:w-85 xl:w-100">
            <SkeletonKartu />
          </div>
        </div>
      </main>
    </>
  );
}
