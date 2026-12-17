import Link from "next/link";
import Image from "next/image";
import { Megaphone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";

type Props = {
  /** Banner ajakan lapor di atas footer; matikan di halaman lapor dan lacak. */
  ajakan?: boolean;
  desaSlug?: string;
};

const kolom = (desaSlug?: string) => [
  {
    judul: "Untuk warga",
    tautan: [
      { label: "Proyek desa", href: desaSlug ? `/desa/${desaSlug}/proyek` : "/#peringkat" },
      { label: "Jejak perubahan", href: desaSlug ? `/desa/${desaSlug}/jejak` : "/#peringkat" },
      { label: "Lacak tiket", href: "/lacak" },
      { label: "Cara melapor", href: "/tentang#cara-melapor" },
    ],
  },
  {
    judul: "Tentang",
    tautan: [
      { label: "Tentang Terang Desa", href: "/tentang" },
      { label: "Panduan pakai", href: "/tentang#panduan" },
      { label: "Kebijakan privasi", href: "/tentang#privasi" },
    ],
  },
  {
    judul: "Perangkat desa",
    tautan: [{ label: "Masuk perangkat desa", href: "/masuk" }],
  },
];

/** Footer publik (DESIGN.md Footer publik: banner ajakan dengan scrim foto + tautan + watermark). */
export function FooterPublik({ ajakan = true, desaSlug }: Props) {
  return (
    <footer className="mt-auto bg-surface">
      {ajakan && (
        <section className="relative isolate overflow-hidden">
          <Image src="/foto/sawah.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
          {/* scrim foto: satu-satunya gradien yang boleh (DESIGN.md Elevation) */}
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary-hover/35 to-primary-hover/85" aria-hidden />
          <div className="mx-auto flex max-w-content flex-col items-start gap-4 px-4 py-16 md:items-center md:px-20 md:text-center">
            <span className="rounded-full bg-on-primary/15 px-3 py-1 text-label-sm text-on-primary">Lapor tanpa perlu akun</span>
            <h2 className="text-display text-on-primary">Lihat yang janggal di proyek desa?</h2>
            <p className="max-w-xl text-body-lg text-on-primary/90">
              Laporkan dengan foto dan lokasi. Kamu dapat nomor tiket untuk melacak tindak lanjutnya.
            </p>
            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
              <ButtonLink href={desaSlug ? `/lapor?desa=${desaSlug}` : "/lapor"} varian="accent" ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
                Lapor kejanggalan
              </ButtonLink>
              <ButtonLink href="/lacak" varian="outline">
                Lacak tiket
              </ButtonLink>
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto flex max-w-content flex-col gap-8 px-4 pb-8 pt-12 md:px-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex max-w-xs flex-col gap-2 lg:mr-auto">
            <Logo denganNama />
            <p className="text-body-md font-medium">Uang desa, terang untuk warga.</p>
            <p className="text-body-md text-text-secondary">Anggaran dan proyek desa bisa dilihat, dipantau, dan dilaporkan siapa saja.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            {kolom(desaSlug).map((k) => (
              <div key={k.judul} className="flex flex-col gap-2">
                <p className="text-body-md font-semibold">{k.judul}</p>
                {k.tautan.map((t) => (
                  <Link key={t.label} href={t.href} className="flex min-h-11 items-center text-body-md text-text-secondary hover:text-text-primary">
                    {t.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="border-t border-border pt-6 text-label-sm text-text-secondary">
          Data contoh untuk lomba Techcomfest 2027 · bukan data resmi desa.
        </p>
      </div>
      <p className="h-[0.8em] select-none overflow-hidden text-center text-[clamp(64px,14vw,200px)] font-bold leading-none tracking-tight text-background" aria-hidden>
        Terang Desa
      </p>
    </footer>
  );
}
