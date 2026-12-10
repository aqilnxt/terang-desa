import { cx } from "@/lib/cx";

/** Sumber data (DESIGN.md): baris asal data + waktu diperbarui di bawah angka publik. */
export function SumberData({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cx("text-label-sm font-normal text-text-secondary", className)}>Sumber: {children}</p>;
}
