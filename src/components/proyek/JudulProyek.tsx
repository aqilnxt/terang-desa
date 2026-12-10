import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin, Megaphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { SumberData } from "@/components/ui/SumberData";
import { rupiahPendek, tanggal } from "@/lib/format";
import { cx } from "@/lib/cx";
import type { HalamanProyek } from "@/server/services/portal";

type Sel = { label: string; nilai: string; ket?: string; bar?: { nilai: number; isi: string; track: string } };

/** Judul proyek (5 ukuran): banner foto + scrim, kartu angka menumpang dengan tombol Lapor. */
export function JudulProyek({ proyek: p, foto }: { proyek: HalamanProyek["proyek"]; foto: string | null }) {
  const sel: Sel[] = [
    { label: "Anggaran", nilai: rupiahPendek(p.anggaran), ket: p.sumberDana },
    { label: "Dana terpakai", nilai: `${p.danaTerpakai}%`, ket: rupiahPendek(p.realisasi), bar: { nilai: p.danaTerpakai, isi: "bg-secondary", track: "bg-chart-track" } },
    { label: "Progres fisik", nilai: `${p.progres}%`, bar: { nilai: p.progres, isi: "bg-primary", track: "bg-border" } },
    { label: "Target selesai", nilai: tanggal(p.targetSelesai), ket: p.terlambatHari > 0 ? `lewat ${p.terlambatHari} hari` : undefined },
  ];
  const lokasi = [p.lokasi, p.pelaksana && `Pelaksana: ${p.pelaksana}`].filter(Boolean).join(" · ");

  return (
    <section className="bg-surface p-2 pb-6 md:p-3 md:pb-6 lg:p-4 lg:pb-6 xl:p-6">
      <div className="relative isolate flex h-75 flex-col gap-2.5 overflow-hidden rounded-[20px] px-5 pt-6 md:h-65 md:rounded-[24px] md:px-8 lg:h-67.5 lg:gap-3 lg:rounded-[28px] lg:px-10 lg:pt-9 xl:h-72.5 xl:px-24 2xl:px-90">
        {foto && <Image src={foto} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />}
        {/* scrim foto: rata di 360, kiri→kanan di 768+ (DESIGN.md Judul proyek) */}
        <div
          className="absolute inset-0 -z-10 bg-primary-hover/70 md:bg-transparent md:bg-linear-to-r md:from-primary-hover/90 md:via-primary-hover/60 md:via-60% md:to-primary-hover/25"
          aria-hidden
        />
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-body-md text-on-primary">
          <Link href={`/desa/${p.desaSlug}`} className="hidden hover:underline md:inline">
            Desa {p.desaNama}
          </Link>
          <ChevronRight className="hidden size-4 md:inline" strokeWidth={1.75} aria-hidden />
          <Link href={`/desa/${p.desaSlug}/proyek`} className="hover:underline">
            Proyek
          </Link>
          <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden />
          <span aria-current="page" className="font-semibold">
            {p.nama}
          </span>
        </nav>
        {(p.alarm || p.terlambatHari > 0) && (
          <div className="flex gap-2">
            {p.alarm && <ChipStatus status="alarm" />}
            {p.terlambatHari > 0 && <ChipStatus status="terlambat" />}
          </div>
        )}
        <h1 className="text-page-title text-on-primary">{p.nama}</h1>
        <p className="flex items-start gap-1.5 text-body-md text-on-primary/88 lg:text-body-lg">
          <MapPin className="mt-0.5 size-4 shrink-0 lg:mt-1" strokeWidth={1.75} aria-hidden />
          {lokasi}
        </p>
      </div>

      <div className="mx-2 md:mx-3 lg:mx-4 xl:mx-24 2xl:mx-74">
        <div className="relative -mt-10 flex flex-col rounded-xl bg-surface py-4 shadow-lg md:-mt-12 lg:-mt-14 lg:flex-row lg:items-center lg:py-5 lg:pr-5 xl:-mt-15">
          <dl className="grid grid-cols-2 gap-y-4 md:grid-cols-4 lg:flex lg:flex-1">
            {sel.map((s, i) => (
              <div key={s.label} className={cx("flex flex-col gap-1.5 px-4 lg:flex-1 xl:px-6", i > 0 && "lg:border-l lg:border-border")}>
                <dt className="text-label-sm font-normal text-text-secondary">{s.label}</dt>
                <dd className="tnum text-h1 font-bold">{s.nilai}</dd>
                {s.bar && (
                  <dd className={cx("h-1.5 overflow-hidden rounded-full", s.bar.track)} aria-hidden>
                    <div className={cx("h-full rounded-full", s.bar.isi)} style={{ width: `${Math.min(s.bar.nilai, 100)}%` }} />
                  </dd>
                )}
                {s.ket && <dd className="text-label-sm font-normal text-text-secondary">{s.ket}</dd>}
              </div>
            ))}
          </dl>
          <div id="lapor-atas" className="px-4 pt-4 lg:shrink-0 lg:p-0">
            <ButtonLink href={`/lapor?proyek=${p.id}`} varian="accent" penuh ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
              Lapor kejanggalan
            </ButtonLink>
          </div>
        </div>
        <SumberData className="mt-4">
          progres dari {p.pelaksana ?? `perangkat Desa ${p.desaNama}`} · Diperbarui {tanggal(p.updateTerakhir)}
        </SumberData>
      </div>
    </section>
  );
}
