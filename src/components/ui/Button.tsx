import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cx } from "@/lib/cx";

export type Varian = "primary" | "accent" | "outline" | "ghost" | "danger" | "kaca";
export type Ukuran = "md" | "sm";

const VARIAN: Record<Varian, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-primary-disabled disabled:text-text-disabled",
  accent: "bg-secondary text-on-secondary hover:bg-secondary-hover disabled:bg-primary-disabled disabled:text-text-disabled",
  outline: "bg-surface text-text-primary border border-border hover:bg-surface-muted disabled:text-text-disabled",
  ghost: "bg-transparent text-text-primary hover:bg-surface-muted disabled:text-text-disabled",
  danger: "bg-error text-on-error hover:bg-error-hover active:bg-error-active disabled:bg-primary-disabled disabled:text-text-disabled",
  // tombol kaca di atas foto (Hero beranda): putih 12%, garis putih 50%
  kaca: "border border-on-primary/50 bg-on-primary/12 text-on-primary backdrop-blur hover:bg-on-primary/20",
};

const UKURAN: Record<Ukuran, string> = {
  md: "min-h-11 px-5 py-3 gap-3 text-body-md",
  sm: "min-h-11 px-3.5 py-2 gap-2 text-body-md md:min-h-9",
};

type Dasar = {
  varian?: Varian;
  ukuran?: Ukuran;
  ikon?: ReactNode;
  memuat?: boolean;
  penuh?: boolean;
  children: ReactNode;
  className?: string;
};

function kelas({ varian = "primary", ukuran = "md", penuh, className }: Dasar) {
  return cx(
    "inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:cursor-not-allowed",
    VARIAN[varian],
    UKURAN[ukuran],
    penuh && "w-full",
    className,
  );
}

function Isi({ ikon, memuat, children }: Pick<Dasar, "ikon" | "memuat" | "children">) {
  return (
    <>
      {memuat ? <LoaderCircle className="size-5 animate-spin" strokeWidth={1.75} aria-hidden /> : ikon}
      <span>{children}</span>
    </>
  );
}

type TombolProps = Dasar & Omit<ComponentProps<"button">, "children" | "className">;

/** Tombol (DESIGN.md Components > Button). Satu `primary` per layar. */
export function Button({ varian, ukuran, ikon, memuat, penuh, children, className, disabled, ...rest }: TombolProps) {
  return (
    <button className={kelas({ varian, ukuran, penuh, className, children })} disabled={disabled || memuat} aria-busy={memuat || undefined} {...rest}>
      <Isi ikon={ikon} memuat={memuat}>
        {children}
      </Isi>
    </button>
  );
}

type TautanProps = Dasar & { href: string } & Omit<ComponentProps<typeof Link>, "children" | "className" | "href">;

/** Tautan bergaya tombol. */
export function ButtonLink({ varian, ukuran, ikon, penuh, children, className, href, ...rest }: TautanProps) {
  return (
    <Link href={href} className={kelas({ varian, ukuran, penuh, className, children })} {...rest}>
      <Isi ikon={ikon}>{children}</Isi>
    </Link>
  );
}
