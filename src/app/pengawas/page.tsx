import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { PetaDesa } from "@/components/pengawas/PetaDesa";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { SkorRing } from "@/components/ui/SkorRing";
import { KATEGORI } from "@/lib/laporan";
import { rupiahPendek, tanggal } from "@/lib/format";
import { sesiInternal } from "@/server/services/auth";
import { dataDasborPengawas } from "@/server/services/pengawas";

export const metadata: Metadata = { title: "Dasbor pengawas · Terang Desa" };

const hariIni = () => new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date()).replace(".", "");
const INISIAL = "flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-subtle text-label-sm font-semibold";

/** SCR-13 DASBOR_PENGAWAS (S-13-pengawas): baca-saja, tanpa satu pun tombol ubah (RULE-12). */
export default function Halaman() {
  return (
    <Suspense fallback={null}>
      <Isi />
    </Suspense>
  );
}

async function Isi() {
  const p = await sesiInternal("pengawas");
  const d = await dataDasborPengawas(p, p.lingkup);
  const jumlahAlarm = d.alarm.reduce((m, a) => m.set(a.desaNama, (m.get(a.desaNama) ?? 0) + 1), new Map<string, number>());
  const terparah = [...jumlahAlarm].sort((a, b) => b[1] - a[1])[0];
  const belumDitanggapi = d.laporan.filter((l) => l.status === "diterima" || l.status === "ditinjau").length;

  return (
    <ShellInternal peran="pengawas" aktif="dasbor" pengguna={p} lingkup={`${p.lingkup.replace("Kecamatan", "Kec.")} · ${hariIni()}`} judul="Dasbor wilayah" badge={{ laporan: belumDitanggapi, alarm: d.alarm.length }}>
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {[
          { label: "Belanja wilayah", nilai: rupiahPendek(d.wilayah.belanja) },
          { label: "Serapan", nilai: `${d.wilayah.serapan}%` },
          { label: "Alarm aktif", nilai: String(d.alarm.length) },
        ].map((k) => (
          <div key={k.label} className="flex flex-col gap-1 rounded-xl bg-surface p-4 md:p-6">
            <p className="text-label-sm text-text-secondary">{k.label}</p>
            <p className="tnum text-h2">{k.nilai}</p>
          </div>
        ))}
      </div>

      <section id="alarm" className="scroll-mt-24" aria-labelledby="judul-alarm-wilayah">
        {terparah ? (
          <div className="flex flex-col gap-3 rounded-xl bg-error-subtle p-4 md:flex-row md:items-start md:p-5">
            <TriangleAlert className="size-5 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
            <div className="flex-1">
              <h2 id="judul-alarm-wilayah" className="text-body-md font-semibold">
                {d.alarm.length} alarm aktif di wilayah, terbanyak di Desa {terparah[0]} ({terparah[1]})
              </h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {d.alarm.map((a) => (
                  <li key={a.id} className="text-body-md">
                    <Link href={`/proyek/${a.id}`} className="font-semibold underline-offset-2 hover:underline">
                      {a.nama}
                    </Link>{" "}
                    <span className="text-text-secondary">
                      · Desa {a.desaNama} · dana {a.danaTerpakai}%, fisik {a.progres}%
                      {a.terlambatHari > 0 ? ` · lewat ${a.terlambatHari} hari` : ""}
                      {a.hariTanpaUpdate > 30 ? ` · ${a.hariTanpaUpdate} hari tanpa update` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <p id="judul-alarm-wilayah" className="rounded-xl bg-surface p-4 text-body-md md:p-6">
            Tidak ada alarm aktif di wilayah ini.
          </p>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section id="desa" className="flex scroll-mt-24 flex-col gap-4 rounded-xl bg-surface p-4 md:p-6" aria-labelledby="judul-peringkat">
          <h2 id="judul-peringkat" className="border-b border-border pb-4 text-h3">
            Peringkat desa
          </h2>
          <ol className="flex flex-col divide-y divide-border">
            {d.desa.map((x) => (
              <li key={x.id}>
                <Link href={`/desa/${x.slug}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 hover:bg-surface-muted md:px-2">
                  <span className={INISIAL}>{x.inisial}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-body-md font-semibold">Desa {x.nama}</span>
                    <span className="tnum block text-label-sm font-normal text-text-secondary">
                      Skor {x.skor} · {x.alarmAktif} alarm
                    </span>
                  </span>
                  <span className="tnum ml-auto text-right text-body-md">
                    <span className="block font-semibold">{rupiahPendek(x.belanja)}</span>
                    <span className="block text-text-secondary">{x.serapan}% terserap</span>
                  </span>
                  <SkorRing skor={x.skor} tingkat={x.tingkat} size={44} />
                  <ArrowRight className="hidden size-4 text-text-secondary md:block" strokeWidth={1.75} aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <section className="flex min-h-80 flex-col gap-3" aria-label="Peta skor desa">
          <PetaDesa desa={d.desa} />
        </section>
      </div>

      <section id="laporan" className="flex scroll-mt-24 flex-col gap-4 rounded-xl bg-surface p-4 md:p-6" aria-labelledby="judul-laporan-wilayah">
        <h2 id="judul-laporan-wilayah" className="border-b border-border pb-4 text-h3">
          Laporan warga di semua desa
        </h2>
        {d.laporan.length === 0 ? (
          <p className="text-body-md text-text-secondary">Belum ada laporan di wilayah ini.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {d.laporan.slice(0, 8).map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                <span className={INISIAL}>{l.desaInisial}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body-md font-semibold">{l.proyek ?? KATEGORI[l.kategori]}</span>
                  <span className="block text-label-sm font-normal text-text-secondary">
                    <span className="tnum">{l.tiket}</span> · Desa {l.desaNama} · {l.pelapor ?? "Anonim"} · {tanggal(l.diterimaPada)}
                  </span>
                </span>
                <ChipStatus status={l.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </ShellInternal>
  );
}
