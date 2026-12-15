import type { Metadata } from "next";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { JudulHalaman } from "@/components/ui/JudulHalaman";
import { MAKS_FOTO, MAKS_KETERANGAN, MIN_KETERANGAN } from "@/lib/laporan";

export const metadata: Metadata = { title: "Tentang Terang Desa · Terang Desa" };

const PERBARUI = "15 Des 2026";
const TIM = [
  { nama: "Laode Aqila Rafif Alkhumaini", peran: "Team Leader", email: "aqilnxt@gmail.com" },
  { nama: "Alan Mifza Ibrahim", peran: "Frontend Developer", email: "mfzaalan@gmail.com" },
  { nama: "Arfa Ghazi Amr Arumi", peran: "UI/UX Designer", email: "arfaghazi13@gmail.com" },
];

const DAFTAR_ISI = [
  { id: "apa-itu", label: "Apa itu Terang Desa" },
  { id: "cara-melapor", label: "Cara melapor" },
  { id: "panduan", label: "Panduan pakai" },
  { id: "pengelola", label: "Pengelola dan kontak" },
  { id: "privasi", label: "Kebijakan privasi" },
  { id: "kredit", label: "Kredit dan sumber data" },
];

const PRIVASI = [
  "Laporan menyimpan kategori, keterangan, titik lokasi, dan foto yang kamu kirim. Nama dan nomor WhatsApp hanya disimpan bila kamu mengisinya; keduanya boleh dikosongkan.",
  "Nama dan nomor WhatsApp hanya terlihat oleh admin desa yang menerima laporan. Pengawas kecamatan melihat nama tanpa nomor. Halaman publik dan jejak perubahan hanya menampilkan “Pelapor anonim” atau “Pelapor bernama”.",
  "Nomor WhatsApp hanya disimpan; Terang Desa tidak mengirim pesan ke nomor itu.",
  "Foto laporan disimpan privat dan hanya dibuka lewat tautan sementara untuk kamu (lewat nomor tiket) dan admin desa terkait. Foto progres proyek dari perangkat desa bersifat publik.",
  "Untuk membatasi laporan berulang, kami menyimpan hash dari alamat IP (bukan alamat aslinya) selama 24 jam.",
];

const KARTU = "flex scroll-mt-24 flex-col gap-4 rounded-xl border border-border bg-surface p-4 md:p-8";

