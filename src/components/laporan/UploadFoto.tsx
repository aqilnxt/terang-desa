"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { Camera, CircleAlert, X } from "lucide-react";
import { MAKS_FOTO } from "@/lib/laporan";
import { cx } from "@/lib/cx";

/** Upload foto (State Kosong/Terisi/Error): pilih dari kamera atau galeri, pratinjau, hapus per foto. */
export function UploadFoto({ foto, onUbah, error, maks = MAKS_FOTO, label = "Foto bukti" }: { foto: File[]; onUbah: (f: File[]) => void; error?: string; maks?: number; label?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const pratinjau = useMemo(() => foto.map((f) => URL.createObjectURL(f)), [foto]);
  useEffect(() => () => pratinjau.forEach((u) => URL.revokeObjectURL(u)), [pratinjau]);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="foto" className="text-body-md font-semibold">
        {label}
      </label>
      {foto.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {foto.map((f, i) => (
            <li key={pratinjau[i]} className="relative size-24 overflow-hidden rounded-md bg-surface-muted">
              <Image src={pratinjau[i]} alt={`Foto ${i + 1}: ${f.name}`} fill unoptimized className="object-cover" />
              <button
                type="button"
                onClick={() => onUbah(foto.filter((_, j) => j !== i))}
                className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-full bg-surface shadow-sm"
                aria-label={`Hapus foto ${i + 1}`}
              >
                <X className="size-4" strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {foto.length < maks && (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className={cx(
            "flex flex-col items-center gap-1 rounded-lg border-2 border-dashed px-6 py-8 text-center",
            error ? "border-error bg-error-subtle" : "border-border-strong hover:bg-surface-muted",
          )}
          aria-describedby="foto-pesan"
        >
          <Camera className="mb-2 size-5" strokeWidth={1.75} aria-hidden />
          <span className="text-body-md font-semibold">Ambil foto atau pilih dari galeri</span>
          <span className="text-label-sm font-normal text-text-secondary">JPG/PNG, maks 5 MB per foto, paling banyak {maks} foto</span>
        </button>
      )}
      <input
        ref={input}
        id="foto"
        type="file"
        accept="image/jpeg,image/png"
        multiple
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          onUbah([...foto, ...Array.from(e.target.files ?? [])]);
          e.target.value = "";
        }}
      />
      <p id="foto-pesan" className={cx("flex items-center gap-1.5 text-label-sm text-error-text", !error && "sr-only")}>
        {error && <CircleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />}
        {error}
      </p>
    </div>
  );
}
