"use client";

import { useEffect } from "react";
import { CircleCheck } from "lucide-react";

/** Toast (Type Sukses): muncul di pojok, hilang sendiri setelah 4 detik, diumumkan pembaca layar. */
export function Toast({ pesan, onHilang }: { pesan: string | null; onHilang: () => void }) {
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
        <p className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-body-md text-on-primary shadow-lg">
          <CircleCheck className="size-5 text-success" strokeWidth={1.75} aria-hidden />
          {pesan}
        </p>
      )}
    </div>
  );
}
