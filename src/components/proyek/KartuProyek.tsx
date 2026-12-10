import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ImageOff, MapPin } from "lucide-react";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { ProgressGanda } from "@/components/ui/ProgressGanda";
import { rupiahPendek } from "@/lib/format";
import { cx } from "@/lib/cx";
import type { ProyekKartu } from "@/server/services/portal";

type Props = {
  proyek: ProyekKartu;
  /** Kartu proyek lebar: foto di kiri (768 ke atas). */
  lebar?: boolean;
};

/** Kartu proyek (State Default/Alarm) dan Kartu proyek lebar (DESIGN.md). */
export function KartuProyek({ proyek, lebar }: Props) {
  const p = proyek;
  return (
    <Link
      href={`/proyek/${p.id}`}
      className={cx(
        "group flex overflow-hidden rounded-xl bg-surface p-3 transition-transform duration-200 hover:-translate-y-0.5",
        lebar ? "flex-col md:flex-row md:gap-4" : "flex-col",
      )}
    >
      <div className={cx("relative shrink-0 overflow-hidden rounded-lg bg-surface-muted", lebar ? "h-40 md:h-auto md:w-40 lg:w-[200px]" : "h-40")}>
        {p.foto ? (
          <Image src={p.foto} alt={`Foto progres ${p.nama}`} fill sizes="(min-width: 768px) 200px, 100vw" className="object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center text-text-disabled">
            <ImageOff className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-3 md:pt-1">
        <div className="flex gap-2">{p.alarm ? <ChipStatus status="alarm" /> : <ChipStatus status={p.status} />}</div>
        <div className="flex flex-col gap-1">
          <p className="text-h3">{p.nama}</p>
          <p className="flex items-center gap-1.5 text-body-md text-text-secondary">
            <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            {p.lokasi}
          </p>
        </div>
        <ProgressGanda danaTerpakai={p.danaTerpakai} progresFisik={p.progres} alarm={p.alarm} />
        <div className="mt-auto flex items-end justify-between pt-1">
          <div>
            <p className="text-label-sm text-text-secondary">Anggaran</p>
            <p className="tnum text-body-md font-semibold">{rupiahPendek(p.anggaran)}</p>
          </div>
          <ChevronRight className="size-5 text-text-secondary transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
        </div>
      </div>
    </Link>
  );
}
