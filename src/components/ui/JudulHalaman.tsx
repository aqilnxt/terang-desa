import type { ReactNode } from "react";

/** Judul halaman (Size Desktop/Mobile): judul h1, deskripsi, baris sumber data opsional. */
export function JudulHalaman({ judul, deskripsi, sumber }: { judul: string; deskripsi?: string; sumber?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-h1 font-bold">{judul}</h1>
      {deskripsi && <p className="text-body-md text-text-secondary">{deskripsi}</p>}
      {sumber}
    </div>
  );
}
