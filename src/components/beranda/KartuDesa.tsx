import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SkorRing } from "@/components/ui/SkorRing";
import { rupiahPendek } from "@/lib/format";
import type { BarisDesa } from "@/server/repositories/publik";

/** Kartu desa (portal): peringkat, nama, skor, belanja, serapan, alarm. */
export function KartuDesa({ desa, tahun, href = `/desa/${desa.slug}` }: { desa: BarisDesa; tahun: number | null; href?: string }) {
  const stat = [
    { label: `Belanja ${tahun ?? ""}`, nilai: rupiahPendek(desa.belanja) },
    { label: "Serapan", nilai: `${desa.serapan}%` },
    { label: "Alarm", nilai: String(desa.alarmAktif) },
  ];
  return (
    <Link href={href} className="group flex flex-col gap-5 rounded-xl bg-surface p-6 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center gap-3">
        <span className="tnum flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-subtle text-body-md font-semibold">{desa.peringkat}</span>
        <div className="min-w-0 flex-1">
          <p className="text-h3">Desa {desa.nama}</p>
          <p className="text-body-md text-text-secondary">{desa.wilayah.replace("Kecamatan", "Kec.")}</p>
        </div>
        <SkorRing skor={desa.skor} tingkat={desa.tingkat} />
      </div>
      <dl className="grid grid-cols-[auto_1fr_1fr] gap-2 whitespace-nowrap">
        {stat.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 rounded-lg bg-surface-muted px-2.5 py-3">
            <dt className="text-label-sm text-text-secondary">{s.label}</dt>
            <dd className="tnum text-h3">{s.nilai}</dd>
          </div>
        ))}
      </dl>
      <span className="flex items-center gap-1.5 text-body-md font-semibold">
        Lihat Desa {desa.nama}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
      </span>
    </Link>
  );
}
