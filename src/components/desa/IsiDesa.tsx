import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { ProgressGanda } from "@/components/ui/ProgressGanda";
import { SkorRing } from "@/components/ui/SkorRing";
import { SumberData } from "@/components/ui/SumberData";
import { rupiahPendek, tanggal } from "@/lib/format";
import type { HalamanDesa, ProyekKartu } from "@/server/services/portal";

const TINGKAT = { tinggi: "Tinggi", sedang: "Sedang", rendah: "Rendah" } as const;
const ANGKA = ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima"];
const BATAS_SELISIH = 30; // RULE-01 (a)

/** 8 Des, tanpa tahun. */
const tanggalPendek = (t: string) => tanggal(t).replace(/ \d{4}$/, "");
const persen = (bagian: number, total: number) => (total === 0 ? 0 : Math.floor((bagian * 100) / total));

/** Keterangan kartu proyek beralarm: alasan alarm yang paling penting dulu (RULE-01). */
function alasanAlarm(p: ProyekKartu) {
  if (p.terlambatHari > 0) {
    return `Lewat target ${tanggal(p.targetSelesai)}`;
  }
  if (p.hariTanpaUpdate > BATAS_SELISIH) {
    return `Update terakhir ${tanggalPendek(p.updateTerakhir)} (${p.hariTanpaUpdate} hari lalu)`;
  }
  return `Target ${tanggal(p.targetSelesai)}`;
}

/** Keterangan komponen Kebaruan update; proyek selesai ikut dihitung RULE-02, jadi disebut terpisah. */
function ketDiam({ jumlah, selesai }: HalamanDesa["proyekDiam"]) {
  const ket = `${jumlah} proyek tanpa update lebih dari 30 hari`;
  if (selesai === 0) {
    return ket;
  }
  return `${ket}, ${selesai === jumlah ? "sudah selesai" : `${selesai} di antaranya sudah selesai`}`;
}

function TautanPanah({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1 text-body-md font-semibold">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
    </Link>
  );
}

function Foto({ src, alt, sizes }: { src: string | null; alt: string; sizes: string }) {
  return src ? (
    <Image src={src} alt={alt} fill sizes={sizes} className="-z-10 object-cover" />
  ) : (
    <span className="absolute inset-0 -z-10 flex items-center justify-center bg-surface-muted text-text-disabled">
      <ImageOff className="size-6" strokeWidth={1.75} aria-hidden />
    </span>
  );
}

