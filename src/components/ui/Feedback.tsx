import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

/** State kosong (UI-UX §3 Empty state): kalimat pendek + satu aksi. */
export function KosongState({ judul, keterangan, aksi, ikon }: { judul: string; keterangan?: string; aksi?: ReactNode; ikon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl bg-surface px-6 py-10 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-secondary-subtle">
        {ikon ?? <Inbox className="size-6 text-text-primary" strokeWidth={1.75} aria-hidden />}
      </span>
      <p className="text-h3">{judul}</p>
      {keterangan && <p className="max-w-md text-body-md text-text-secondary">{keterangan}</p>}
      {aksi}
    </div>
  );
}

/** Skeleton kartu (Feedback Type=Skeleton kartu). */
export function SkeletonKartu() {
  return (
    <div className="flex animate-pulse flex-col gap-3 rounded-xl bg-surface p-6" aria-hidden>
      <div className="h-32 rounded-lg bg-surface-muted" />
      <div className="h-4 w-2/3 rounded-full bg-surface-muted" />
      <div className="h-3 w-1/2 rounded-full bg-surface-muted" />
    </div>
  );
}

/** Skeleton baris tabel/daftar (Feedback Type=Skeleton baris). */
export function SkeletonBaris() {
  return (
    <div className="flex animate-pulse items-center gap-4 py-4" aria-hidden>
      <div className="size-9 rounded-full bg-surface-muted" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-3.5 w-2/3 rounded-full bg-surface-muted" />
        <div className="h-3 w-1/3 rounded-full bg-surface-muted" />
      </div>
    </div>
  );
}
