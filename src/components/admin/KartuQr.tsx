import { Logo } from "@/components/ui/Logo";

/** Kartu QR (S-11c): wordmark, QR menuju detail proyek, nama + kode papan. Kelas `cetak-qr` dipakai CSS cetak. */
export function KartuQr({ id, nama, kode, url }: { id: string; nama: string; kode: string; url: string }) {
  return (
    <div className="cetak-qr flex h-fit w-full max-w-80 flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6 text-center">
      <Logo denganNama />
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG dari API-20, bukan gambar statis */}
      <img src={`/api/v1/admin/proyek/${id}/qr?format=svg`} alt={`QR menuju halaman proyek ${nama}`} width={200} height={200} className="size-50" />
      <p className="text-body-md font-semibold">{nama}</p>
      <p className="text-label-sm font-normal text-text-secondary">Pindai untuk melihat anggaran, progres, dan melapor.</p>
      <p className="tnum text-label-sm text-text-secondary">
        Kode papan {kode} · <span className="break-all">{url.replace(/^https?:\/\//, "")}</span>
      </p>
    </div>
  );
}
