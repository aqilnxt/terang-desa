import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CircleAlert, CircleArrowRight, ImageOff, Inbox, MapPin, Megaphone, Tag, UserRound } from "lucide-react";
import { HeaderPublik } from "@/components/publik/HeaderPublik";
import { FooterPublik } from "@/components/publik/FooterPublik";
import { StepperTiket } from "@/components/laporan/StepperTiket";
import { Avatar } from "@/components/ui/Avatar";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { KosongState } from "@/components/ui/Feedback";
import { kelasIsian } from "@/components/ui/Field";
import { KATEGORI } from "@/lib/laporan";
import { kelompok } from "@/lib/proyek";
import { tanggal } from "@/lib/format";
import { cx } from "@/lib/cx";
import { lacakTiket, type HasilLacak } from "@/server/services/laporan";

export const metadata: Metadata = { title: "Lacak tiket laporan · Terang Desa" };

/** Langkah berikutnya per status (RULE-04). */
const BERIKUTNYA = {
  diterima: "Berikutnya: perangkat desa meninjau keterangan, foto, dan lokasi laporanmu.",
  ditinjau: "Berikutnya: perangkat desa membalas laporanmu. Balasannya muncul di halaman ini.",
  ditanggapi: "Berikutnya: perangkat desa menandai Selesai setelah tindak lanjutnya beres.",
  selesai: null,
};

/** SCR-06 LACAK_TIKET (S-06-lacak, tidak ditemukan S-06a). */
export default function HalamanLacak({ searchParams }: PageProps<"/lacak">) {
  return (
    <Suspense fallback={<Kerangka />}>
      <Isi searchParams={searchParams} />
    </Suspense>
  );
}

async function Isi({ searchParams }: Pick<PageProps<"/lacak">, "searchParams">) {
  const q = (await searchParams).tiket;
  const masukan = typeof q === "string" ? q : "";
  const h = masukan ? await lacakTiket(masukan) : null;
  const desa = h?.ok && h.proyek ? { nama: h.proyek.desaNama, slug: h.proyek.desaSlug } : undefined;
  return <Kerangka masukan={masukan} hasil={h} desa={desa} />;
}

function Kerangka({ masukan = "", hasil, desa }: { masukan?: string; hasil?: HasilLacak | null; desa?: { nama: string; slug: string } }) {
  const salah = hasil && !hasil.ok ? (hasil.code === "VALIDATION_ERROR" ? "Nomor tiket belum lengkap. Contoh: TD-2612-0417" : "Tiket tidak ditemukan") : null;
  return (
    <>
      <HeaderPublik desa={desa} aktif="lacak" />
      <main className="mx-auto flex min-h-dvh w-full max-w-200 flex-col gap-6 px-4 pb-10 pt-6 md:px-6 lg:pb-16 lg:pt-12 xl:px-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-h1 font-bold">Lacak tiket laporan</h1>
          <p className="text-body-lg text-text-secondary">Masukkan nomor tiket yang kamu terima setelah mengirim laporan.</p>
        </div>
        <form action="/lacak" className="flex flex-col gap-1.5">
          <label htmlFor="tiket" className="text-body-md font-semibold">
            Nomor tiket
          </label>
          <div className="flex gap-3">
            <input
              id="tiket"
              name="tiket"
              defaultValue={masukan}
              required
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="TD-2612-0417"
              className={cx(kelasIsian(salah ?? undefined), "tnum flex-1")}
              aria-invalid={salah ? true : undefined}
              aria-describedby="tiket-pesan"
            />
            <Button type="submit">Lacak</Button>
          </div>
          {salah ? (
            <p id="tiket-pesan" className="flex items-center gap-1.5 text-label-sm text-error-text">
              <CircleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
              {salah}
            </p>
          ) : (
            <p id="tiket-pesan" className="text-label-sm font-normal text-text-secondary">
              Contoh: TD-2612-0417
              {!hasil && (
                <>
                  {" · "}
                  <Link href="/lacak?tiket=TD-2611-0389" className="font-semibold text-text-primary underline underline-offset-2">
                    Coba tiket contoh
                  </Link>
                </>
              )}
            </p>
          )}
        </form>
        {hasil && <Hasil h={hasil} />}
      </main>
      <FooterPublik ajakan={false} desaSlug={desa?.slug} />
    </>
  );
}

