import { cx } from "@/lib/cx";
import { FILTER_STATUS, type FilterStatus as Nilai } from "@/lib/proyek";

const LABEL: Record<Nilai, string> = { semua: "Semua", alarm: "Alarm", berjalan: "Berjalan", selesai: "Selesai" };
/** Warna titik = warna pin peta. */
const TITIK: Record<Nilai, string | null> = { semua: null, alarm: "bg-error", berjalan: "bg-primary", selesai: "bg-success" };

/** Filter status (DESIGN.md): deret pil Semua / Alarm / Berjalan / Selesai dengan titik warna pin dan jumlah. */
export function FilterStatus({ nilai, jumlah, onPilih }: { nilai: Nilai; jumlah: Record<Nilai, number>; onPilih: (v: Nilai) => void }) {
  return (
    <div role="group" aria-label="Saring status proyek" className="flex gap-2">
      {FILTER_STATUS.map((s) => {
        const aktif = s === nilai;
        return (
          <button
            key={s}
            type="button"
            aria-pressed={aktif}
            onClick={() => onPilih(s)}
            className={cx(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full min-h-11 px-3.5 py-2.5 text-body-md font-semibold",
              aktif ? "bg-primary text-on-primary" : "border border-border bg-surface text-text-primary hover:bg-surface-muted",
            )}
          >
            {TITIK[s] && <span className={cx("size-2 rounded-full", TITIK[s])} aria-hidden />}
            {LABEL[s]}
            <span className={cx("tnum font-medium", aktif ? "text-on-primary/70" : "text-text-secondary")}>{jumlah[s]}</span>
          </button>
        );
      })}
    </div>
  );
}
