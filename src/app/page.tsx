// shortcut: pratinjau komponen dasar sampai SCR-01 BERANDA dibangun (langkah 6).
import { Megaphone } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { Button } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SkorRing } from "@/components/ui/SkorRing";
import { ProgressGanda } from "@/components/ui/ProgressGanda";
import { KosongState, SkeletonKartu } from "@/components/ui/Feedback";
import { rupiahPendek, rupiahPenuh } from "@/lib/format";

export default function Home() {
  return (
    <>
      <HeaderPublik desa={{ nama: "Sukamaju", slug: "sukamaju" }} aktif="beranda" />
      <main className="mx-auto flex w-full max-w-content flex-col gap-6 px-4 py-10 md:px-6 lg:px-8">
        <h1 className="text-page-title">Terang Desa</h1>
        <div className="flex flex-wrap gap-3">
          <Button>Kirim laporan</Button>
          <Button varian="accent" ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>Lapor kejanggalan</Button>
          <Button varian="outline">Lacak tiket</Button>
          <Button varian="ghost">Lihat semua</Button>
          <Button memuat>Menyimpan</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["diterima", "ditinjau", "ditanggapi", "selesai", "berjalan", "terlambat", "alarm"] as const).map((s) => (
            <ChipStatus key={s} status={s} />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-xl bg-surface p-6">
            <Input id="email" label="Email" placeholder="nama@desa.id" />
            <Input id="sandi" label="Kata sandi" type="password" error="Email atau kata sandi salah" />
            <Select id="kat" label="Kategori laporan" placeholder="Pilih kategori" opsi={[{ value: "a", label: "Pekerjaan mangkrak" }]} hint="Pilih yang paling dekat" />
          </div>
          <div className="flex flex-col gap-4 rounded-xl bg-surface p-6">
            <div className="flex items-center gap-4">
              <SkorRing skor={72} tingkat="sedang" />
              <p className="tnum text-kpi">{rupiahPendek(843600000)} · {rupiahPenuh(185000000)}</p>
            </div>
            <ProgressGanda danaTerpakai={85} progresFisik={25} alarm />
          </div>
          <SkeletonKartu />
          <KosongState judul="Belum ada laporan di tab ini." keterangan="Laporan warga akan muncul di sini." />
        </div>
      </main>
      <FooterPublik desaSlug="sukamaju" />
    </>
  );
}
