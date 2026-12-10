import Image from "next/image";
import { tanggal } from "@/lib/format";
import { cx } from "@/lib/cx";
import type { BarisRiwayat } from "@/server/repositories/publik";

/** Timeline item (Position Default/Last): satu entri riwayat progres berfoto. */
export function TimelineItem({ r, terakhir }: { r: BarisRiwayat; terakhir: boolean }) {
  return (
    <li className="flex gap-4">
      <div className="flex w-5 shrink-0 flex-col items-center gap-1 pt-1" aria-hidden>
        <span className="size-3 rounded-full bg-secondary ring-4 ring-secondary-subtle" />
        {!terakhir && <span className="w-0.5 flex-1 bg-border" />}
      </div>
      <div className={cx("flex min-w-0 flex-1 flex-col gap-2", !terakhir && "pb-6")}>
        <p className="text-label-sm font-normal text-text-secondary">
          {tanggal(r.dibuatPada)} · {r.oleh}
        </p>
        <p className="tnum text-body-lg font-semibold">Progres {r.progres}%</p>
        {r.foto.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {r.foto.map((src) => (
              <div key={src} className="relative h-22.5 w-30 overflow-hidden rounded-md bg-surface-muted">
                <Image src={src} alt={`Foto progres ${r.progres}%, ${tanggal(r.dibuatPada)}`} fill sizes="120px" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        {r.catatan && <p className="text-body-md text-text-secondary">{r.catatan}</p>}
      </div>
    </li>
  );
}
