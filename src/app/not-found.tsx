import { SearchX } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { ButtonLink } from "@/components/ui/Button";
import { KosongState } from "@/components/ui/Feedback";

/** NOT_FOUND desa/proyek (UI-UX §5.1): halaman tidak ditemukan + tautan ke beranda. */
export default function TidakDitemukan() {
  return (
    <>
      <HeaderPublik />
      <main className="mx-auto min-h-dvh w-full max-w-content px-4 py-section-lg md:px-6 lg:px-8">
        <KosongState
          ikon={<SearchX className="size-6 text-text-primary" strokeWidth={1.75} aria-hidden />}
          judul="Halaman tidak ditemukan"
          keterangan="Desa atau proyek ini tidak ada atau sudah dipindah."
          aksi={<ButtonLink href="/">Kembali ke beranda</ButtonLink>}
        />
      </main>
      <FooterPublik />
    </>
  );
}
