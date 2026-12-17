import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";
import { cx } from "@/lib/cx";

type Props = { judul: string; href?: string; tren?: { naik: boolean; teks: string }; nilai: ReactNode; ket: string; viz?: ReactNode; judulH3?: boolean };

/** KPI card (Viz Bar / Donut / None): judul, tautan, pil tren, angka kpi, keterangan. */
export function KpiCard({ judul, href, tren, nilai, ket, viz, judulH3 }: Props) {
  const Judul = judulH3 ? "h3" : "h2";
  const Ikon = tren?.naik ? TrendingUp : TrendingDown;
  return (
    <section className="flex flex-col gap-3 rounded-xl bg-surface p-5">
      <div className="flex items-center gap-2">
        <Judul className="flex-1 text-h3">{judul}</Judul>
        {href && (
          <Link href={href} className="flex size-11 items-center justify-center rounded-md border border-border hover:bg-surface-muted" aria-label={`Buka ${judul.toLowerCase()}`}>
            <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
          </Link>
        )}
      </div>
      <div className="flex items-end gap-4">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          {tren && (
            <span className={cx("inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-label-sm", tren.naik ? "bg-success-subtle" : "bg-surface-muted")}>
              <Ikon className={cx("size-3.5", tren.naik ? "text-success" : "text-text-secondary")} strokeWidth={1.75} aria-hidden />
              {tren.teks}
            </span>
          )}
          <p className="tnum text-kpi">{nilai}</p>
          <p className="text-body-md text-text-secondary">{ket}</p>
        </div>
        {viz}
      </div>
    </section>
  );
}

/** Viz Bar: tiga bulan terakhir, bulan terbaru secondary. */
export function VizBatang({ nilai }: { nilai: number[] }) {
  const maks = Math.max(...nilai, 1);
  return (
    <div className="flex h-16 items-end gap-1.5" aria-hidden>
      {nilai.map((n, i) => (
        <span key={i} className={cx("w-3 rounded-full", i === nilai.length - 1 ? "bg-secondary" : "bg-chart-track")} style={{ height: `${Math.max((n / maks) * 100, 12)}%` }} />
      ))}
    </div>
  );
}

/** Viz Donut: persen terpakai. */
export function VizDonut({ persen }: { persen: number }) {
  const r = 30;
  const k = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex size-20 shrink-0 items-center justify-center" aria-hidden>
      <svg viewBox="0 0 72 72" className="size-20 -rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" strokeWidth="9" className="stroke-chart-track" />
        <circle cx="36" cy="36" r={r} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-secondary" strokeDasharray={k} strokeDashoffset={k * (1 - Math.min(persen, 100) / 100)} />
      </svg>
      <span className="tnum absolute text-label-sm">{persen}%</span>
    </span>
  );
}
