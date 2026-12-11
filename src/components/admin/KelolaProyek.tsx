"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Check, Download, Ellipsis, Plus, Printer, Search } from "lucide-react";
import { KartuQr } from "@/components/admin/KartuQr";
import { kecilkan } from "@/components/laporan/FormLapor";
import { UploadFoto } from "@/components/laporan/UploadFoto";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { KosongState } from "@/components/ui/Feedback";
import { kelasIsian } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Overlay } from "@/components/ui/Overlay";
import { Segmented } from "@/components/ui/Segmented";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Toast } from "@/components/ui/Toast";
import { bacaRupiah } from "@/lib/anggaran";
import { cx } from "@/lib/cx";
import { hariLalu, rupiahPendek, rupiahPenuh, tanggal } from "@/lib/format";
import { kelompok, MAKS_CARI, MAKS_FOTO_PROGRES, saringProyek, validasiProgres, validasiProyek, type FilterStatus } from "@/lib/proyek";
import type { BarisProyek } from "@/server/repositories/publik";

// Leaflet butuh window: dimuat hanya di browser
const PilihLokasi = dynamic(() => import("@/components/laporan/PilihLokasi").then((m) => m.PilihLokasi), {
  ssr: false,
  loading: () => <div className="h-52 animate-pulse rounded-lg bg-surface-muted" />,
});

type Titik = { lat: number; lng: number };
type Aksi = { jenis: "tambah" } | { jenis: "ubah" | "progres" | "qr"; p: BarisProyek };

const ribuan = (n: number | undefined) => (n === undefined ? "" : new Intl.NumberFormat("id-ID").format(n));
const tglPendek = (w: string) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "Asia/Jakarta" }).format(new Date(w)).replace(".", "");

/** "28 Nov", atau "26 Okt · 43 hari" bila proyek belum selesai dan lebih dari 30 hari (FR-14 Behavior 2, seperti kanvas S-11). */
function UpdateTerakhir({ p }: { p: BarisProyek }) {
  const w = p.updateTerakhir;
  const n = hariLalu(w);
  return p.status !== "selesai" && n > 30 ? (
    <span className="font-semibold text-error-text">
      {tglPendek(w)} · {n} hari
    </span>
  ) : (
    <>{tglPendek(w)}</>
  );
}

