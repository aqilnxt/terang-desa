import { TriangleAlert } from "lucide-react";

type Props = {
  danaTerpakai: number;
  progresFisik: number;
  /** Tampilkan catatan selisih (varian Alarm). */
  alarm?: boolean;
};

function Batang({ label, nilai, isi, track }: { label: string; nilai: number; isi: string; track: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-body-md">
        <span className="text-text-secondary">{label}</span>
        <span className="tnum font-semibold">{nilai}%</span>
      </div>
      <div
        className={`h-3 overflow-hidden rounded-full ${track}`}
        role="progressbar"
        aria-label={label}
        aria-valuenow={nilai}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`h-full rounded-full ${isi}`} style={{ width: `${Math.min(nilai, 100)}%` }} />
      </div>
    </div>
  );
}

/** Progress ganda: dana terpakai (secondary) vs progres fisik (primary), label persen selalu ada (DESIGN.md). */
export function ProgressGanda({ danaTerpakai, progresFisik, alarm }: Props) {
  const selisih = danaTerpakai - progresFisik;
  return (
    <div className="flex flex-col gap-3">
      <Batang label="Dana terpakai" nilai={danaTerpakai} isi="bg-secondary" track="bg-chart-track" />
      <Batang label="Progres fisik" nilai={progresFisik} isi="bg-primary" track="bg-border" />
      {alarm && selisih > 0 && (
        <p className="flex items-center gap-1.5 text-label-sm text-error-text">
          <TriangleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          Selisih {selisih} poin: dana jauh di atas progres fisik
        </p>
      )}
    </div>
  );
}
