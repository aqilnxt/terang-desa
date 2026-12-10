import { ShieldCheck } from "lucide-react";
import { LangkahAlur } from "@/components/beranda/CaraKerja";

/** Setelah kirim: alur tiket + catatan privasi (RULE-10). Sticky di 1024+. */
export function SetelahKirim() {
  return (
    <aside className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 lg:sticky lg:top-22 lg:w-90 lg:shrink-0">
      <h2 className="text-h3">Setelah kamu kirim</h2>
      <ol>
        <LangkahAlur nomor={1} judul="Dapat nomor tiket" isi="Simpan nomornya, misalnya TD-2612-0417, untuk melacak laporanmu." />
        <LangkahAlur nomor={2} judul="Ditinjau perangkat desa" isi="Perangkat desa memeriksa keterangan, foto, dan lokasi yang kamu kirim." />
        <LangkahAlur nomor={3} judul="Dibalas" isi="Status dan balasan perangkat desa muncul di halaman Lacak tiket." />
        <LangkahAlur nomor={4} judul="Lacak kapan saja" isi="Buka Lacak tiket lalu masukkan nomornya. Tanpa perlu akun." terakhir />
      </ol>
      <p className="flex gap-3 rounded-lg bg-surface-muted p-4 text-body-md text-text-secondary">
        <ShieldCheck className="size-5 shrink-0 text-text-primary" strokeWidth={1.75} aria-hidden />
        Nama dan nomor WhatsApp tidak pernah ditampilkan ke publik. Hanya perangkat desa yang bisa melihatnya, dan nomor tidak dipakai untuk mengirim pesan otomatis.
      </p>
    </aside>
  );
}
