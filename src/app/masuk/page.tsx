import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { FormMasuk } from "@/components/masuk/FormMasuk";
import { penggunaSesi, tujuanPeran } from "@/server/services/auth";

export const metadata: Metadata = { title: "Masuk perangkat desa · Terang Desa", robots: { index: false } };

/** SCR-08 MASUK (S-08-masuk, gagal S-08a). */
export default function HalamanMasuk() {
  return (
    <main className="flex min-h-screen bg-background p-4 lg:p-8 xl:p-16">
      {/* 1024+: satu kartu putih berisi panel foto (kiri) dan form (kanan), sama lebar */}
      <div className="flex flex-1 gap-6 lg:grid lg:grid-cols-2 lg:rounded-xl lg:bg-surface lg:p-6">
        <section className="relative isolate hidden flex-col justify-end overflow-hidden rounded-lg p-12 lg:flex">
          <Image src="/foto/masuk.jpg" alt="" fill priority sizes="50vw" className="-z-20 object-cover" />
          {/* scrim foto: satu-satunya gradien yang boleh (DESIGN.md Elevation) */}
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary-hover/20 to-primary-hover/80" aria-hidden />
          <div className="flex max-w-130 flex-col gap-4 text-on-primary">
            <p className="text-display font-semibold">Satu kali isi, langsung terbuka untuk warga.</p>
            <p className="text-body-lg">Catat anggaran, realisasi, dan progres proyek. Setiap perubahan tercatat otomatis di Jejak perubahan yang bisa dilihat publik.</p>
          </div>
        </section>
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <div className="flex w-full max-w-110 flex-col gap-6 rounded-xl bg-surface p-6 md:p-10 lg:max-w-100 lg:p-0">
            <div className="flex items-center gap-3">
              <Logo size={36} />
              <div>
                <p className="text-body-md font-semibold">Terang Desa</p>
                <p className="text-label-sm font-normal text-text-secondary">Transparansi desa</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="text-h2">Masuk perangkat desa</h1>
              <p className="text-body-md text-text-secondary">Untuk admin desa dan pengawas kecamatan. Warga tidak perlu masuk untuk melihat data.</p>
            </div>
            <Suspense fallback={<FormMasuk />}>
              <SudahMasuk />
            </Suspense>
          </div>
          <Link href="/" className="flex items-center gap-1.5 pt-2 text-body-md font-semibold text-text-secondary hover:text-text-primary">
            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
            Kembali ke portal publik
          </Link>
        </div>
      </div>
    </main>
  );
}

/** Sudah punya sesi → langsung ke dasbor perannya. */
async function SudahMasuk() {
  const p = await penggunaSesi();
  if (p) {
    redirect(tujuanPeran(p));
  }
  return <FormMasuk />;
}
