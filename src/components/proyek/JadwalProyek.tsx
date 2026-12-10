import { TriangleAlert } from "lucide-react";
import { hariLalu, tanggal } from "@/lib/format";
import { cx } from "@/lib/cx";
import type { BarisProyek } from "@/server/repositories/publik";

/** Jadwal proyek (Status Normal/Terlambat): jalur mulai → target, progres fisik, garis hari ini. */
export function JadwalProyek({ proyek: p, judul = "Jadwal proyek" }: { proyek: BarisProyek; judul?: string }) {
  const terlambat = p.terlambatHari > 0;
  const sejakMulai = hariLalu(p.tanggalMulai);
  const durasi = Math.max(sejakMulai - hariLalu(p.targetSelesai), 1);
  const rentang = Math.max(durasi, sejakMulai, 1);
  const posTarget = (durasi / rentang) * 100;
  const posHariIni = Math.min(Math.max((sejakMulai / rentang) * 100, 0), 100);
  const labelKanan = posHariIni > 50;

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-surface p-4 md:p-6" aria-labelledby="judul-jadwal">
      <div>
        <h2 id="judul-jadwal" className="text-h2">
          {judul}
        </h2>
        <p className="text-body-md text-text-secondary">{p.nama}</p>
      </div>

      <div className="relative">
        <div className="relative h-13">
          <div
            className={cx("absolute bottom-2 flex flex-col whitespace-nowrap", labelKanan ? "-translate-x-full items-end pr-2.5" : "items-start pl-2.5")}
            style={{ left: `${posHariIni}%` }}
          >
            <span className="text-body-md text-text-secondary">Hari ini</span>
            <span className={cx("tnum text-body-lg font-semibold", terlambat && "text-error-text")}>{tanggal(new Date())}</span>
          </div>
        </div>
        <div className="relative h-11">
          <div className="absolute inset-y-0 left-0 flex overflow-hidden rounded-full arsir-dana" style={{ width: `${posTarget}%` }}>
            <div
              className="flex min-w-fit items-center justify-center rounded-full bg-secondary px-4 text-body-md font-semibold text-on-secondary"
              style={{ width: `${Math.min(p.progres, 100)}%` }}
            >
              <span className="tnum">{p.progres}% selesai</span>
            </div>
          </div>
          {terlambat && (
            <div
              className="absolute inset-y-0 rounded-full bg-error-subtle"
              style={{ left: `calc(${posTarget}% + 6px)`, right: `calc(${100 - posHariIni}%)` }}
              aria-hidden
            />
          )}
        </div>
        {/* garis hari ini menembus label sampai jalur */}
        <span className={cx("absolute top-0 h-24 w-0.5", terlambat ? "bg-error" : "bg-border-strong")} style={{ left: `calc(${posHariIni}% - 1px)` }} aria-hidden />
        <div className="flex justify-between pl-2.5 pt-2">
          <div>
            <p className="text-body-md text-text-secondary">Mulai</p>
            <p className="tnum text-body-lg font-semibold">{tanggal(p.tanggalMulai)}</p>
          </div>
          <div className="text-right">
            <p className="text-body-md text-text-secondary">Target selesai</p>
            <p className={cx("tnum text-body-lg font-semibold", terlambat && "text-error-text")}>{tanggal(p.targetSelesai)}</p>
          </div>
        </div>
      </div>

      {terlambat && (
        <p className="flex items-center gap-1.5 text-label-sm text-error-text">
          <TriangleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          Lewat target {p.terlambatHari} hari, progres fisik baru {p.progres}%
        </p>
      )}
    </section>
  );
}
