import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, ExternalLink, Plus, TriangleAlert } from "lucide-react";
import { ShellInternal } from "@/components/internal/ShellInternal";
import { GrafikSerapan } from "@/components/admin/GrafikSerapan";
import { KpiCard, VizBatang, VizDonut } from "@/components/admin/KpiCard";
import { LaporanTerbaru } from "@/components/admin/LaporanTerbaru";
import { JadwalProyek } from "@/components/proyek/JadwalProyek";
import { ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { SkeletonKartu } from "@/components/ui/Feedback";
import { kelompok } from "@/lib/proyek";
import { rupiahPenuh, rupiahPendek, tanggal } from "@/lib/format";
import { sesiInternal } from "@/server/services/auth";
import { dataDasborAdmin } from "@/server/services/admin";

export const metadata: Metadata = { title: "Dasbor admin desa · Terang Desa" };

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BATAS_SELISIH = 30; // RULE-01 (a)

/** SCR-09 DASBOR_ADMIN (S-09-admin). */
export default function DasborAdmin() {
  return (
    <Suspense fallback={<Memuat />}>
      <Isi />
    </Suspense>
  );
}

const hariIni = () =>
  new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date()).replace(".", "");

async function Isi() {
  const p = await sesiInternal("admin_desa");
  const d = await dataDasborAdmin(p);
  if (!d) {
    return null;
  }
  const { desa } = d;
  const blnIni = new Date().getMonth();
  const nilaiBulan = (i: number) => d.serapanBulanan.find((b) => Number(b.bulan.slice(5)) === i + 1)?.realisasi ?? 0;
  const belanjaIni = nilaiBulan(blnIni);
  const belanjaLalu = nilaiBulan(blnIni - 1);
  const persenBulan = belanjaLalu ? Math.round(((belanjaIni - belanjaLalu) / belanjaLalu) * 100) : 0;
  const kumulatifLalu = d.serapanBulanan.filter((b) => Number(b.bulan.slice(5)) <= blnIni).reduce((n, b) => n + b.realisasi, 0);
  const poinSerapan = desa.serapan - (desa.belanja ? Math.floor((kumulatifLalu * 100) / desa.belanja) : 0);
  const semuaSelisih = d.alarm.every((x) => x.selisihPoin > BATAS_SELISIH);
  const blnLaluNama = BULAN[(blnIni + 11) % 12];

  return (
    <ShellInternal
      peran="admin_desa"
      aktif="dasbor"
      pengguna={p}
      lingkup={`${p.lingkup} · ${hariIni()}`}
      judul="Dasbor"
      badge={{ laporan: d.belumDitanggapi }}
      aksi={
        <span className="hidden items-center gap-2 md:flex">
          <Link href={`/desa/${desa.slug}`} className="flex size-10 items-center justify-center rounded-md border border-border text-text-secondary hover:bg-surface-muted" aria-label="Buka halaman publik desa">
            <ExternalLink className="size-5" strokeWidth={1.75} aria-hidden />
          </Link>
          <ButtonLink href="/admin/proyek" varian="accent" ikon={<Plus className="size-5" strokeWidth={1.75} aria-hidden />}>
            Update progres
          </ButtonLink>
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-h1 font-bold">Ringkasan Desa {desa.nama}</h2>
        <p className="text-body-md text-text-secondary">
          APBDes {desa.tahun} {rupiahPenuh(desa.belanja).replace(/\.000\.000$/, " jt")} · {d.proyekBerjalan.length} proyek berjalan, {d.alarm.length} ditandai alarm. Setiap perubahan data otomatis tercatat di jejak publik.
        </p>
        <details className="relative self-start">
          <summary className="flex cursor-pointer list-none items-center gap-2 min-h-11 rounded-md border border-border bg-surface px-4 py-2.5 text-body-md hover:bg-surface-muted">
            Tambah data
            <ChevronDown className="size-4" strokeWidth={1.75} aria-hidden />
          </summary>
          <div className="absolute left-0 top-full z-20 mt-2 flex w-56 flex-col rounded-lg bg-surface p-1.5 shadow-lg">
            <Link href="/admin/anggaran?tambah=1" className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-body-md hover:bg-surface-muted">
              Tambah pos anggaran
            </Link>
            <Link href="/admin/proyek?tambah=1" className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-body-md hover:bg-surface-muted">
              Tambah proyek
            </Link>
          </div>
        </details>
      </div>

      {d.alarm.length > 0 && (
        <section className="flex flex-col gap-3 rounded-xl bg-error-subtle p-4 md:flex-row md:items-start md:p-5" aria-labelledby="judul-alarm-admin">
          <TriangleAlert className="size-5 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          <div className="flex-1">
            <h2 id="judul-alarm-admin" className="text-body-md font-semibold">
              {d.alarm.length} proyek {semuaSelisih ? "dananya jauh di atas progres" : "ditandai alarm"}
            </h2>
            <p className="text-body-md">{d.alarm.map((x) => `${x.nama} (dana ${x.danaTerpakai}%, fisik ${x.progres}%)`).join(" · ")}</p>
          </div>
          <Link href="/admin/proyek?status=alarm" className="flex min-h-11 items-center gap-1 text-body-md font-semibold">
            Lihat proyek
            <ArrowRight className="size-4 text-secondary" strokeWidth={1.75} aria-hidden />
          </Link>
        </section>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard
          judul="Belanja bulan ini"
          href="/admin/anggaran"
          tren={belanjaLalu ? { naik: persenBulan >= 0, teks: `${Math.abs(persenBulan)}% dari ${blnLaluNama.slice(0, 3)}` } : undefined}
          nilai={rupiahPendek(belanjaIni)}
          ket={`${BULAN[blnIni]} ${desa.tahun} · vs ${blnLaluNama}`}
          viz={<VizBatang nilai={[nilaiBulan(blnIni - 2), belanjaLalu, belanjaIni]} />}
        />
        <KpiCard
          judul="Serapan APBDes"
          href="/admin/anggaran"
          tren={{ naik: poinSerapan >= 0, teks: `${Math.abs(poinSerapan)} poin dari ${blnLaluNama.slice(0, 3)}` }}
          nilai={rupiahPendek(desa.realisasi)}
          ket={`dari ${rupiahPendek(desa.belanja)} · s.d. ${BULAN[blnIni].slice(0, 3)} ${desa.tahun}`}
          viz={<VizDonut persen={desa.serapan} />}
        />
        <KpiCard
          judul="Laporan warga"
          href="/admin/laporan"
          tren={{ naik: d.laporanSepekan > 0, teks: `${d.laporanSepekan} baru minggu ini` }}
          nilai={String(d.laporan.length)}
          ket={`${d.belumDitanggapi} belum ditanggapi`}
        />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          <GrafikSerapan tahun={desa.tahun} data={d.serapanBulanan} realisasi={desa.realisasi} belanja={desa.belanja} serapan={desa.serapan} />
          {d.proyekBerjalan.length > 0 && (
            <section className="hidden flex-col gap-4 rounded-xl bg-surface p-6 md:flex" aria-labelledby="judul-proyek-berjalan">
              <h2 id="judul-proyek-berjalan" className="text-h3">
                Proyek berjalan
              </h2>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-muted text-body-md font-semibold">
                    <th scope="col" className="rounded-l-md px-4 py-3">Proyek</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                    <th scope="col" className="px-4 py-3">Dana</th>
                    <th scope="col" className="rounded-r-md px-4 py-3">Fisik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {d.proyekBerjalan.map((x) => (
                    <tr key={x.id}>
                      <td className="px-4 py-4">
                        <Link href={`/proyek/${x.id}`} className="text-body-md font-semibold hover:underline">
                          {x.nama}
                        </Link>
                        <p className="text-label-sm font-normal text-text-secondary">
                          {x.lokasi} · target {tanggal(x.targetSelesai)}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <ChipStatus status={kelompok(x)} />
                      </td>
                      <td className="tnum px-4 py-4 text-body-md">{x.danaTerpakai}%</td>
                      <td className="tnum px-4 py-4 text-body-md">{x.progres}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
        <div className="flex flex-col gap-6">
          <LaporanTerbaru laporan={d.laporan} />
          {d.targetTerdekat && <JadwalProyek proyek={d.targetTerdekat} judul="Target terdekat" />}
        </div>
      </div>
    </ShellInternal>
  );
}

function Memuat() {
  return (
    <div className="grid gap-4 p-4 md:grid-cols-3 lg:p-8" aria-busy>
      <SkeletonKartu />
      <SkeletonKartu />
      <SkeletonKartu />
    </div>
  );
}
