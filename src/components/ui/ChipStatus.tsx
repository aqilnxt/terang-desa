import type { LucideIcon } from "lucide-react";
import { CircleCheck, Clock3, Inbox, LoaderCircle, MessageCircle, Search, TriangleAlert } from "lucide-react";
import { cx } from "@/lib/cx";

export type Status = "diterima" | "ditinjau" | "ditanggapi" | "selesai" | "berjalan" | "terlambat" | "alarm";

const GAYA: Record<Status, { label: string; ikon: LucideIcon; kelas: string; ikonKelas: string }> = {
  diterima: { label: "Diterima", ikon: Inbox, kelas: "bg-primary-subtle", ikonKelas: "text-text-primary" },
  ditinjau: { label: "Ditinjau", ikon: Search, kelas: "bg-info-subtle text-info", ikonKelas: "text-info" },
  ditanggapi: { label: "Ditanggapi", ikon: MessageCircle, kelas: "bg-secondary-subtle", ikonKelas: "text-text-primary" },
  selesai: { label: "Selesai", ikon: CircleCheck, kelas: "bg-success-subtle", ikonKelas: "text-success" },
  berjalan: { label: "Berjalan", ikon: LoaderCircle, kelas: "bg-primary-subtle", ikonKelas: "text-text-primary" },
  terlambat: { label: "Terlambat", ikon: Clock3, kelas: "bg-warning-subtle text-warning", ikonKelas: "text-warning" },
  alarm: { label: "Alarm", ikon: TriangleAlert, kelas: "bg-error-subtle", ikonKelas: "text-error" },
};

/** Chip status (DESIGN.md Chip status): selalu label + ikon, warna bukan satu-satunya penanda. */
export function ChipStatus({ status, className }: { status: Status; className?: string }) {
  const g = GAYA[status];
  const Ikon = g.ikon;
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full py-1 pl-2.5 pr-3 text-label-sm text-text-primary", g.kelas, className)}>
      <Ikon className={cx("size-3.5", g.ikonKelas)} strokeWidth={1.75} aria-hidden />
      {g.label}
    </span>
  );
}
