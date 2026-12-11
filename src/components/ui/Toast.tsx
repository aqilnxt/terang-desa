"use client";

import { useEffect } from "react";
import { CircleCheck } from "lucide-react";

/** Toast (Type Sukses): muncul di pojok, hilang sendiri setelah 4 detik, diumumkan pembaca layar. */
export function Toast({ pesan, isi, onHilang }: { pesan: string | null; isi?: string; onHilang: () => void }) {
  useEffect(() => {
    if (!pesan) {
      return;
    }
    const t = setTimeout(onHilang, 4000);
    return () => clearTimeout(t);
  }, [pesan, onHilang]);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center lg:inset-x-auto lg:bottom-6 lg:right-6">
      {pesan && (
        <p className="flex max-w-95 items-start gap-2 rounded-lg bg-primary px-4 py-3 text-body-md text-on-primary shadow-lg">
          <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" strokeWidth={1.75} aria-hidden />
          <span>
            {isi ? <span className="block font-semibold">{pesan}</span> : pesan}
            {isi && <span className="block">{isi}</span>}
          </span>
        </p>
      )}
    </div>
  );
}