/** Menu "…" per proyek (<details> bawaan, tanpa library). */
function MenuProyek({ nama, aksi }: { nama: string; aksi: [string, () => void][] }) {
  return (
    <details className="relative">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md hover:bg-surface-muted" aria-label={`Aksi untuk ${nama}`}>
        <Ellipsis className="size-5" strokeWidth={1.75} aria-hidden />
      </summary>
      <div className="absolute right-0 top-full z-20 mt-1 flex w-44 flex-col rounded-lg bg-surface p-1.5 shadow-lg">
        {aksi.map(([label, fn]) => (
          <button
            key={label}
            type="button"
            className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-left text-body-md hover:bg-surface-muted"
            onClick={(e) => {
              e.currentTarget.closest("details")?.removeAttribute("open");
              fn();
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </details>
  );
}

function Kaki({ children }: { children: ReactNode }) {
  return <div className="sticky -bottom-6 -mx-6 -mb-6 flex justify-end gap-3 border-t border-border bg-surface px-6 py-4">{children}</div>;
}

type Props = {
  proyek: BarisProyek[];
  bidang: { id: number; nama: string }[];
  pusat: Titik | null;
  situs: string;
  bukaTambah: boolean;
  statusAwal: FilterStatus;
};

/** SCR-11 kelola proyek: tabel 768+, kartu 360; tambah/ubah (S-11a), update progres (S-11b), QR papan (S-11c), toast (S-11d). */
export function KelolaProyek({ proyek, bidang, pusat, situs, bukaTambah, statusAwal }: Props) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<FilterStatus>(statusAwal);
  const hasil = useMemo(() => saringProyek(proyek, q, status), [proyek, q, status]);
  const [aksi, setAksi] = useState<Aksi | null>(bukaTambah ? { jenis: "tambah" } : null);
  const [isian, setIsian] = useState<Record<string, string>>(bukaTambah ? { bidangId: "2" } : {});
  const [titik, setTitik] = useState<Titik | null>(null);
  const [foto, setFoto] = useState<File[]>([]);
  const [error, setError] = useState<Record<string, string>>({});
  const [pesanGagal, setPesanGagal] = useState<string | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [toast, setToast] = useState<{ pesan: string; isi?: string } | null>(null);
  const hilangkanToast = useCallback(() => setToast(null), []);

  function mulai(a: Aksi) {
    setAksi(a);
    setError({});
    setPesanGagal(null);
    setFoto([]);
    if (a.jenis === "ubah") {
      const p = a.p;
      setIsian({ nama: p.nama, bidangId: String(p.bidangId), lokasi: p.lokasi, anggaran: ribuan(p.anggaran), tanggalMulai: p.tanggalMulai, targetSelesai: p.targetSelesai, pelaksana: p.pelaksana ?? "" });
      setTitik(p.lat !== null && p.lng !== null ? { lat: p.lat, lng: p.lng } : null);
    } else {
      setIsian(a.jenis === "tambah" ? { bidangId: "2" } : a.jenis === "progres" ? { progres: String(a.p.progres) } : {});
      setTitik(null);
    }
  }

  // ?tambah=1 dari top bar saat halaman sudah terbuka: buka form tanpa memasang ulang (toast tetap hidup)
  const [tambahLalu, setTambahLalu] = useState(bukaTambah);
  if (bukaTambah !== tambahLalu) {
    setTambahLalu(bukaTambah);
    if (bukaTambah) {
      mulai({ jenis: "tambah" });
    }
  }

  function tutup() {
    setAksi(null);
    if (bukaTambah) {
      router.replace("/admin/proyek");
    }
  }

  const hapusError = (k: string) =>
    setError((s) => {
      const sisa = { ...s };
      delete sisa[k];
      return sisa;
    });
  const ubah = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const v = k === "anggaran" ? ribuan(bacaRupiah(e.target.value)) : e.target.value;
    setIsian((s) => ({ ...s, [k]: v }));
    hapusError(k);
  };

  async function kirim(req: Promise<Response>, sukses: (json: { data: { progres?: number } }) => { pesan: string; isi?: string }) {
    setMenyimpan(true);
    setPesanGagal(null);
    try {
      const res = await req;
      const json = await res.json().catch(() => null);
      if (res.ok) {
        setAksi(null);
        setToast(sukses(json));
        // dibuka lewat ?tambah=1: replace sudah mengambil data baru; refresh bersamaan saling menimpa
        if (bukaTambah) {
          router.replace("/admin/proyek");
        } else {
          router.refresh();
        }
        return;
      }
      setError(json?.error?.fields ?? {});
      setPesanGagal(json?.error?.fields ? null : (json?.error?.message ?? "Ada gangguan. Coba lagi sebentar lagi."));
    } catch {
      setPesanGagal("Ada gangguan. Coba lagi sebentar lagi.");
    } finally {
      setMenyimpan(false);
    }
  }

  function simpanProyek(e: React.FormEvent) {
    e.preventDefault();
    if (aksi?.jenis !== "tambah" && aksi?.jenis !== "ubah") {
      return;
    }
    const body = {
      nama: isian.nama ?? "",
      bidangId: Number(isian.bidangId),
      lokasi: isian.lokasi ?? "",
      anggaran: bacaRupiah(isian.anggaran ?? ""),
      tanggalMulai: isian.tanggalMulai ?? "",
      targetSelesai: isian.targetSelesai ?? "",
      pelaksana: isian.pelaksana ?? "",
      lat: titik?.lat ?? null,
      lng: titik?.lng ?? null,
    };
    const salah = validasiProyek(body, aksi.jenis === "ubah" ? aksi.p : undefined);
    setError(salah);
    if (Object.keys(salah).length > 0) {
      return;
    }
    const [url, metode, pesan] = aksi.jenis === "ubah" ? [`/api/v1/admin/proyek/${aksi.p.id}`, "PATCH", "Proyek tersimpan"] : ["/api/v1/admin/proyek", "POST", "Proyek ditambahkan"];
    void kirim(fetch(url, { method: metode, headers: { "content-type": "application/json" }, body: JSON.stringify(body) }), () => ({ pesan }));
  }

  function simpanProgres(e: React.FormEvent) {
    e.preventDefault();
    if (aksi?.jenis !== "progres") {
      return;
    }
    const progres = /^\d{1,3}$/.test((isian.progres ?? "").trim()) ? Number(isian.progres) : NaN;
    const salah = validasiProgres({ progres, catatan: isian.catatan ?? "", foto });
    setError(salah);
    if (Object.keys(salah).length > 0) {
      return;
    }
    const { id, nama } = aksi.p;
    const kiriman = (async () => {
      const data = new FormData();
      data.set("progres", String(progres));
      data.set("catatan", isian.catatan ?? "");
      for (const f of await Promise.all(foto.map(kecilkan))) {
        data.append("foto", f);
      }
      return fetch(`/api/v1/admin/proyek/${id}/progres`, { method: "POST", body: data });
    })();
    void kirim(kiriman, (json) => ({
      pesan: "Progres tersimpan",
      isi: `${nama} kini ${json.data.progres}%. Warga langsung bisa melihat perubahannya.`,
    }));
  }

  const menu = (p: BarisProyek): [string, () => void][] => [
    ["Update progres", () => mulai({ jenis: "progres", p })],
    ["QR papan", () => mulai({ jenis: "qr", p })],
    ["Ubah", () => mulai({ jenis: "ubah", p })],
  ];
  const tombolTambah = (penuh?: boolean) => (
    <Button varian="accent" penuh={penuh} onClick={() => mulai({ jenis: "tambah" })} ikon={<Plus className="size-5" strokeWidth={1.75} aria-hidden />}>
      Tambah proyek
    </Button>
  );
  const pAksi = aksi && aksi.jenis !== "tambah" ? aksi.p : null;
  const progresBaru = Number(isian.progres);
  const gagal = pesanGagal && (
    <p role="alert" className="rounded-lg bg-error-subtle p-3 text-body-md">
      {pesanGagal}
    </p>
  );

  return (
    <>
      <div className="flex flex-col gap-3 md:flex-row md:items-center lg:gap-4">
        <div className="relative w-full md:max-w-80 md:flex-1">
          <label htmlFor="cari-proyek" className="sr-only">
            Cari proyek
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <input id="cari-proyek" type="search" value={q} maxLength={MAKS_CARI} onChange={(e) => setQ(e.target.value)} placeholder="Cari proyek" className={cx(kelasIsian(), "pl-11")} />
        </div>
        <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <Segmented
            label="Saring status"
            nilai={status}
            onPilih={setStatus}
            pilihan={[
              { nilai: "semua", label: "Semua" },
              { nilai: "alarm", label: "Alarm" },
              { nilai: "berjalan", label: "Berjalan" },
              { nilai: "selesai", label: "Selesai" },
            ]}
          />
        </div>
        <div className="md:hidden">{tombolTambah(true)}</div>
      </div>

      {hasil.length === 0 ? (
        <KosongState judul={proyek.length === 0 ? "Belum ada proyek" : "Tidak ada proyek yang cocok"} keterangan={proyek.length === 0 ? "Tambahkan proyek pertama desa agar warga bisa memantaunya." : "Coba kata kunci atau status lain."} />
      ) : (
        <>
          {/* 768+: tabel */}
          <div className="hidden rounded-xl bg-surface md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-muted text-body-md font-semibold">
                  <th scope="col" className="rounded-tl-xl px-4 py-3">Proyek</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3">Anggaran</th>
                  <th scope="col" className="px-4 py-3">Dana</th>
                  <th scope="col" className="px-4 py-3">Fisik</th>
                  <th scope="col" className="px-4 py-3">Update terakhir</th>
                  <th scope="col" className="w-14 rounded-tr-xl">
                    <span className="sr-only">Aksi</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {hasil.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3">
                      <Link href={`/proyek/${p.id}`} className="text-body-md font-semibold hover:underline">
                        {p.nama}
                      </Link>
                      <p className="text-label-sm font-normal text-text-secondary">
                        {p.lokasi} · target {tanggal(p.targetSelesai)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <ChipStatus status={kelompok(p)} />
                    </td>
                    <td className="tnum px-4 py-3 text-body-md">{rupiahPenuh(p.anggaran)}</td>
                    <td className="tnum px-4 py-3 text-body-md">{p.danaTerpakai}%</td>
                    <td className="tnum px-4 py-3 text-body-md">{p.progres}%</td>
                    <td className="tnum px-4 py-3 text-body-md">
                      <UpdateTerakhir p={p} />
                    </td>
                    <td className="pr-3">
                      <MenuProyek nama={p.nama} aksi={menu(p)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 360: kartu */}
          <ul className="flex flex-col gap-3 md:hidden">
            {hasil.map((p) => (
              <li key={p.id} className="flex items-start gap-2 rounded-xl bg-surface p-4">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/proyek/${p.id}`} className="text-body-lg font-semibold">
                      {p.nama}
                    </Link>
                    <ChipStatus status={kelompok(p)} />
                  </div>
                  <p className="tnum text-body-md text-text-secondary">
                    Dana {p.danaTerpakai}% · fisik {p.progres}% · target {tanggal(p.targetSelesai)}
                  </p>
                  <p className="tnum text-body-md text-text-secondary">
                    Update terakhir <UpdateTerakhir p={p} />
                  </p>
                  <p className="tnum text-body-md font-semibold">{rupiahPendek(p.anggaran)}</p>
                </div>
                <MenuProyek nama={p.nama} aksi={menu(p)} />
              </li>
            ))}
          </ul>
        </>
      )}

      {/* S-11a: tambah / ubah proyek (drawer) */}
      <Overlay drawer buka={aksi?.jenis === "tambah" || aksi?.jenis === "ubah"} onTutup={tutup} judul={aksi?.jenis === "ubah" ? "Ubah proyek" : "Tambah proyek"}>
        <form onSubmit={simpanProyek} noValidate className="flex flex-col gap-4">
          <Input id="nama" label="Nama proyek" value={isian.nama ?? ""} maxLength={120} onChange={ubah("nama")} placeholder="Contoh: Rabat beton jalan RT 05" hint="3–120 karakter" error={error.nama} />
          <Select id="bidangId" label="Bidang" value={isian.bidangId ?? ""} onChange={ubah("bidangId")} opsi={bidang.map((b) => ({ value: String(b.id), label: `${b.id}. ${b.nama}` }))} error={error.bidangId} />
          <Input id="anggaran" label="Anggaran (Rp)" inputMode="numeric" value={isian.anggaran ?? ""} onChange={ubah("anggaran")} placeholder="0" error={error.anggaran} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input id="tanggalMulai" type="date" label="Tanggal mulai" value={isian.tanggalMulai ?? ""} onChange={ubah("tanggalMulai")} error={error.tanggalMulai} />
            <Input id="targetSelesai" type="date" label="Target selesai" value={isian.targetSelesai ?? ""} onChange={ubah("targetSelesai")} error={error.targetSelesai} />
          </div>
          <Input id="lokasi" label="Lokasi" value={isian.lokasi ?? ""} maxLength={160} onChange={ubah("lokasi")} placeholder="Contoh: Dusun Krajan, RT 05/RW 02" error={error.lokasi} />
          <Input id="pelaksana" label="Pelaksana (opsional)" value={isian.pelaksana ?? ""} maxLength={120} onChange={ubah("pelaksana")} placeholder="Contoh: TPK Desa Sukamaju" error={error.pelaksana} />
          {(aksi?.jenis === "tambah" || aksi?.jenis === "ubah") && (
            <PilihLokasi judul="Titik di peta (opsional)" titik={titik} pusat={pusat} label={titik ? "Titik dipilih" : null} onUbah={(t) => setTitik({ lat: t.lat, lng: t.lng })} error={error.titik} />
          )}
          {gagal}
          <Kaki>
            <Button type="button" varian="outline" onClick={tutup}>
              Batal
            </Button>
            <Button type="submit" memuat={menyimpan} disabled={menyimpan} ikon={<Check className="size-5" strokeWidth={1.75} aria-hidden />}>
              {aksi?.jenis === "ubah" ? "Simpan perubahan" : "Simpan proyek"}
            </Button>
          </Kaki>
        </form>
      </Overlay>

      {/* S-11b: update progres */}
      <Overlay buka={aksi?.jenis === "progres"} onTutup={tutup} judul="Update progres" className="max-w-140">
        {aksi?.jenis === "progres" && pAksi && (
          <form onSubmit={simpanProgres} noValidate className="flex flex-col gap-4">
            <p className="-mt-2 text-body-md text-text-secondary">
              {pAksi.nama} · terakhir {pAksi.progres}% pada {tanggal(pAksi.updateTerakhir)}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="progres"
                label="Progres fisik (%)"
                inputMode="numeric"
                maxLength={3}
                value={isian.progres ?? ""}
                onChange={ubah("progres")}
                hint={Number.isInteger(progresBaru) && progresBaru !== pAksi.progres ? `${progresBaru > pAksi.progres ? "Naik" : "Turun"} dari ${pAksi.progres}%` : `Sebelumnya ${pAksi.progres}%`}
                error={error.progres}
              />
              <div className="flex flex-col gap-1.5">
                <p className="text-body-md font-semibold">Dana terpakai</p>
                <p className="tnum rounded-md bg-surface-muted px-3.5 py-3 text-body-lg">
                  {rupiahPendek(pAksi.realisasi)} · {pAksi.danaTerpakai}%
                </p>
                <p className="text-label-sm text-text-secondary">Diubah di Anggaran lewat Ubah realisasi.</p>
              </div>
            </div>
            <UploadFoto label="Foto bukti (wajib)" maks={MAKS_FOTO_PROGRES} foto={foto} onUbah={(f) => {
                setFoto(f);
                hapusError("foto");
              }}
              error={error.foto}
            />
            <Textarea
              id="catatan"
              label="Catatan untuk warga"
              rows={3}
              maxLength={1000}
              value={isian.catatan ?? ""}
              onChange={ubah("catatan")}
              placeholder="Contoh: Pengecoran lanjut 24 m, total 64 m dari 160 m."
              hint={`Minimal 20 karakter · ${(isian.catatan ?? "").trim().length}/1000`}
              error={error.catatan}
            />
            {gagal}
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" varian="ghost" onClick={tutup}>
                Batal
              </Button>
              <Button type="submit" memuat={menyimpan} disabled={menyimpan} ikon={<Check className="size-5" strokeWidth={1.75} aria-hidden />}>
                Simpan progres
              </Button>
            </div>
          </form>
        )}
      </Overlay>

      {/* S-11c: QR papan proyek */}
      <Overlay buka={aksi?.jenis === "qr"} onTutup={tutup} judul="QR papan proyek" className="max-w-140">
        {aksi?.jenis === "qr" && pAksi && (
          <div className="flex flex-col items-center gap-4">
            <p className="-mt-2 self-start text-body-md text-text-secondary">Cetak dan tempel di papan proyek. Warga yang memindai akan membuka halaman proyek ini.</p>
            <KartuQr id={pAksi.id} nama={pAksi.nama} kode={pAksi.kodePapan} url={`${situs}/proyek/${pAksi.id}`} />
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href={`/api/v1/admin/proyek/${pAksi.id}/qr?format=png`} prefetch={false} download={`qr-${pAksi.kodePapan}.png`} varian="outline" ikon={<Download className="size-5" strokeWidth={1.75} aria-hidden />}>
                Unduh PNG
              </ButtonLink>
              <Button type="button" onClick={() => window.print()} ikon={<Printer className="size-5" strokeWidth={1.75} aria-hidden />}>
                Cetak
              </Button>
            </div>
            <div className="flex w-full justify-end">
              <Button type="button" varian="ghost" onClick={tutup}>
                Tutup
              </Button>
            </div>
          </div>
        )}
      </Overlay>

      <Toast pesan={toast?.pesan ?? null} isi={toast?.isi} onHilang={hilangkanToast} />
    </>
  );
}