function Hasil({ h }: { h: HasilLacak }) {
  if (!h.ok) {
    return h.code === "NOT_FOUND" ? (
      <KosongState
        ikon={<Inbox className="size-6 text-text-primary" strokeWidth={1.75} aria-hidden />}
        judul={`Tiket ${h.tiket} tidak ditemukan`}
        keterangan="Nomor tiket ada di pesan konfirmasi setelah kamu mengirim laporan. Bentuknya TD, tahun-bulan, lalu 4 angka, misalnya TD-2612-0417."
        aksi={
          <ButtonLink href="/lapor" varian="outline" ukuran="sm" ikon={<Megaphone className="size-4" strokeWidth={1.75} aria-hidden />}>
            Lapor kejanggalan baru
          </ButtonLink>
        }
      />
    ) : null;
  }
  const { laporan: l, proyek: p } = h;
  const berikutnya = BERIKUTNYA[l.status];
  return (
    <section className="flex flex-col gap-6 rounded-xl bg-surface p-4 md:p-8" aria-labelledby="judul-tiket">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h2 id="judul-tiket" className="tnum text-h2">
            {l.tiket}
          </h2>
          <p className="text-body-md text-text-secondary">
            {KATEGORI[l.kategori]} · dikirim {tanggal(l.langkah.diterima)}
          </p>
        </div>
        <ChipStatus status={l.status} />
      </div>

      {p && (
        <div className="flex flex-col gap-1.5">
          <p className="text-body-md font-semibold">Proyek yang dilaporkan</p>
          <div className="flex items-center gap-3 rounded-lg bg-surface-muted p-3">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-surface">
              {p.foto ? <Image src={p.foto} alt="" fill sizes="56px" className="object-cover" /> : <ImageOff className="m-auto mt-4 size-5 text-text-disabled" strokeWidth={1.75} aria-hidden />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
              <ChipStatus status={kelompok(p)} />
              <p className="text-body-md font-semibold">{p.nama}</p>
              <p className="text-label-sm font-normal text-text-secondary">{p.lokasi}</p>
            </div>
            <Link href={`/proyek/${p.id}`} className="shrink-0 text-body-md font-semibold">
              Lihat proyek
            </Link>
          </div>
        </div>
      )}

      <StepperTiket langkah={l.langkah} />
      {berikutnya && (
        <p className="flex gap-2.5 rounded-lg bg-surface-muted p-4 text-body-md text-text-secondary">
          <CircleArrowRight className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden />
          {berikutnya}
        </p>
      )}

      <hr className="border-border" />
      <div className="flex flex-col gap-4">
        <h3 className="text-h2">Balasan perangkat desa</h3>
        {l.balasan ? (
          <div className="flex gap-3 rounded-lg bg-surface-muted p-4">
            <Avatar nama={l.balasan.oleh} />
            <div className="flex flex-col gap-1">
              <p className="text-label-sm font-normal text-text-secondary">
                {[l.balasan.oleh, l.balasan.pada && tanggal(l.balasan.pada)].filter(Boolean).join(" · ")}
              </p>
              <p className="text-body-md">{l.balasan.isi}</p>
            </div>
          </div>
        ) : (
          <p className="text-body-md text-text-secondary">Belum ada balasan dari perangkat desa.</p>
        )}
      </div>

      <hr className="border-border" />
      <div className="flex flex-col gap-4">
        <h3 className="text-body-md font-semibold">Laporanmu</h3>
        <blockquote className="border-l-2 border-secondary pl-4 text-body-md">{l.keterangan}</blockquote>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-body-md text-text-secondary">
          <li className="flex items-center gap-1.5">
            <Tag className="size-4" strokeWidth={1.75} aria-hidden />
            {KATEGORI[l.kategori]}
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4" strokeWidth={1.75} aria-hidden />
            {l.lokasi.label ?? `${l.lokasi.lat.toFixed(4)}, ${l.lokasi.lng.toFixed(4)}`}
          </li>
          <li className="flex items-center gap-1.5">
            <UserRound className="size-4" strokeWidth={1.75} aria-hidden />
            {l.bernama ? "Pelapor bernama" : "Pelapor anonim"}
          </li>
        </ul>
        {l.foto.length > 0 && (
          <ul className="flex flex-wrap gap-2.5">
            {l.foto.map((src, i) => (
              <li key={src} className="relative h-20 w-28 overflow-hidden rounded-md bg-surface-muted">
                {/* foto laporan privat: signed URL 60 menit, tidak lewat cache optimasi gambar (ADR-09) */}
                <Image src={src} alt={`Foto laporan ${i + 1}`} fill unoptimized className="object-cover" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
