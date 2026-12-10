"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { tanggal } from "@/lib/format";

type Foto = { url: string; tanggal: string };

/** Slider sebelum-sesudah: foto progres pertama vs terakhir, digeser lewat input range (mouse, sentuh, keyboard). */
export function SliderSebelumSesudah({ sebelum, sesudah, nama }: { sebelum: Foto; sesudah: Foto; nama: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative isolate aspect-video overflow-hidden rounded-lg bg-surface-muted">
      <Image src={sesudah.url} alt={`${nama} sesudah, ${tanggal(sesudah.tanggal)}`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={sebelum.url} alt={`${nama} sebelum, ${tanggal(sebelum.tanggal)}`} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
      </div>
      <span className="absolute inset-y-0 w-0.75 -translate-x-1/2 bg-surface" style={{ left: `${pos}%` }} aria-hidden />
      <span
        className="absolute top-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-surface shadow-sm"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <ChevronsLeftRight className="size-5" strokeWidth={1.75} />
      </span>
      <span className="absolute left-3 top-3 rounded-full bg-surface px-2.5 py-1 text-label-sm">
        Sebelum<span className="hidden md:inline"> · {tanggal(sebelum.tanggal)}</span>
      </span>
      <span className="absolute right-4 top-3 rounded-full bg-surface px-2.5 py-1 text-label-sm">
        Sesudah<span className="hidden md:inline"> · {tanggal(sesudah.tanggal)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Geser untuk membandingkan foto sebelum dan sesudah"
        className="absolute inset-0 size-full cursor-ew-resize opacity-0 focus-visible:opacity-0 peer"
      />
      <span className="pointer-events-none absolute inset-0 hidden rounded-lg ring-2 ring-inset ring-focus-ring peer-focus-visible:block" aria-hidden />
    </div>
  );
}
