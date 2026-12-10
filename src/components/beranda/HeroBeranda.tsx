import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Eye, FileText, Landmark, Megaphone, ShieldCheck } from "lucide-react";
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

/** Hero beranda (komponen Hero beranda, 5 ukuran): kartu foto + scrim + navbar transparan. */
export function HeroBeranda({ wilayah, tahun, jumlahDesa, namaDesa, updateTerakhir }: Props) {
  const deret: { ikon: LucideIcon; teks: string }[] = [
    ...namaDesa.map((n) => ({ ikon: Landmark, teks: `Desa ${n}` })),
    { ikon: Landmark, teks: wilayah },
    { ikon: FileText, teks: `APBDes ${tahun ?? ""}` },
    { ikon: Eye, teks: "Data terbuka untuk warga" },
  ];

  return (
    <section className="flex flex-col gap-4 p-2 md:p-3 lg:p-4">
      <div className="relative isolate flex min-h-[600px] flex-col overflow-hidden rounded-[20px] md:min-h-[560px] md:rounded-[24px] lg:min-h-[600px] lg:rounded-[28px] xl:min-h-[640px]">
        <Image src="/foto/hero-desa.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        {/* scrim foto: satu-satunya gradien yang diizinkan (DESIGN.md Elevation) */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary-hover/35 to-primary-hover/85" aria-hidden />
        <NavHero />
        <div className="mx-auto flex max-w-[820px] flex-1 flex-col items-center justify-center gap-5 px-4 pb-10 text-center md:px-8">
          <span className="flex items-center gap-2 rounded-full border border-on-primary/20 bg-on-primary/12 px-3 py-1.5 text-label-sm text-on-primary backdrop-blur">
            <Landmark className="size-4" strokeWidth={1.75} aria-hidden />
            {wilayah} · APBDes {tahun}
          </span>
          <h1 className="text-hero text-on-primary">
            Uang desa,
            <br />
            <span className="opacity-62">terang untuk warga.</span>
          </h1>
          <p className="max-w-[640px] text-body-lg text-on-primary/90">
            Lihat ke mana dana desa dipakai, pantau proyek di sekitarmu, dan laporkan kalau ada yang janggal. Tanpa perlu membuat akun.
          </p>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
            <ButtonLink href="#peringkat" varian="accent" ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
              Lihat daftar desa
            </ButtonLink>
            <ButtonLink
              href="/lacak"
              varian="kaca"
              ikon={<Eye className="size-5" strokeWidth={1.75} aria-hidden />}
            >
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
        <div className="flex w-max animate-geser gap-10 py-1">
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
