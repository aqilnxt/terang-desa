"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Landmark, Megaphone, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

export type MenuAktif = "beranda" | "proyek" | "jejak" | "lacak" | null;

type Props = {
  /** Desa yang sedang dibuka; tanpa desa, menu Proyek dan Jejak mengarah ke beranda. */
  desa?: { nama: string; slug: string };
  aktif?: MenuAktif;
};

function menu(desa?: Props["desa"]) {
  return [
    { id: "beranda" as const, label: "Beranda", href: "/" },
    { id: "proyek" as const, label: "Proyek", href: desa ? `/desa/${desa.slug}/proyek` : "/#peringkat" },
    { id: "jejak" as const, label: "Jejak perubahan", href: desa ? `/desa/${desa.slug}/jejak` : "/#peringkat" },
    { id: "lacak" as const, label: "Lacak tiket", href: "/lacak" },
  ];
}

/** Header publik (DESIGN.md Header publik: Desktop, Tablet, Mobile, Mobile menu). */
export function HeaderPublik({ desa, aktif = null }: Props) {
  const [buka, setBuka] = useState(false);
  const items = menu(desa);
  const lapor = desa ? `/lapor?desa=${desa.slug}` : "/lapor";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex max-w-content items-center gap-4 px-4 py-3 md:px-6 lg:px-8">
        <Link href="/" aria-label="Terang Desa, beranda">
          <Logo denganNama />
        </Link>
        {desa && (
          <Link
            href={`/desa/${desa.slug}`}
            className="hidden items-center gap-1.5 rounded-md bg-surface-muted py-2 pl-3 pr-2.5 text-body-md font-medium md:inline-flex"
          >
            <Landmark className="size-4" strokeWidth={1.75} aria-hidden />
            Desa {desa.nama}
            <ChevronDown className="size-4 text-text-secondary" strokeWidth={1.75} aria-hidden />
          </Link>
        )}

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Menu utama">
          {items.map((i) => (
            <Link
              key={i.id}
              href={i.href}
              aria-current={aktif === i.id ? "page" : undefined}
              className={cx(
                "rounded-md px-3.5 py-2.5 text-body-md font-medium",
                aktif === i.id ? "bg-accent-strong text-on-accent-strong" : "text-text-secondary hover:bg-accent-strong hover:text-on-accent-strong",
              )}
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <ButtonLink href={lapor} varian="accent" ukuran="sm" ikon={<Megaphone className="size-4" strokeWidth={1.75} aria-hidden />} className="ml-auto lg:ml-2">
          Lapor
        </ButtonLink>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-md lg:hidden"
          aria-expanded={buka}
          aria-controls="menu-publik"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          onClick={() => setBuka((v) => !v)}
        >
          {buka ? <X className="size-6" strokeWidth={1.75} /> : <Menu className="size-6" strokeWidth={1.75} />}
        </button>
      </div>

      {buka && (
        <nav id="menu-publik" className="border-t border-border px-4 pb-4 pt-2 lg:hidden" aria-label="Menu utama">
          {desa && (
            <Link href={`/desa/${desa.slug}`} className="mb-2 flex items-center gap-2 rounded-md bg-surface-muted px-3.5 py-3 text-body-md font-medium">
              <Landmark className="size-4" strokeWidth={1.75} aria-hidden />
              Desa {desa.nama}
            </Link>
          )}
          {items.map((i) => (
            <Link
              key={i.id}
              href={i.href}
              aria-current={aktif === i.id ? "page" : undefined}
              onClick={() => setBuka(false)}
              className={cx(
                "flex rounded-md px-3.5 py-3 text-body-lg",
                aktif === i.id ? "bg-accent-strong font-semibold" : "text-text-secondary",
              )}
            >
              {i.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
