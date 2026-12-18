import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Eye, FileText, Landmark, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { tanggal } from "@/lib/format";
import { NavHero } from "./NavBeranda";

type Props = {
  wilayah: string;
  tahun: number | null;
  jumlahDesa: number;
  namaDesa: string[];
  updateTerakhir: string | null;
};

/** Hero beranda (komponen Hero beranda, 5 ukuran): foto penuh + scrim + navbar transparan. */
export function HeroBeranda({ wilayah, tahun, jumlahDesa, namaDesa, updateTerakhir }: Props) {
  const deret: { ikon: LucideIcon; teks: string }[] = [
    ...namaDesa.map((n) => ({ ikon: Landmark, teks: `Desa ${n}` })),
    { ikon: Landmark, teks: wilayah },
    { ikon: FileText, teks: `APBDes ${tahun ?? ""}` },
    { ikon: Eye, teks: "Data terbuka untuk warga" },
  ];

  return (
    <section className="flex flex-col gap-4 pb-2 md:pb-3 lg:pb-4">
      <div className="relative isolate flex min-h-[608px] flex-col overflow-hidden md:min-h-[572px] lg:min-h-[616px] xl:min-h-[656px]">
        <Image src="/foto/hero-desa.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        {/* scrim foto: satu-satunya gradien yang diizinkan (DESIGN.md Elevation) */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary-hover/35 to-primary-hover/85" aria-hidden />
        <NavHero />
        <div className="mx-auto flex w-full max-w-content flex-1 flex-col items-start justify-end gap-5 px-4 pb-12 md:px-6 lg:px-8 lg:pb-16">
          <h1 className="text-hero text-on-primary">
            Uang desa,
            <br />
            <span className="opacity-85">terang untuk warga.</span>
          </h1>
          <p className="max-w-[560px] text-body-lg text-on-primary/90">
            APBDes {tahun} {wilayah}: lihat ke mana dana desa dipakai, pantau proyek di sekitarmu, dan laporkan kalau ada yang janggal. Tanpa perlu membuat akun.
          </p>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
            <ButtonLink href="#peringkat" varian="accent">
              Lihat daftar desa
            </ButtonLink>
            <ButtonLink href="/lacak" varian="kaca">
              Lacak tiket laporan
            </ButtonLink>
          </div>
        </div>
      </div>

      <p className="flex items-center justify-center gap-2 px-4 text-center text-body-md text-text-secondary">
        <ShieldCheck className="size-4.5 shrink-0" strokeWidth={1.75} aria-hidden />
        Data APBDes {tahun} dari {jumlahDesa} desa, diisi perangkat desa
        {updateTerakhir && ` · Diperbarui ${tanggal(updateTerakhir)}`}
      </p>

      <div className="overflow-hidden" aria-hidden>
        <div className="flex w-max animate-geser gap-10 py-1 hover:[animation-play-state:paused]">
          {[...deret, ...deret].map((d, i) => {
            const Ikon = d.ikon;
            return (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-body-lg text-text-secondary">
                <Ikon className="size-4.5" strokeWidth={1.75} />
                {d.teks}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
