"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { CircleAlert, CircleCheck, ImageOff, Megaphone, Pencil } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { UploadFoto } from "@/components/laporan/UploadFoto";
import { StepperTiket } from "@/components/laporan/StepperTiket";
import { KATEGORI, MAKS_KETERANGAN, MAKS_UKURAN_FOTO, TIPE_FOTO, validasiLaporan } from "@/lib/laporan";
import { kelompok } from "@/lib/proyek";

// Leaflet butuh window: dimuat hanya di browser
const PilihLokasi = dynamic(() => import("./PilihLokasi").then((m) => m.PilihLokasi), {
  ssr: false,
  loading: () => <div className="h-52 animate-pulse rounded-lg bg-surface-muted" />,
});

export type ProyekPilihan = {
  id: string;
  nama: string;
  lokasi: string;
  lat: number | null;
  lng: number | null;
  alarm: boolean;
  status: "berjalan" | "selesai";
  foto: string | null;
};

type Props = {
  desa: { nama: string; slug: string; lat: number | null; lng: number | null };
  proyek: ProyekPilihan[];
  proyekAwal: string | null;
  /** Breadcrumb + judul, disembunyikan setelah terkirim (S-05b). */
  kepala: ReactNode;
  /** Kolom "Setelah kamu kirim". */
  samping: ReactNode;
};

type Banner = { judul: string; isi?: string };
type Terkirim = { tiket: string; diterimaPada: string; nama: string };

