import { cx } from "@/lib/cx";

export type Tingkat = "tinggi" | "sedang" | "rendah";

const WARNA: Record<Tingkat, string> = {
  tinggi: "stroke-success",
  sedang: "stroke-secondary",
  rendah: "stroke-error",
};

/** Skor transparansi 0–100 sebagai cincin (Skor ring Level Tinggi/Sedang/Rendah, RULE-02). */
export function SkorRing({ skor, tingkat, size = 72, className }: { skor: number; tingkat: Tingkat; size?: number; className?: string }) {
  const r = 30;
  const keliling = 2 * Math.PI * r;
  return (
    <span className={cx("relative inline-flex shrink-0 items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 72 72" width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" className="stroke-chart-track" />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className={WARNA[tingkat]}
          strokeDasharray={keliling}
          strokeDashoffset={keliling * (1 - Math.min(Math.max(skor, 0), 100) / 100)}
        />
      </svg>
      <span className="tnum absolute text-h2" aria-label={`Skor transparansi ${skor} dari 100`}>
        {skor}
      </span>
    </span>
  );
}