/** Isi desa (5 ukuran): uang terpakai, proyek alarm, proyek lain, ke mana uangnya, strip skor. */
export function IsiDesa({ h }: { h: HalamanDesa }) {
  const d = h.desa;
  const jumlahAlarm = h.proyekAlarm.length;
  const semuaSelisih = h.proyekAlarm.every((p) => p.selisihPoin > BATAS_SELISIH);
  const ringkasProyek = [
    `${h.jumlahProyek} proyek tahun ${d.tahun}.`,
    jumlahAlarm > 0 &&
      `${ANGKA[jumlahAlarm] ?? jumlahAlarm} perlu dicek${semuaSelisih ? " karena dana terpakai jauh di atas progres fisik" : ""}.`,
  ]
    .filter(Boolean)
    .join(" ");
  const komponen = [
    {
      nama: "Kelengkapan data",
      nilai: d.skor.kelengkapan,
      ket: d.skor.kelengkapan === 100 ? "Semua bidang & proyek terisi" : null,
    },
    {
      nama: "Kebaruan update",
      nilai: d.skor.kebaruan,
      ket: h.proyekDiam.jumlah > 0 ? ketDiam(h.proyekDiam) : null,
    },
    // jumlah laporan tidak terbaca publik (RLS), jadi tanpa keterangan (DEC-16)
    { nama: "Tindak lanjut laporan", nilai: d.skor.tindakLanjut, ket: null },
  ];

  return (
    <div className="flex flex-col gap-6 px-4 pb-10 pt-6 md:gap-8 md:px-6 md:pb-18 md:pt-10 lg:gap-12 lg:px-8 xl:px-30 2xl:px-80">
      {/* uang terpakai */}
      <section className="flex flex-col gap-4 rounded-xl bg-primary p-5 text-on-primary md:gap-6 md:p-9" aria-labelledby="uang-terpakai">
        <h2 id="uang-terpakai" className="text-body-md md:text-body-lg">
          Uang desa yang sudah dipakai tahun ini
        </h2>
        <p className="flex flex-col gap-0.5 md:flex-row md:items-end md:gap-3">
          <span className="tnum text-hero">{rupiahPendek(d.realisasi)}</span>
          <span className="tnum text-body-lg font-medium text-text-disabled md:text-h1 md:font-medium">
            dari {rupiahPendek(d.belanja)} belanja {d.tahun}
          </span>
        </p>
        <div className="h-2.5 overflow-hidden rounded-full bg-primary-hover md:h-3.5" aria-hidden>
          <div className="h-full rounded-full bg-secondary" style={{ width: `${Math.min(d.serapan, 100)}%` }} />
        </div>
        <dl className="flex flex-col gap-2.5 md:flex-row md:gap-10">
          {[
            { label: "Terserap", nilai: `${d.serapan}%` },
            { label: "Sisa anggaran", nilai: rupiahPendek(d.sisa) },
            { label: "Rata-rata progres fisik", nilai: `${d.rataProgres}%` },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2 md:flex-col md:items-start md:gap-0.5">
              <dt className="flex-1 text-body-md text-text-disabled md:text-label-sm md:font-normal">{f.label}</dt>
              <dd className="tnum text-body-lg font-semibold md:text-h1">{f.nilai}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* proyek */}
      <section className="flex flex-col gap-4 md:gap-6" aria-labelledby="proyek-desa">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-6">
          <div className="flex flex-1 flex-col gap-1.5">
            <h2 id="proyek-desa" className="text-h2 md:text-h1 md:font-bold">
              Yang sedang dikerjakan di {d.nama}
            </h2>
            <p className="text-body-md text-text-secondary md:text-body-lg">{ringkasProyek}</p>
          </div>
          <TautanPanah href={`/desa/${d.slug}/proyek`}>Semua proyek</TautanPanah>
        </div>

        {jumlahAlarm > 0 && (
          <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
            {h.proyekAlarm.map((p) => (
              <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
                <div className="relative isolate flex h-40 items-start p-4 md:h-45 md:p-5 lg:h-50">
                  <Foto src={p.foto} alt={`Foto progres ${p.nama}`} sizes="(min-width: 1024px) 50vw, 100vw" />
                  <ChipStatus status="alarm" />
                </div>
                <div className="flex flex-col gap-4 p-4 md:p-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-h3">{p.nama}</h3>
                    <p className="text-body-md text-text-secondary">
                      {p.lokasi} · {alasanAlarm(p)}
                    </p>
                  </div>
                  <ProgressGanda danaTerpakai={p.danaTerpakai} progresFisik={p.progres} alarm />
                  <TautanPanah href={`/proyek/${p.id}`}>Lihat foto & timeline</TautanPanah>
                </div>
              </article>
            ))}
          </div>
        )}

        {h.proyekLain.length > 0 && (
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {h.proyekLain.map((p) => (
              <Link key={p.id} href={`/proyek/${p.id}`} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
                <div className="relative isolate size-18 shrink-0 overflow-hidden rounded-md md:size-22">
                  <Foto src={p.foto} alt="" sizes="88px" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                  <ChipStatus status={p.status} />
                  <p className="text-body-lg font-semibold">{p.nama}</p>
                  <p className="text-label-sm font-normal text-text-secondary">
                    {p.status === "selesai" ? `Selesai ${tanggal(p.updateTerakhir)}` : `Target ${tanggal(p.targetSelesai)}`}
                  </p>
                  <p className="tnum text-label-sm">
                    Dana {p.danaTerpakai}% · fisik {p.progres}%
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ke mana uangnya */}
      <section className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 md:gap-7 md:p-8" aria-labelledby="ke-mana-uangnya">
        <div className="flex flex-col gap-1">
          <h2 id="ke-mana-uangnya" className="text-h3 md:text-h2">
            Ke mana uangnya
          </h2>
          <p className="text-body-md text-text-secondary">Persentase anggaran tiap bidang yang sudah direalisasikan.</p>
        </div>
        <ul className="flex flex-col gap-5 md:grid md:grid-cols-5 md:gap-4 lg:gap-6">
          {h.bidang.map((b) => {
            const pct = persen(b.realisasi, b.anggaran);
            return (
              <li key={b.id}>
                {/* 360: baris bar horizontal */}
                <div className="flex flex-col gap-1.5 md:hidden">
                  <div className="flex items-start gap-3">
                    <span className="flex-1 text-body-md font-semibold">{b.nama}</span>
                    <span className="tnum text-body-lg font-semibold">{pct}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-chart-track" aria-hidden>
                    <div className="h-full rounded-full bg-secondary" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="tnum text-label-sm font-normal text-text-secondary">
                    {rupiahPendek(b.realisasi)} dari {rupiahPendek(b.anggaran)}
                  </span>
                </div>
                {/* 768+: batang tegak */}
                <div className="hidden flex-col gap-2.5 md:flex">
                  <span className="tnum text-h1 font-bold">{pct}%</span>
                  <div className="flex h-40 items-end overflow-hidden rounded-md bg-chart-track lg:h-45" aria-hidden>
                    <div className="w-full rounded-md bg-secondary" style={{ height: `${pct}%` }} />
                  </div>
                  <span className="text-label-sm lg:text-body-md lg:font-semibold">{b.nama}</span>
                  <span className="tnum text-label-sm font-normal text-text-secondary">
                    {rupiahPendek(b.realisasi)} / {rupiahPendek(b.anggaran)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* skor */}
      <section
        className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 md:p-6 lg:flex-row lg:items-center lg:gap-10"
        aria-label="Skor transparansi"
      >
        <div className="flex items-center gap-4">
          <SkorRing skor={d.skor.nilai} tingkat={d.skor.tingkat} size={96} />
          <div className="flex flex-col gap-0.5">
            <p className="text-body-md text-text-secondary">Skor transparansi</p>
            <p className="tnum text-h1 font-bold">
              {d.skor.nilai} · {TINGKAT[d.skor.tingkat]}
            </p>
            <p className="text-label-sm font-normal text-text-secondary">
              Peringkat {d.skor.peringkat} dari {d.skor.dari} desa
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-4 md:flex-row md:gap-6">
          {komponen.map((k) => (
            <div key={k.nama} className="flex flex-1 flex-col gap-1.5">
              <div className="flex items-start gap-2">
                <p className="flex-1 text-body-md font-semibold">{k.nama}</p>
                <p className="tnum text-body-lg font-semibold">{k.nilai}</p>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-chart-track" aria-hidden>
                <div className="h-full rounded-full bg-secondary" style={{ width: `${k.nilai}%` }} />
              </div>
              {k.ket && <p className="text-label-sm font-normal text-text-secondary">{k.ket}</p>}
            </div>
          ))}
        </div>
      </section>

      {h.updateTerakhir && (
        <SumberData>
          APBDes {d.tahun}, diisi perangkat Desa {d.nama} · Diperbarui {tanggal(h.updateTerakhir)}
        </SumberData>
      )}
    </div>
  );
}