/** Foto yang lolos batas diperkecil di browser (sisi terpanjang 1600 px, JPEG) supaya total kiriman muat di batas body Vercel; EXIF ikut terbuang. */
export async function kecilkan(f: File): Promise<File> {
  if (!TIPE_FOTO.includes(f.type) || f.size > MAKS_UKURAN_FOTO) {
    return f;
  }
  const bmp = await createImageBitmap(f);
  const skala = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(bmp.width * skala);
  kanvas.height = Math.round(bmp.height * skala);
  kanvas.getContext("2d")!.drawImage(bmp, 0, 0, kanvas.width, kanvas.height);
  const blob = await new Promise<Blob | null>((ok) => kanvas.toBlob(ok, "image/jpeg", 0.85));
  return blob ? new File([blob], f.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : f;
}

function Bagian({ nomor, judul, sub, children }: { nomor: number; judul: string; sub?: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-5 flex items-start gap-3">
        <span className="tnum flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary-subtle text-body-md font-semibold">{nomor}</span>
        <span>
          <span className="block text-body-lg font-semibold">{judul}</span>
          {sub && <span className="block text-label-sm font-normal text-text-secondary">{sub}</span>}
        </span>
      </legend>
      {children}
    </fieldset>
  );
}

/** Form laporan warga SCR-05 (S-05, error S-05a, terkirim S-05b). */
export function FormLapor({ desa, proyek, proyekAwal, kepala, samping }: Props) {
  const [proyekId, setProyekId] = useState(proyekAwal ?? "");
  const [ganti, setGanti] = useState(!proyekAwal);
  const [kategori, setKategori] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [foto, setFoto] = useState<File[]>([]);
  const awal = proyek.find((p) => p.id === proyekAwal);
  const titikDesa = desa.lat !== null && desa.lng !== null ? { lat: desa.lat, lng: desa.lng } : null;
  const [titik, setTitik] = useState(awal?.lat != null && awal.lng != null ? { lat: awal.lat, lng: awal.lng } : titikDesa);
  const [titikDipilih, setTitikDipilih] = useState(false);
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [error, setError] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<Banner | null>(null);
  const [mengirim, setMengirim] = useState(false);
  const [terkirim, setTerkirim] = useState<Terkirim | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const terkirimRef = useRef<HTMLHeadingElement>(null);
  const dipilih = proyek.find((p) => p.id === proyekId);

  function pilihProyek(id: string) {
    setProyekId(id);
    const p = proyek.find((x) => x.id === id);
    // titik ikut proyek baru, kecuali warga sudah memindah pin sendiri
    if (!titikDipilih && p?.lat != null && p.lng != null) {
      setTitik({ lat: p.lat, lng: p.lng });
    }
  }

  function tampilkanBanner(b: Banner) {
    setBanner(b);
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  async function kirim(e: React.FormEvent) {
    e.preventDefault();
    const isian = { kategori, keterangan, lat: titik?.lat ?? null, lng: titik?.lng ?? null, nama, whatsapp: wa, foto };
    const salah = validasiLaporan(isian);
    setError(salah);
    if (Object.keys(salah).length > 0) {
      tampilkanBanner({ judul: "Laporan belum bisa dikirim", isi: `Periksa ${Object.keys(salah).length} isian yang ditandai merah di bawah.` });
      return;
    }
    setMengirim(true);
    setBanner(null);
    try {
      const data = new FormData();
      if (proyekId) {
        data.set("proyekId", proyekId);
      }
      data.set("kategori", kategori);
      data.set("keterangan", keterangan);
      data.set("lat", String(titik!.lat));
      data.set("lng", String(titik!.lng));
      data.set("nama", nama);
      data.set("whatsapp", wa);
      data.set("website", String(new FormData(e.currentTarget as HTMLFormElement).get("website") ?? ""));
      for (const f of await Promise.all(foto.map(kecilkan))) {
        data.append("foto", f);
      }
      const res = await fetch(`/api/v1/laporan?desa=${encodeURIComponent(desa.slug)}`, { method: "POST", body: data });
      const json = await res.json();
      if (res.ok) {
        setTerkirim({ tiket: json.data.tiket, diterimaPada: json.data.diterimaPada, nama: nama.trim() });
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0 });
          terkirimRef.current?.focus();
        });
        return;
      }
      const fields: Record<string, string> = json.error?.fields ?? {};
      setError(fields);
      tampilkanBanner(
        Object.keys(fields).length > 0
          ? { judul: "Laporan belum bisa dikirim", isi: `Periksa ${Object.keys(fields).length} isian yang ditandai merah di bawah.` }
          : { judul: json.error?.message ?? "Ada gangguan. Coba lagi sebentar lagi." },
      );
    } catch {
      tampilkanBanner({ judul: "Ada gangguan. Coba lagi sebentar lagi." });
    } finally {
      setMengirim(false);
    }
  }

  if (terkirim) {
    return (
      <section className="mx-auto flex w-full max-w-133 flex-col items-center gap-5 rounded-xl bg-surface p-6 text-center md:p-8">
        <span className="flex size-14 items-center justify-center rounded-full bg-success-subtle">
          <CircleCheck className="size-7 text-success" strokeWidth={1.75} aria-hidden />
        </span>
        <h1 ref={terkirimRef} tabIndex={-1} className="text-h1 font-bold outline-none">
          Laporan terkirim
        </h1>
        <p className="text-body-lg text-text-secondary">
          Terima kasih{terkirim.nama ? `, ${terkirim.nama.split(" ")[0]}` : ""}. Perangkat Desa {desa.nama} akan meninjau laporanmu.
        </p>
        <div className="flex w-full flex-col gap-1 rounded-lg bg-surface-muted p-5">
          <p className="text-label-sm font-normal text-text-secondary">Nomor tiket</p>
          <p className="tnum text-display tracking-wide">{terkirim.tiket}</p>
          <p className="text-label-sm font-normal text-text-secondary">Simpan nomor ini untuk melacak laporanmu.</p>
        </div>
        <div className="w-full">
          <StepperTiket langkah={{ diterima: terkirim.diterimaPada, ditinjau: null, ditanggapi: null, selesai: null }} />
        </div>
        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <ButtonLink href={`/lacak?tiket=${terkirim.tiket}`}>Lacak tiket ini</ButtonLink>
          <ButtonLink href={`/desa/${desa.slug}`} varian="outline">
            Kembali ke beranda desa
          </ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <>
    {kepala}
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
    <form onSubmit={kirim} noValidate className="flex min-w-0 flex-1 flex-col gap-6">
      <div className="absolute -left-2499 h-0 w-0 overflow-hidden" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {banner && (
        <div ref={bannerRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-lg bg-error-subtle p-4 outline-none">
          <CircleAlert className="size-5 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          <div>
            <p className="text-body-md font-semibold">{banner.judul}</p>
            {banner.isi && <p className="text-body-md">{banner.isi}</p>}
          </div>
        </div>
      )}
      <div className="flex flex-col gap-8 rounded-xl bg-surface p-4 md:p-8">
        <Bagian nomor={1} judul="Apa yang kamu lihat">
          <div className="flex flex-col gap-1.5">
            <p className="text-body-md font-semibold">Proyek terkait</p>
            {dipilih && !ganti && (
              <div className="flex items-center gap-3 rounded-lg bg-surface-muted p-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-surface">
                  {dipilih.foto ? (
                    <Image src={dipilih.foto} alt="" fill sizes="56px" className="object-cover" />
                  ) : (
                    <ImageOff className="m-auto mt-4 size-5 text-text-disabled" strokeWidth={1.75} aria-hidden />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
                  <ChipStatus status={kelompok(dipilih)} />
                  <p className="text-body-md font-semibold">{dipilih.nama}</p>
                  <p className="text-label-sm font-normal text-text-secondary">{dipilih.lokasi}</p>
                </div>
                <Button type="button" varian="ghost" ukuran="sm" onClick={() => setGanti(true)} ikon={<Pencil className="size-4" strokeWidth={1.75} aria-hidden />}>
                  Ganti
                </Button>
              </div>
            )}
            {ganti && (
              <Select
                id="proyek"
                label="Pilih proyek"
                value={proyekId}
                onChange={(e) => pilihProyek(e.target.value)}
                placeholder={`Tanpa proyek tertentu (Desa ${desa.nama})`}
                opsi={proyek.map((p) => ({ value: p.id, label: p.nama }))}
              />
            )}
          </div>
          <Select
            id="kategori"
            label="Kategori laporan"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            placeholder="Pilih kategori"
            opsi={Object.entries(KATEGORI).map(([value, label]) => ({ value, label }))}
            error={error.kategori}
          />
          <Textarea
            id="keterangan"
            label="Keterangan"
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Ceritakan apa yang kamu lihat di lokasi"
            maxLength={MAKS_KETERANGAN}
            hint={`Minimal 20 karakter · ${keterangan.trim().length}/${MAKS_KETERANGAN}`}
            error={error.keterangan}
          />
        </Bagian>
        <hr className="border-border" />
        <Bagian nomor={2} judul="Bukti" sub="Foto dan titik lokasi membantu perangkat desa memeriksa lebih cepat.">
          <UploadFoto foto={foto} onUbah={setFoto} error={error.foto} />
          <PilihLokasi
            titik={titik}
            label={titikDipilih ? "Titik dipilih" : (dipilih?.lokasi ?? null)}
            onUbah={(t) => {
              setTitik({ lat: t.lat, lng: t.lng });
              setTitikDipilih(true);
            }}
            error={error.lokasi}
          />
        </Bagian>
        <hr className="border-border" />
        <Bagian nomor={3} judul="Identitas" sub="Opsional. Boleh dikosongkan.">
          <Input id="nama" label="Nama" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Contoh: Ratna Sari" autoComplete="name" hint="Kosongkan kalau ingin melapor tanpa nama." error={error.nama} />
          <Input
            id="whatsapp"
            label="Nomor WhatsApp"
            type="tel"
            inputMode="tel"
            value={wa}
            onChange={(e) => setWa(e.target.value)}
            placeholder="Contoh: 0812 3456 7890"
            autoComplete="tel"
            hint="Hanya bisa dilihat perangkat desa. Tidak ditampilkan ke publik."
            error={error.whatsapp}
          />
        </Bagian>
        <div className="flex flex-col items-center gap-2.5">
          <Button type="submit" varian="accent" penuh memuat={mengirim} disabled={mengirim} ikon={<Megaphone className="size-5" strokeWidth={1.75} aria-hidden />}>
            {mengirim ? "Mengirim…" : "Kirim laporan"}
          </Button>
          <p className="text-center text-label-sm font-normal text-text-secondary">Bisa tanpa nama. Kamu langsung dapat nomor tiket untuk melacak laporan.</p>
        </div>
      </div>
    </form>
    {samping}
    </div>
    </>
  );
}
