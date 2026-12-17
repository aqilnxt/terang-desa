"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Ellipsis, Hammer, House, Landmark, Megaphone, Menu, UserRound, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

const MENU = [
  { label: "Beranda", href: "/", ikon: House, aktif: true },
  { label: "Desa", href: "#peringkat", ikon: Landmark },
  { label: "Proyek", href: "#perlu-diperhatikan", ikon: Hammer },
];

const LAINNYA = [
  { label: "Lacak tiket", href: "/lacak" },
  { label: "Tentang Terang Desa", href: "/tentang" },
];

function Isi({ melayang }: { melayang: boolean }) {
  const [buka, setBuka] = useState(false);
  return (
    <div className="relative">
      <div className={cx("flex items-center gap-2 md:gap-4", melayang ? "px-3 py-2 md:px-4" : "px-4 pb-3 pt-5 md:px-6 md:pt-6 lg:pb-4 lg:pt-8")}>
        <Link href="/" aria-label="Terang Desa, beranda" className="shrink-0">
          <Logo size={melayang ? 24 : 36} diAtasGelap denganNama />
        </Link>
        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Menu utama">
          {MENU.map((m) => {
            const Ikon = m.ikon;
            return (
              <Link
                key={m.label}
                href={m.href}
                aria-current={m.aktif ? "page" : undefined}
                className={cx(
                  "flex items-center gap-2 rounded-full px-4 py-2.5 text-body-md font-medium",
                  m.aktif ? "bg-secondary/16 text-secondary" : "text-on-primary/85 hover:bg-on-primary/10 hover:text-on-primary",
                )}
              >
                <Ikon className="size-4.5" strokeWidth={1.75} aria-hidden />
                {m.label}
              </Link>
            );
          })}
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2.5 text-body-md font-medium text-on-primary/85 hover:bg-on-primary/10 hover:text-on-primary">
              <Ellipsis className="size-4.5" strokeWidth={1.75} aria-hidden />
              Lainnya
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" strokeWidth={1.75} aria-hidden />
            </summary>
            <div className="absolute left-0 top-full mt-2 flex w-56 flex-col rounded-lg border border-on-primary/10 bg-primary-hover/88 p-2 shadow-sm backdrop-blur-xl">
              {LAINNYA.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-md px-3 py-2.5 text-body-md text-on-primary/85 hover:bg-on-primary/10 hover:text-on-primary">
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href="/lapor" varian="accent" ukuran="sm" ikon={<Megaphone className="size-4" strokeWidth={1.75} aria-hidden />}>
            Lapor
          </ButtonLink>
          <Link
            href="/masuk"
            className="hidden items-center gap-2 rounded-full border border-on-primary/20 py-1.5 pl-1.5 pr-4 text-body-md font-medium text-on-primary hover:bg-on-primary/10 lg:flex"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-on-primary/15">
              <UserRound className="size-4.5" strokeWidth={1.75} aria-hidden />
            </span>
            Masuk
          </Link>
          <button
            type="button"
            onClick={() => setBuka((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full text-on-primary lg:hidden"
            aria-expanded={buka}
            aria-label={buka ? "Tutup menu" : "Buka menu"}
          >
            {buka ? <X className="size-6" strokeWidth={1.75} /> : <Menu className="size-6" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
      {buka && (
        <nav className="absolute inset-x-2 top-full z-50 mt-2 flex flex-col rounded-xl bg-surface-raised p-2 shadow-lg lg:hidden" aria-label="Menu utama">
          {[...MENU, ...LAINNYA, { label: "Masuk perangkat desa", href: "/masuk" }].map((m) => (
            <Link key={m.label} href={m.href} onClick={() => setBuka(false)} className="rounded-md px-3.5 py-3 text-body-lg text-text-primary hover:bg-accent-strong">
              {m.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

/** Id penanda di puncak beranda (src/app/page.tsx); begitu terlewat, navbar hero berganti ke Navbar melayang. */
const SENTINEL_BERANDA = "awal-beranda";

function useSudahScroll() {
  const [lewat, setLewat] = useState(false);

  useEffect(() => {
    const el = document.getElementById(SENTINEL_BERANDA);
    if (!el) {
      return;
    }
    const obs = new IntersectionObserver(([e]) => setLewat(!e.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return lewat;
}

/** Navbar transparan di dalam foto hero; memudar saat Navbar melayang muncul. */
export function NavHero() {
  const lewat = useSudahScroll();
  return (
    <div className={cx("transition duration-200", lewat && "pointer-events-none opacity-0")} aria-hidden={lewat || undefined} inert={lewat}>
      <Isi melayang={false} />
    </div>
  );
}

/** Navbar melayang (DESIGN.md Hero beranda): muncul begitu halaman di-scroll, fade + turun 8 px 200 ms. */
export function NavMelayang() {
  const tampil = useSudahScroll();

  return (
    <div
      className={cx(
        "fixed inset-x-2 top-2 z-50 mx-auto max-w-[1392px] rounded-full border border-on-primary/10 bg-primary-hover/88 shadow-lg backdrop-blur-xl transition duration-200 md:inset-x-4 md:top-4",
        tampil ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
      )}
      aria-hidden={!tampil}
      inert={!tampil}
    >
      <Isi melayang />
    </div>
  );
}
