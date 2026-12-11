"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cx } from "@/lib/cx";

/** Overlay (Type Modal / Konfirmasi) di atas <dialog> bawaan: Esc, penahan fokus, dan latar sudah dari browser. */
export function Overlay({ buka, onTutup, judul, children, konfirmasi }: { buka: boolean; onTutup: () => void; judul: string; children: ReactNode; konfirmasi?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (buka && d && !d.open) {
      d.showModal();
    } else if (!buka && d?.open) {
      d.close();
    }
  }, [buka]);
  return (
    <dialog
      ref={ref}
      onClose={onTutup}
      aria-labelledby="judul-overlay"
      className={cx(
        "m-auto w-[calc(100%-2rem)] rounded-xl bg-surface p-6 text-text-primary shadow-lg backdrop:bg-primary-hover/40",
        konfirmasi ? "max-w-sm" : "max-w-lg",
      )}
    >
      {!konfirmasi && (
        <div className="mb-4 flex items-center gap-3">
          <h2 id="judul-overlay" className="flex-1 text-h3">
            {judul}
          </h2>
          <button type="button" onClick={onTutup} className="flex size-9 items-center justify-center rounded-md hover:bg-surface-muted" aria-label="Tutup">
            <X className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      )}
      {konfirmasi && (
        <h2 id="judul-overlay" className="sr-only">
          {judul}
        </h2>
      )}
      {children}
    </dialog>
  );
}