/** SCR-14 TENTANG (S-14-tentang): halaman statis, tanpa menu aktif. */
export default function HalamanTentang() {
  return (
    <>
      <HeaderPublik aktif={null} />
      <main className="mx-auto flex min-h-dvh w-full max-w-content flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:px-8 lg:pb-16 lg:pt-8">
        <JudulHalaman judul="Tentang Terang Desa" deskripsi="Siapa yang mengelola, cara menghubungi, dan bagaimana data laporanmu dijaga." />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <nav aria-label="Daftar isi" className="lg:sticky lg:top-24 lg:w-60 lg:shrink-0">
            <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
              {DAFTAR_ISI.map((d) => (
                <li key={d.id} className="shrink-0">
                  <a href={`#${d.id}`} className="block rounded-md px-3 py-3 text-body-md hover:bg-secondary-subtle">
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <section id="apa-itu" className={KARTU} aria-labelledby="h-apa-itu">
              <h2 id="h-apa-itu" className="text-h2">
                Apa itu Terang Desa
              </h2>
              <p className="text-body-lg">
                Terang Desa membuat anggaran dan proyek desa bisa dilihat siapa saja: berapa dana yang sudah terpakai, sejauh apa pekerjaan di lapangan, dan apa saja yang berubah. Proyek yang dananya jauh di atas progres fisik, melewati target, atau lama tanpa update ditandai alarm.
              </p>
              <p className="text-body-md text-text-secondary">Semua data desa di versi ini adalah data fiktif untuk peragaan.</p>
            </section>

            <section id="cara-melapor" className={KARTU} aria-labelledby="h-cara-melapor">
              <h2 id="h-cara-melapor" className="text-h2">
                Cara melapor
              </h2>
              <ol className="flex list-decimal flex-col gap-2 pl-5 text-body-md marker:font-semibold">
                <li>Buka “Lapor”, pilih desa atau proyek yang ingin dilaporkan.</li>
                <li>
                  Pilih kategori, tulis keterangan ({MIN_KETERANGAN}–{MAKS_KETERANGAN} karakter), tandai titik lokasi di peta, dan tambahkan foto bila ada (maksimal {MAKS_FOTO}).
                </li>
                <li>Nama dan nomor WhatsApp boleh dikosongkan.</li>
                <li>Simpan nomor tiket yang muncul, lalu pantau statusnya di “Lacak tiket”.</li>
              </ol>
            </section>

            <section id="panduan" className={KARTU} aria-labelledby="h-panduan">
              <h2 id="h-panduan" className="text-h2">
                Panduan pakai
              </h2>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-body-md marker:text-secondary">
                <li>Beranda menunjukkan proyek yang perlu diperhatikan dan peringkat skor transparansi desa.</li>
                <li>Halaman desa merangkum APBDes per bidang; halaman proyek menampilkan daftar dan peta.</li>
                <li>Detail proyek memuat dana terpakai, progres fisik, riwayat foto, dan alasan bila ada alarm.</li>
                <li>Jejak perubahan mencatat setiap perubahan angka, progres, dan status laporan; catatannya tidak bisa diubah.</li>
                <li>Perangkat desa dan pengawas masuk lewat “Masuk perangkat desa”.</li>
              </ul>
            </section>

            <section id="pengelola" className={KARTU} aria-labelledby="h-pengelola">
              <h2 id="h-pengelola" className="text-h2">
                Pengelola dan kontak
              </h2>
              <dl className="flex flex-col gap-3 text-body-md md:grid md:grid-cols-[10rem_1fr] md:gap-x-6">
                <dt className="text-text-secondary">Pengelola</dt>
                <dd className="font-semibold">Tim freelabs.id</dd>
                <dt className="text-text-secondary">Anggota</dt>
                <dd>
                  <ul className="flex flex-col gap-2">
                    {TIM.map((t) => (
                      <li key={t.email} className="flex flex-col">
                        <span className="font-semibold">{t.nama}</span>
                        <span className="text-text-secondary">{t.peran}</span>
                        <a href={`mailto:${t.email}`} className="inline-flex min-h-11 w-fit items-center font-semibold underline underline-offset-2">
                          {t.email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
                <dt className="text-text-secondary">Dibuat untuk</dt>
                <dd className="font-semibold">Techcomfest 2027, Web Application, Sub-tema Smart Governance &amp; Public Service</dd>
              </dl>
            </section>

            <section id="privasi" className={KARTU} aria-labelledby="h-privasi">
              <h2 id="h-privasi" className="text-h2">
                Kebijakan privasi
              </h2>
              <ul className="flex flex-col gap-3 text-body-md">
                {PRIVASI.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="text-label-sm font-normal text-text-secondary">Diperbarui {PERBARUI}</p>
            </section>

            <section id="kredit" className={KARTU} aria-labelledby="h-kredit">
              <h2 id="h-kredit" className="text-h2">
                Kredit dan sumber data
              </h2>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-body-md marker:text-secondary">
                <li>Data desa, anggaran, proyek, dan laporan adalah data fiktif untuk peragaan; angka dan nama bukan data resmi.</li>
                <li>
                  Foto contoh dari{" "}
                  <a href="https://unsplash.com" className="font-semibold underline underline-offset-2" rel="noreferrer">
                    Unsplash
                  </a>
                  .
                </li>
                <li>
                  Peta © kontributor{" "}
                  <a href="https://www.openstreetmap.org/copyright" className="font-semibold underline underline-offset-2" rel="noreferrer">
                    OpenStreetMap
                  </a>
                  , ditampilkan dengan Leaflet.
                </li>
                <li>Ikon Lucide (lisensi ISC), font Inter (lisensi OFL).</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <FooterPublik />
    </>
  );
}
