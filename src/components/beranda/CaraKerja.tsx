import QRCode from "qrcode";
import { rupiahPenuh, tanggal } from "@/lib/format";
import type { BarisProyek } from "@/server/repositories/publik";

const LANGKAH = [
  { judul: "Pindai QR di papan proyek", isi: "Setiap proyek desa punya papan dengan kode QR. Cukup arahkan kamera HP, tanpa aplikasi tambahan." },
  { judul: "Lihat dana dan progres", isi: "Bandingkan dana terpakai dengan progres fisik. Selisih yang besar langsung ditandai alarm." },
  { judul: "Lapor kalau ada yang janggal", isi: "Kirim foto dan lokasi tanpa membuat akun. Nama dan kontak boleh dikosongkan." },
  { judul: "Lacak sampai ditanggapi", isi: "Simpan nomor tiket untuk melihat laporanmu diterima, ditinjau, dan ditanggapi perangkat desa." },
];

/** Langkah alur (komponen): nomor + garis + judul + isi. */
export function LangkahAlur({ nomor, judul, isi, terakhir }: { nomor: number; judul: string; isi: string; terakhir?: boolean }) {
  return (
    <li className="flex gap-4">
      <div className="flex flex-col items-center gap-1">
        <span className="tnum flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-body-md font-semibold text-on-secondary">{nomor}</span>
        {!terakhir && <span className="w-0.5 flex-1 rounded-full bg-chart-track" aria-hidden />}
      </div>
      <div className={terakhir ? "pt-1" : "pb-6 pt-1"}>
        <p className="text-h3">{judul}</p>
        <p className="text-body-md text-text-secondary">{isi}</p>
      </div>
    </li>
  );
}

/** Papan proyek: meniru papan informasi kegiatan, anggaran sengaja angka penuh (DESIGN.md S-01). */
async function PapanProyek({ proyek }: { proyek: BarisProyek & { desaNama: string } }) {
  const situs = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const url = `${situs}/proyek/${proyek.id}`;
  const qr = await QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#1a1c1f", light: "#ffffff" } });
  const baris = [
    ["Kegiatan", proyek.nama],
    ["Lokasi", proyek.lokasi],
    ["Anggaran", rupiahPenuh(proyek.anggaran)],
    ["Sumber dana", proyek.sumberDana],
    ["Pelaksana", proyek.pelaksana ?? "—"],
    ["Waktu", `${tanggal(proyek.tanggalMulai).replace(/ \d{4}$/, "")} – ${tanggal(proyek.targetSelesai)}`],
  ];
  return (
    <figure className="flex w-full max-w-[400px] flex-col items-center">
      <div className="w-full rounded-lg border-4 border-primary bg-surface p-4">
        <div className="border-b border-border pb-3 text-center">
          <p className="text-label-sm font-semibold tracking-wider">PAPAN INFORMASI KEGIATAN</p>
          <p className="text-body-md text-text-secondary">
            Desa {proyek.desaNama} · {proyek.sumberDana.replace("Dana Desa", "APBDes")}
          </p>
        </div>
        <dl className="flex flex-col gap-1.5 py-3">
          {baris.map(([k, v]) => (
            <div key={k} className="flex gap-3 text-label-sm">
              <dt className="w-24 shrink-0 text-text-secondary">{k}</dt>
              <dd className="tnum font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-4 rounded-md bg-surface-muted p-3">
          <span className="size-24 shrink-0" dangerouslySetInnerHTML={{ __html: qr }} aria-label={`QR menuju ${url}`} role="img" />
          <figcaption className="flex min-w-0 flex-col gap-1">
            <span className="text-label-sm">Pindai untuk lihat dana dan progres, atau laporkan kalau ada yang janggal.</span>
            <span className="truncate text-label-sm text-text-secondary">{url.replace(/^https?:\/\//, "")}</span>
          </figcaption>
        </div>
      </div>
      <div className="flex w-full justify-between px-12" aria-hidden>
        <span className="h-12 w-3 bg-primary" />
        <span className="h-12 w-3 bg-primary" />
      </div>
    </figure>
  );
}

/** Bagian "Cara kerja Terang Desa" di beranda. */
export function CaraKerja({ papan }: { papan: (BarisProyek & { desaNama: string }) | null }) {
  return (
    <section className="mx-auto flex w-full max-w-content flex-col gap-8 px-4 py-section-sm md:px-6 lg:px-8 lg:py-section-lg">
      <div>
        <h2 className="text-display">Cara kerja Terang Desa</h2>
        <p className="text-body-lg text-text-secondary">Dari papan proyek di lokasi sampai laporanmu ditanggapi.</p>
      </div>
      <div className="flex flex-col items-center gap-10 *:muncul-gulir lg:flex-row lg:items-start lg:justify-between">
        {papan && <PapanProyek proyek={papan} />}
        <ol className="flex w-full max-w-[560px] flex-col">
          {LANGKAH.map((l, i) => (
            <LangkahAlur key={l.judul} nomor={i + 1} judul={l.judul} isi={l.isi} terakhir={i === LANGKAH.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
