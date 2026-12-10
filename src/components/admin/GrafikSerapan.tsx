import { rupiahPendek } from "@/lib/format";
import { cx } from "@/lib/cx";

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const NAMA_BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const SATU_TITIK = 5_000_000;
const TITIK_PER_BARIS = 2;
const LABEL_TIAP_BARIS = 5;
const SEL = 10; // satu titik = satu sel 10×10 di viewBox
const JARAK_BULAN = 4;

type Props = { tahun: number; data: { bulan: string; realisasi: number }[]; realisasi: number; belanja: number; serapan: number };

function Matriks({ bulan, titik, nilai, baris, iMaks, tahun }: { bulan: number[]; titik: number[]; nilai: number[]; baris: number; iMaks: number; tahun: number }) {
  const lebarBulan = TITIK_PER_BARIS * SEL;
  const lebar = bulan.length * lebarBulan + (bulan.length - 1) * JARAK_BULAN;
  const tinggi = baris * SEL;
  const labelY = Array.from({ length: Math.floor(baris / LABEL_TIAP_BARIS) + 1 }, (_, k) => k * LABEL_TIAP_BARIS);
  return (
    <div className="flex gap-2" aria-hidden>
      <div className="relative w-9 shrink-0 text-right text-label-sm font-normal text-text-secondary">
        {labelY.map((b) => (
          <span key={b} className="absolute right-0 translate-y-1/2" style={{ bottom: `calc(1.5rem + (100% - 1.5rem) * ${b / baris})` }}>
            {b === 0 ? "0" : rupiahPendek(b * TITIK_PER_BARIS * SATU_TITIK).replace("Rp", "")}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <svg viewBox={`0 0 ${lebar} ${tinggi}`} className="w-full overflow-visible">
          {bulan.map((m, j) => {
            const x0 = j * (lebarBulan + JARAK_BULAN);
            return (
              <g key={m} className="group">
                <title>{`${BULAN[m]} ${tahun}: ${rupiahPendek(nilai[m])}`}</title>
                <rect x={x0} y={0} width={lebarBulan} height={tinggi} className="fill-transparent group-hover:fill-surface-muted" />
                {Array.from({ length: titik[m] }, (_, t) => (
                  <circle
                    key={t}
                    cx={x0 + (t % TITIK_PER_BARIS) * SEL + SEL / 2}
                    cy={tinggi - Math.floor(t / TITIK_PER_BARIS) * SEL - SEL / 2}
                    r={SEL * 0.42}
                    className="fill-secondary"
                  />
                ))}
              </g>
            );
          })}
        </svg>
        <div className="flex h-4" style={{ gap: `${(JARAK_BULAN / lebar) * 100}%` }}>
          {bulan.map((m) => (
            <span key={m} className={cx("flex-1 text-center text-label-sm", m === iMaks ? "font-semibold" : "font-normal text-text-secondary")}>
              {BULAN[m]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Grafik serapan bulanan: matriks titik, 1 titik = Rp5 jt, terisi dari bawah. Di 360 hanya Jul–Des. */
export function GrafikSerapan({ tahun, data, realisasi, belanja, serapan }: Props) {
  const nilai = BULAN.map((_, i) => data.find((d) => Number(d.bulan.slice(5)) === i + 1)?.realisasi ?? 0);
  const titik = nilai.map((n) => Math.round(n / SATU_TITIK));
  const baris = Math.max(Math.ceil(Math.max(...titik) / TITIK_PER_BARIS), 1);
  const iMaks = nilai.indexOf(Math.max(...nilai));
  const iAkhir = Math.max(nilai.findLastIndex((n) => n > 0), 0);
  const semua = BULAN.map((_, i) => i);

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-surface p-4 md:p-6" aria-labelledby="judul-serapan">
      <h2 id="judul-serapan" className="text-h3">
        Serapan dana per bulan
      </h2>
      <p className="text-body-md">
        {NAMA_BULAN[iMaks]} tertinggi tahun ini: {rupiahPendek(nilai[iMaks])} terpakai. Total sampai {NAMA_BULAN[iAkhir]} {serapan}% dari APBDes.
      </p>
      <div className="hidden md:block">
        <Matriks bulan={semua} titik={titik} nilai={nilai} baris={baris} iMaks={iMaks} tahun={tahun} />
      </div>
      <div className="md:hidden">
        <Matriks bulan={semua.slice(6)} titik={titik} nilai={nilai} baris={baris} iMaks={iMaks} tahun={tahun} />
      </div>
      {/* versi teks grafik untuk pembaca layar; sr-only di pembungkus karena caption tabel tidak ikut terpotong di Firefox */}
      <div className="sr-only">
        <table>
          <caption>Realisasi per bulan {tahun}</caption>
          <tbody>
            {nilai.map((n, i) => (
              <tr key={i}>
                <th scope="row">{NAMA_BULAN[i]}</th>
                <td>{rupiahPendek(n)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-2 text-label-sm font-normal text-text-secondary md:flex-row md:items-center md:justify-between">
        <p>
          Terpakai s.d. {BULAN[iAkhir]}: {rupiahPendek(realisasi)} dari {rupiahPendek(belanja)} ({serapan}%) · 1 titik = Rp5 jt
        </p>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-secondary" aria-hidden />
          Terpakai
        </span>
      </div>
    </section>
  );
}
