"use client";

import { useEffect, useRef, useState } from "react";
import { persen, rupiahPendek } from "@/lib/format";

const FORMAT = { rupiah: rupiahPendek, persen, angka: String };
const DURASI = 1500;

/** Count-up angka 1500 ms saat terlihat (UI-UX §3 Motion); mati saat prefers-reduced-motion. Server merender nilai akhir. */
export function AngkaNaik({ nilai, format }: { nilai: number; format: keyof typeof FORMAT }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [tampil, setTampil] = useState(nilai);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let raf = 0;
    setTampil(0);
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        return;
      }
      obs.disconnect();
      const mulai = performance.now();
      const langkah = (t: number) => {
        const p = Math.min((t - mulai) / DURASI, 1);
        const n = nilai * (1 - (1 - p) ** 3);
        // rupiah dibiarkan pecahan supaya "Rp3,41 M" tidak melompat per miliar
        setTampil(format === "rupiah" ? n : Math.round(n));
        if (p < 1) {
          raf = requestAnimationFrame(langkah);
        }
      };
      raf = requestAnimationFrame(langkah);
    });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [nilai, format]);

  return <span ref={ref}>{FORMAT[format](tampil)}</span>;
}
