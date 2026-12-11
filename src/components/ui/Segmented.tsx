import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type Pilihan<T extends string> = { nilai: T; label: ReactNode; ikon?: ReactNode };

/** Segmented (Segmented item Selected/Unselected): tombol pil berdampingan, satu aktif. */
export function Segmented<T extends string>({ label, pilihan, nilai, onPilih }: { label: string; pilihan: Pilihan<T>[]; nilai: T; onPilih: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="inline-flex gap-1 rounded-lg bg-surface-muted p-1">
      {pilihan.map((p) => (
        <button
          key={p.nilai}
          type="button"
          aria-pressed={p.nilai === nilai}
          onClick={() => onPilih(p.nilai)}
          className={cx(
            "inline-flex items-center gap-1.5 rounded-md min-h-11 px-4 py-2.5 text-body-md font-semibold",
            p.nilai === nilai ? "bg-surface text-text-primary" : "text-text-secondary hover:text-text-primary",
          )}
        >
          {p.ikon}
          {p.label}
        </button>
      ))}
    </div>
  );
}
