import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Bell, FileText, History, LayoutDashboard, LogOut, MapPinned, TriangleAlert, Wallet, Hammer } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cx } from "@/lib/cx";

export type Peran = "admin_desa" | "pengawas";

type ItemNav = { id: string; label: string; href: string; ikon: LucideIcon; badge?: number };

/** Menu sesuai peran (DESIGN.md Sidebar internal: badge hanya untuk hal yang perlu ditindak). */
export function navInternal(peran: Peran, badge: { laporan?: number; alarm?: number } = {}): ItemNav[] {
  if (peran === "pengawas") {
    return [
      { id: "dasbor", label: "Dasbor", href: "/pengawas", ikon: LayoutDashboard },
      { id: "desa", label: "Desa", href: "/pengawas#desa", ikon: MapPinned },
      { id: "laporan", label: "Laporan", href: "/pengawas#laporan", ikon: FileText, badge: badge.laporan },
      { id: "alarm", label: "Alarm", href: "/pengawas#alarm", ikon: TriangleAlert, badge: badge.alarm },
      { id: "jejak", label: "Jejak", href: "/pengawas#jejak", ikon: History },
    ];
  }
  return [
    { id: "dasbor", label: "Dasbor", href: "/admin", ikon: LayoutDashboard },
    { id: "anggaran", label: "Anggaran", href: "/admin/anggaran", ikon: Wallet },
    { id: "proyek", label: "Proyek", href: "/admin/proyek", ikon: Hammer },
    { id: "laporan", label: "Laporan", href: "/admin/laporan", ikon: FileText, badge: badge.laporan },
  ];
}

function Badge({ n }: { n?: number }) {
  if (!n) {
    return null;
  }
  return <span className="tnum ml-auto rounded-full border border-secondary px-2 text-label-sm text-secondary-text">{n}</span>;
}

type Props = {
  peran: Peran;
  aktif: string;
  pengguna: { nama: string; jabatan: string };
  /** Nama desa (admin) atau wilayah (pengawas) di top bar. */
  lingkup: string;
  judul: string;
  aksi?: ReactNode;
  badge?: { laporan?: number; alarm?: number };
  children: ReactNode;
};

/** Shell internal: Sidebar (1440 Expanded, 1024 Rail), Top bar, Bottom bar (360). */
export function ShellInternal({ peran, aktif, pengguna, lingkup, judul, aksi, badge, children }: Props) {
  const items = navInternal(peran, badge);
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-[72px] shrink-0 flex-col gap-6 bg-surface px-3 py-5 lg:flex xl:w-sidebar xl:px-4">
        <Link href={items[0].href} className="flex justify-center xl:justify-start xl:px-2" aria-label="Terang Desa, dasbor">
          <Logo size={36} />
          <span className="ml-2 hidden self-center text-h3 xl:inline">Terang Desa</span>
        </Link>
        <nav className="flex flex-col gap-1" aria-label="Menu internal">
          {items.map((i) => {
            const Ikon = i.ikon;
            const on = aktif === i.id;
            return (
              <Link
                key={i.id}
                href={i.href}
                aria-current={on ? "page" : undefined}
                title={i.label}
                className={cx(
                  "relative flex items-center justify-center gap-3 rounded-md px-3 py-2.5 text-body-md font-medium xl:justify-start",
                  on ? "bg-accent-strong font-semibold text-on-accent-strong" : "text-text-secondary hover:bg-accent-strong hover:text-on-accent-strong",
                )}
              >
                {on && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-secondary" aria-hidden />}
                <Ikon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden />
                <span className="sr-only xl:not-sr-only">{i.label}</span>
                <span className="hidden xl:contents">
                  <Badge n={i.badge} />
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex items-center justify-center gap-3 xl:justify-start xl:px-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-subtle text-label-sm">
            {pengguna.nama
              .split(" ")
              .map((k) => k[0])
              .slice(0, 2)
              .join("")}
          </span>
          <span className="hidden min-w-0 flex-col xl:flex">
            <span className="truncate text-body-md font-semibold">{pengguna.nama}</span>
            <span className="truncate text-label-sm text-text-secondary">{pengguna.jabatan}</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-surface px-4 py-3 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-label-sm text-text-secondary">{lingkup}</p>
            <h1 className="truncate text-h3">{judul}</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {aksi}
            <span className="hidden size-10 items-center justify-center rounded-md text-text-secondary md:flex" aria-hidden>
              <Bell className="size-5" strokeWidth={1.75} />
            </span>
            <form action="/api/v1/auth/logout" method="post">
              <button type="submit" className="flex size-10 items-center justify-center rounded-md text-text-secondary hover:bg-surface-muted" aria-label="Keluar">
                <LogOut className="size-5" strokeWidth={1.75} />
              </button>
            </form>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-6 p-4 lg:p-8">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-surface lg:hidden" aria-label="Menu internal">
        {items.slice(0, 4).map((i) => {
          const Ikon = i.ikon;
          const on = aktif === i.id;
          return (
            <Link
              key={i.id}
              href={i.href}
              aria-current={on ? "page" : undefined}
              className={cx("relative flex flex-1 flex-col items-center gap-1 py-2.5 text-label-sm", on ? "font-semibold text-text-primary" : "text-text-secondary")}
            >
              <span className={cx("flex h-7 w-12 items-center justify-center rounded-full", on && "bg-accent-strong")}>
                <Ikon className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              {i.label}
              {i.badge ? <span className="tnum absolute right-[calc(50%-22px)] top-1.5 rounded-full bg-secondary px-1.5 text-label-sm text-on-secondary">{i.badge}</span> : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
