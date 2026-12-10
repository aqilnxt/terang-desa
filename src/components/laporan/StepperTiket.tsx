import { Check } from "lucide-react";
import { tanggal } from "@/lib/format";
import { cx } from "@/lib/cx";

const LANGKAH = [
  ["diterima", "Diterima"],
  ["ditinjau", "Ditinjau"],
  ["ditanggapi", "Ditanggapi"],
  ["selesai", "Selesai"],
] as const;

export type Langkah = Record<(typeof LANGKAH)[number][0], string | null>;

/** Stepper tiket: empat langkah status laporan (RULE-04): lewat = hijau bercentang, aktif = oranye bernomor. */
export function StepperTiket({ langkah }: { langkah: Langkah }) {
  return (
    <ol className="grid grid-cols-4">
      {LANGKAH.map(([k, label], i) => {
        const tgl = langkah[k];
        const lanjut = i < 3 && langkah[LANGKAH[i + 1][0]];
        return (
          <li key={k} className="flex flex-col gap-2 text-left" aria-current={tgl && !lanjut ? "step" : undefined}>
            <div className="flex items-center">
              <span
                className={cx(
                  "tnum flex size-6 shrink-0 items-center justify-center rounded-full text-label-sm",
                  tgl && lanjut ? "bg-success text-on-success" : tgl ? "bg-secondary text-on-secondary" : "border border-border-strong text-text-secondary",
                )}
              >
                {tgl && lanjut ? <Check className="size-3.5" strokeWidth={2} aria-hidden /> : i + 1}
              </span>
              {i < 3 && <span className={cx("h-0.5 flex-1", lanjut ? "bg-success" : "bg-border")} aria-hidden />}
            </div>
            <div className="pr-2">
              <p className="text-body-md font-semibold">{label}</p>
              <p className="tnum text-label-sm font-normal text-text-secondary">{tgl ? tanggal(tgl) : "—"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
