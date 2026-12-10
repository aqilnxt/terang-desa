import { UserRound } from "lucide-react";

/** Inisial: dua kata pertama, atau huruf awal + konsonan berikutnya untuk satu kata (Sudarto → SD). */
export function inisial(nama: string): string {
  const kata = nama.split(",")[0].trim().split(/\s+/).filter(Boolean);
  if (kata.length >= 2) {
    return (kata[0][0] + kata[1][0]).toUpperCase();
  }
  const k = kata[0] ?? "";
  return (k[0] + (k.slice(1).match(/[^aeiou\W\d]/i)?.[0] ?? k[1] ?? "")).toUpperCase();
}

/** Avatar (Size MD; Isi Inisial/Anonim). */
export function Avatar({ nama }: { nama: string | null }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-label-sm font-semibold" aria-hidden>
      {nama ? inisial(nama) : <UserRound className="size-4 text-text-secondary" strokeWidth={1.75} />}
    </span>
  );
}
