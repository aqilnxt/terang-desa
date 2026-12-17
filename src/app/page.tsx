import { Suspense, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { HeroBeranda } from "@/components/beranda/HeroBeranda";
import { NavMelayang } from "@/components/beranda/NavBeranda";
import { CaraKerja } from "@/components/beranda/CaraKerja";
import { KartuDesa } from "@/components/beranda/KartuDesa";
import { KartuProyek } from "@/components/proyek/KartuProyek";
import { AngkaNaik } from "@/components/ui/AngkaNaik";
import { dataBeranda } from "@/server/services/portal";

/** SCR-01 BERANDA (S-01-beranda). */
export default function Beranda() {
  return (
    <>
      <Suspense fallback={<IsiMemuat />}>
        <IsiBeranda />
      </Suspense>
      <FooterPublik />
    </>
  );
}

async function IsiBeranda() {
  const b = await dataBeranda();
  const jumlah = b.perluDiperhatikan.length;
  const a = b.angka;
  return (
    <>
      <NavMelayang />
      <div id="awal-beranda" className="pointer-events-none absolute inset-x-0 top-0 h-4" aria-hidden />
      <HeroBeranda wilayah={b.wilayah} tahun={b.tahun} jumlahDesa={b.desa.length} namaDesa={b.desa.map((d) => d.nama)} updateTerakhir={b.updateTerakhir} />
      <main className="flex flex-col">
        <section className="mx-auto flex w-full max-w-content flex-col gap-5 px-4 py-section-sm md:px-6 lg:px-8 lg:py-section-md">
          <div>
            <h2 className="text-display">{b.wilayah} dalam angka</h2>
            <p className="text-body-lg text-text-secondary">
              Ringkasan APBDes {b.tahun} dari {b.desa.length} desa, dihitung dari data yang diisi perangkat desa.
            </p>
          </div>
          <dl className="muncul-gulir grid gap-px overflow-hidden rounded-xl bg-border md:grid-cols-2 lg:grid-cols-4">
            <Angka label={`Belanja ${b.tahun}`} nilai={<AngkaNaik nilai={a.belanja} format="rupiah" />} ket={`Gabungan APBDes ${b.desa.length} desa`} />
            <Angka label="Rata-rata serapan" nilai={<AngkaNaik nilai={a.serapan} format="persen" />} ket="Dana terpakai dari anggaran" />
            <Angka label="Proyek dipantau" nilai={<AngkaNaik nilai={a.berjalan + a.selesai} format="angka" />} ket={`${a.berjalan} berjalan · ${a.selesai} selesai`} />
            <Angka label="Proyek beralarm" nilai={<AngkaNaik nilai={a.alarm} format="angka" />} ket={`Di ${a.desaAlarm} dari ${b.desa.length} desa`} />
          </dl>
        </section>

        <div className="bg-surface">
          <CaraKerja papan={b.papan} />
        </div>

        {jumlah > 0 && (
          <section id="perlu-diperhatikan" className="mx-auto flex w-full max-w-content flex-col gap-6 px-4 py-section-sm md:px-6 lg:px-8 lg:pt-section-md">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-display">Perlu diperhatikan</h2>
                <p className="text-body-lg text-text-secondary">
                  {jumlah === 1 ? "Proyek ini dananya" : `${jumlah === 2 ? "Dua" : jumlah} proyek ini dananya`} sudah jauh lebih banyak terpakai daripada pekerjaan di lapangan.
                </p>
              </div>
              <div className="hidden md:block">
                <ButtonLink href="#peringkat" varian="ghost">
                  Lihat semua proyek
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-4 *:muncul-gulir lg:grid-cols-2 lg:gap-6">
              {b.perluDiperhatikan.map((p) => (
                <KartuProyek key={p.id} proyek={p} lebar />
              ))}
            </div>
            <div className="md:hidden">
              <ButtonLink href="#peringkat" varian="ghost" penuh>
                Lihat semua proyek
              </ButtonLink>
            </div>
          </section>
        )}

        <section id="peringkat" className="mx-auto flex w-full max-w-content scroll-mt-24 flex-col gap-6 px-4 pb-section-lg pt-section-sm md:px-6 lg:px-8">
          <div>
            <h2 className="text-display">Peringkat skor transparansi</h2>
            <p className="text-body-lg text-text-secondary">
              Skor dihitung dari kelengkapan data anggaran, ketepatan update proyek, dan tindak lanjut laporan warga.
            </p>
          </div>
          <div className="grid gap-4 *:muncul-gulir md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {b.desa.map((d) => (
              <KartuDesa key={d.id} desa={d} tahun={b.tahun} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

/** Satu sel panel Angka kecamatan (isi KPI card Viz=None tanpa kartu sendiri). */
function Angka({ label, nilai, ket }: { label: string; nilai: ReactNode; ket: string }) {
  return (
    <div className="flex flex-col gap-3 bg-surface p-5">
      <dt className="text-h3">{label}</dt>
      <dd className="flex flex-col gap-2">
        <span className="tnum text-kpi">{nilai}</span>
        <span className="text-body-md text-text-secondary">{ket}</span>
      </dd>
    </div>
  );
}

function IsiMemuat() {
  return (
    <main className="mx-auto grid w-full max-w-content gap-6 px-4 py-section-sm md:grid-cols-2 lg:grid-cols-3" aria-busy>
      <SkeletonKartu />
      <SkeletonKartu />
      <SkeletonKartu />
    </main>
  );
}
