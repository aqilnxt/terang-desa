import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { tanggal } from "@/lib/format";
import type { BarisLaporanPublik } from "@/server/repositories/publik";

const KATEGORI = { pekerjaan_mangkrak: "Pekerjaan mangkrak", barang_tidak_sesuai: "Barang tidak sesuai", lainnya: "Lainnya" };

/** Laporan proyek: laporan warga tanpa identitas pelapor (RULE-10) + ajakan lapor. */
export function LaporanProyek({ laporan, proyekId }: { laporan: BarisLaporanPublik[]; proyekId: string }) {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6" aria-labelledby="judul-laporan">
      <div className="flex items-center gap-2">
        <h2 id="judul-laporan" className="flex-1 text-h3">
          Laporan warga
        </h2>
        <span className="text-label-sm font-normal text-text-secondary">{laporan.length} laporan</span>
      </div>
      {laporan.length === 0 ? (
        <p className="text-body-md text-text-secondary">Belum ada laporan untuk proyek ini.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {laporan.map((l) => (
            <li key={l.tiket} className="flex flex-col gap-1.5 rounded-lg bg-surface-muted p-4">
              <div className="flex items-center gap-2">
                <span className="tnum flex-1 text-body-md font-semibold">{l.tiket}</span>
                <ChipStatus status={l.status} />
              </div>
              <p className="text-body-md text-text-secondary">
                {KATEGORI[l.kategori]} · {l.bernama ? "pelapor bernama" : "pelapor anonim"}
              </p>
              <p className="text-label-sm font-normal text-text-secondary">
                {l.dibalasPada ? `Dibalas perangkat desa ${tanggal(l.dibalasPada)}` : `Diterima ${tanggal(l.diterimaPada)}`}
              </p>
              <Link href={`/lacak?tiket=${l.tiket}`} className="group inline-flex items-center gap-1 self-start text-body-md font-semibold">
                Lacak tiket
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <hr className="border-border" />
      <p className="text-body-lg font-semibold">Lihat yang janggal di lokasi?</p>
      <p className="text-body-md text-text-secondary">Laporanmu langsung masuk ke perangkat desa dan bisa dilacak pakai nomor tiket. Tanpa perlu akun.</p>
      <ButtonLink href={`/lapor?proyek=${proyekId}`} varian="accent" penuh ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
        Lapor kejanggalan
      </ButtonLink>
    </section>
  );
}
