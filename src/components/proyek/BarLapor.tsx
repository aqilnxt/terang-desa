"use client";

import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/** Bar lapor 360: muncul saat tombol Lapor di kartu angka keluar layar (S-04/360). */
export function BarLapor({ href, targetId }: { href: string; targetId: string }) {
  const [tampil, setTampil] = useState(false);
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) {
      return;
    }
    const amati = new IntersectionObserver(([e]) => setTampil(!e.isIntersecting && e.boundingClientRect.top < 0));
    amati.observe(el);
    return () => amati.disconnect();
  }, [targetId]);

  if (!tampil) {
    return null;
  }
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-4 py-3 md:hidden">
      <ButtonLink href={href} varian="accent" penuh ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
        Lapor kejanggalan
      </ButtonLink>
    </div>
  );
}
