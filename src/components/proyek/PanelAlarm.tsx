import { TriangleAlert } from "lucide-react";
import type { BarisProyek } from "@/server/repositories/publik";

const BATAS_SELISIH = 30; // RULE-01 (a)
const BATAS_DIAM_HARI = 30; // RULE-01 (c)

/** Panel alarm (Size Desktop/Mobile): penjelasan alasan alarm dalam kalimat (RULE-01). */
export function PanelAlarm({ proyek: p }: { proyek: BarisProyek }) {
  const selisih = p.selisihPoin > BATAS_SELISIH;
  const kalimat = [
    selisih && `Dana sudah terpakai ${p.danaTerpakai}%, tapi pekerjaan di lapangan baru ${p.progres}%.`,
    p.terlambatHari > 0 && `Proyek ${selisih ? "juga " : ""}lewat target selesai ${p.terlambatHari} hari.`,
    p.hariTanpaUpdate > BATAS_DIAM_HARI && `Belum ada update progres selama ${p.hariTanpaUpdate} hari.`,
  ].filter(Boolean);

  return (
    <section className="flex flex-col gap-2 rounded-xl bg-error-subtle p-6" aria-labelledby="judul-alarm">
      <div className="flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-2.5">
        <h2 id="judul-alarm" className="flex items-start gap-2.5 text-body-lg font-semibold">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          Kenapa proyek ini ditandai alarm?
        </h2>
        {selisih && <span className="tnum rounded-full bg-error px-2.5 py-1 text-label-sm font-semibold text-on-error">Selisih {p.selisihPoin} poin</span>}
      </div>
      <p className="text-body-md">{kalimat.join(" ")}</p>
      <p className="text-label-sm font-normal text-text-secondary">Alarm dihitung otomatis dari data yang diisi perangkat desa.</p>
    </section>
  );
}
