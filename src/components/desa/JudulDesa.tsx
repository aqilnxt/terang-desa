import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SkorRing } from "@/components/ui/SkorRing";
import { SumberData } from "@/components/ui/SumberData";
import { rupiahPendek, tanggal } from "@/lib/format";
import type { BarisDesaDetail } from "@/server/repositories/publik";

const TINGKAT = { tinggi: "Tinggi", sedang: "Sedang", rendah: "Rendah" } as const;

type Props = { desa: BarisDesaDetail; jumlahBerjalan: number; updateTerakhir: string | null };

/** Judul desa (5 ukuran): banner foto + scrim, lalu kartu angka yang menumpang di tepi bawah banner. */
export function JudulDesa({ desa, jumlahBerjalan, updateTerakhir }: Props) {
  const angka = [
    { label: `Belanja ${desa.tahun}`, nilai: rupiahPendek(desa.belanja) },
    { label: `Pendapatan ${desa.tahun}`, nilai: rupiahPendek(desa.pendapatan) },
    { label: "Serapan", nilai: `${desa.serapan}%` },
    { label: "Alarm aktif", nilai: `${desa.alarmAktif} proyek` },
  ];
  const skor = (
    <div className="flex items-center gap-3 px-4 pb-3.5 lg:pb-0 xl:px-6">
      <SkorRing skor={desa.skor.nilai} tingkat={desa.skor.tingkat} />
      <div>
        <p className="text-label-sm font-normal text-text-secondary">Skor transparansi</p>
        <p className="text-body-lg font-semibold">{TINGKAT[desa.skor.tingkat]}</p>
        <p className="text-label-sm font-normal text-text-secondary">
          Peringkat {desa.skor.peringkat} dari {desa.skor.dari}
        </p>
      </div>
    </div>
  );

  return (
    <section className="bg-surface p-2 pb-6 md:p-3 md:pb-6 lg:p-4 lg:pb-6 xl:p-6">
      <div className="relative isolate flex h-55 flex-col gap-2 overflow-hidden rounded-[20px] px-5 pt-7 md:rounded-[24px] md:px-8 lg:h-60 lg:gap-2.5 lg:rounded-[28px] lg:px-10 lg:pt-10 xl:h-65 xl:px-24 2xl:px-90">
        <Image src="/foto/judul-desa.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        {/* scrim foto kiri→kanan: satu-satunya gradien yang boleh (DESIGN.md Elevation) */}
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-hover/85 to-primary-hover/35" aria-hidden />
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-md text-on-primary">
          <Link href="/#peringkat" className="hover:underline">
            Semua desa
          </Link>
          <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden />
          <span aria-current="page" className="font-semibold">
            Desa {desa.nama}
          </span>
        </nav>
        <h1 className="text-page-title text-on-primary">Desa {desa.nama}</h1>
        <p className="text-body-md text-on-primary/85 lg:text-body-lg">
          {desa.wilayah} · APBDes {desa.tahun} · {jumlahBerjalan} proyek berjalan
        </p>
      </div>

      <div className="mx-2 md:mx-5 lg:mx-6 xl:mx-24 2xl:mx-84">
        <div className="relative -mt-10 flex flex-col rounded-xl bg-surface py-4 shadow-lg md:-mt-12 lg:-mt-14 lg:flex-row lg:items-center lg:py-5 xl:-mt-16">
          {skor}
          <dl className="grid grid-cols-2 gap-y-3.5 border-t border-border pt-3.5 md:grid-cols-4 lg:flex lg:flex-1 lg:border-t-0 lg:pt-0">
            {angka.map((a) => (
              <div key={a.label} className="flex flex-col gap-1 px-4 lg:flex-1 lg:border-l lg:border-border xl:px-6">
                <dt className="text-label-sm font-normal text-text-secondary">{a.label}</dt>
                <dd className="tnum text-h1 font-bold">{a.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
        {updateTerakhir && (
          <SumberData className="mt-4">
            APBDes {desa.tahun}, diisi perangkat Desa {desa.nama} · Diperbarui {tanggal(updateTerakhir)}
          </SumberData>
        )}
      </div>
    </section>
  );
}
