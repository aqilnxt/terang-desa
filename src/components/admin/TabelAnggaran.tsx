"use client";

import { useRouter } from "next/navigation";
import { Fragment, useCallback, useState } from "react";
import { Check, ChevronDown, ChevronRight, CircleHelp, Ellipsis, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Overlay } from "@/components/ui/Overlay";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Toast } from "@/components/ui/Toast";
import { bacaRupiah, validasiPos } from "@/lib/anggaran";
import { rupiahPendek, rupiahPenuh } from "@/lib/format";
import type { BarisPos } from "@/server/repositories/admin";
import type { BidangAnggaran } from "@/server/services/anggaran";

const persen = (r: number, a: number) => (a ? Math.floor((r * 100) / a) : 0);
const ribuan = (n: number | undefined) => (n === undefined ? "" : new Intl.NumberFormat("id-ID").format(n));

function Serapan({ r, a }: { r: number; a: number }) {
  const p = persen(r, a);
  return (
    <span className="flex items-center gap-2">
      <span className="h-2 w-28 overflow-hidden rounded-full bg-chart-track" aria-hidden>
        <span className="block h-full rounded-full bg-secondary" style={{ width: `${Math.min(p, 100)}%` }} />
      </span>
      <span className="tnum w-10 text-body-md font-semibold">{p}%</span>
    </span>
  );
}

type Aksi = { jenis: "ubah"; pos: BarisPos; bidang: string } | { jenis: "hapus"; pos: BarisPos; bidang: string } | { jenis: "tambah" };

/** Menu "…" per pos: Ubah realisasi, Hapus pos (<details> bawaan, tanpa library). */
function MenuPos({ onUbah, onHapus, nama }: { onUbah: () => void; onHapus: () => void; nama: string }) {
  return (
    <details className="relative">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md hover:bg-surface-muted" aria-label={`Aksi untuk ${nama}`}>
        <Ellipsis className="size-5" strokeWidth={1.75} aria-hidden />
      </summary>
      <div className="absolute right-0 top-full z-20 mt-1 flex w-44 flex-col rounded-lg bg-surface p-1.5 shadow-lg">
        {[
          ["Ubah realisasi", onUbah],
          ["Hapus pos", onHapus],
        ].map(([label, fn]) => (
          <button
            key={label as string}
            type="button"
            className="flex min-h-11 items-center rounded-md px-3 py-2.5 text-left text-body-md hover:bg-surface-muted"
            onClick={(e) => {
              e.currentTarget.closest("details")?.removeAttribute("open");
              (fn as () => void)();
            }}
          >
            {label as string}
          </button>
        ))}
      </div>
    </details>
  );
}

/** Tabel bidang → pos (SCR-10): 768+ tabel bertingkat, 360 kartu; ubah realisasi, tambah, hapus pos lewat API-13/14/15. */
export function TabelAnggaran({ bidang, pelaku, bukaTambah }: { bidang: BidangAnggaran[]; pelaku: string; bukaTambah: boolean }) {
  const router = useRouter();
  const [terbuka, setTerbuka] = useState<Set<number>>(new Set([2]));
  const [aksi, setAksi] = useState<Aksi | null>(bukaTambah ? { jenis: "tambah" } : null);
  const [isian, setIsian] = useState<Record<string, string>>({});
  const [error, setError] = useState<Record<string, string>>({});
  const [pesanGagal, setPesanGagal] = useState<string | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const hilangkanToast = useCallback(() => setToast(null), []);

  const alih = (id: number) => setTerbuka((s) => new Set(s.has(id) ? [...s].filter((x) => x !== id) : [...s, id]));

  function mulai(a: Aksi) {
    setAksi(a);
    setError({});
    setPesanGagal(null);
    setIsian(a.jenis === "ubah" ? { anggaran: ribuan(a.pos.anggaran), realisasi: ribuan(a.pos.realisasi) } : a.jenis === "tambah" ? { bidangId: "2", realisasi: "0" } : {});
  }

  function tutup() {
    setAksi(null);
    if (bukaTambah) {
      router.replace("/admin/anggaran");
    }
  }

  async function kirim(metode: "POST" | "PATCH" | "DELETE", url: string, body: unknown, sukses: string) {
    setMenyimpan(true);
    setPesanGagal(null);
    try {
      const res = await fetch(url, { method: metode, headers: { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
      if (res.ok) {
        setAksi(null);
        setToast(sukses);
        // dibuka lewat ?tambah=1: replace sudah mengambil data baru; refresh bersamaan saling menimpa
        if (bukaTambah) {
          router.replace("/admin/anggaran");
        } else {
          router.refresh();
        }
        return;
      }
      const json = await res.json().catch(() => null);
      setError(json?.error?.fields ?? {});
      setPesanGagal(json?.error?.fields ? null : (json?.error?.message ?? "Ada gangguan. Coba lagi sebentar lagi."));
    } catch {
      setPesanGagal("Ada gangguan. Coba lagi sebentar lagi.");
    } finally {
      setMenyimpan(false);
    }
  }

  function simpan(e: React.FormEvent) {
    e.preventDefault();
    if (!aksi || aksi.jenis === "hapus") {
      return;
    }
    if (aksi.jenis === "ubah") {
      const body = { anggaran: bacaRupiah(isian.anggaran ?? ""), realisasi: bacaRupiah(isian.realisasi ?? "") };
      const salah = validasiPos(body, "ubah", aksi.pos);
      setError(salah);
      if (Object.keys(salah).length === 0) {
        void kirim("PATCH", `/api/v1/admin/anggaran/pos/${aksi.pos.id}`, body, "Realisasi tersimpan");
      }
      return;
    }
    const body = { bidangId: Number(isian.bidangId), nama: isian.nama ?? "", keterangan: isian.keterangan ?? "", anggaran: bacaRupiah(isian.anggaran ?? ""), realisasi: bacaRupiah(isian.realisasi ?? "0") };
    const salah = validasiPos(body, "tambah");
    setError(salah);
    if (Object.keys(salah).length === 0) {
      void kirim("POST", "/api/v1/admin/anggaran/pos", body, "Pos anggaran tersimpan");
    }
  }

  const ubahRupiah = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsian((s) => ({ ...s, [k]: ribuan(bacaRupiah(e.target.value)) }));
    setError((s) => {
      const sisa = { ...s };
      delete sisa[k];
      return sisa;
    });
  };
  const posAksi = aksi && aksi.jenis !== "tambah" ? aksi.pos : null;
  const baru = aksi?.jenis === "ubah" ? { anggaran: bacaRupiah(isian.anggaran ?? ""), realisasi: bacaRupiah(isian.realisasi ?? "") } : null;
  const pratinjau =
    posAksi && baru
      ? [
          baru.realisasi !== posAksi.realisasi && `${rupiahPenuh(posAksi.realisasi)} → ${rupiahPenuh(baru.realisasi ?? 0)}`,
          baru.anggaran !== posAksi.anggaran && `anggaran ${rupiahPenuh(posAksi.anggaran)} → ${rupiahPenuh(baru.anggaran ?? 0)}`,
        ].filter(Boolean)
      : [];

  return (
    <>
      <p className="flex gap-3 rounded-xl bg-info-subtle p-4 text-body-md">
        <CircleHelp className="mt-0.5 size-5 shrink-0 text-info" strokeWidth={1.75} aria-hidden />
        <span>
          <span className="block font-semibold">Perubahan angka tercatat publik</span>
          Setiap ubah anggaran atau realisasi masuk ke Jejak perubahan dan bisa dilihat warga.
        </span>
      </p>

      {/* 768+: tabel bertingkat */}
      <div className="hidden rounded-xl bg-surface md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-muted text-body-md font-semibold">
              <th scope="col" className="rounded-tl-xl py-3 pl-14 pr-4 lg:pl-14">
                Bidang
              </th>
              <th scope="col" className="px-4 py-3">Anggaran</th>
              <th scope="col" className="px-4 py-3">Realisasi</th>
              <th scope="col" className="px-4 py-3">Serapan</th>
              <th scope="col" className="w-14 rounded-tr-xl">
                <span className="sr-only">Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bidang.map((b) => {
              const buka = terbuka.has(b.id);
              return (
                <Fragment key={b.id}>
                  <tr className={buka ? "bg-surface-muted/60" : undefined}>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => alih(b.id)} aria-expanded={buka} className="flex items-start gap-3 text-left">
                        {buka ? <ChevronDown className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} aria-hidden /> : <ChevronRight className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} aria-hidden />}
                        <span>
                          <span className="block text-body-md font-semibold">{b.nama}</span>
                          <span className="block text-label-sm font-normal text-text-secondary">Bidang {b.id}</span>
                        </span>
                      </button>
                    </td>
                    <td className="tnum px-4 py-3 text-body-md">{rupiahPenuh(b.anggaran)}</td>
                    <td className="tnum px-4 py-3 text-body-md">{rupiahPenuh(b.realisasi)}</td>
                    <td className="px-4 py-3">
                      <Serapan r={b.realisasi} a={b.anggaran} />
                    </td>
                    <td />
                  </tr>
                  {buka &&
                    b.pos.map((x) => (
                      <tr key={x.id}>
                        <td className="py-3 pl-12 pr-4">
                          <span className="block text-body-md font-semibold">{x.nama}</span>
                          <span className="block text-label-sm font-normal text-text-secondary">{x.keterangan ?? (x.proyek ? "Proyek" : "")}</span>
                        </td>
                        <td className="tnum px-4 py-3 text-body-md">{rupiahPenuh(x.anggaran)}</td>
                        <td className="tnum px-4 py-3 text-body-md">{rupiahPenuh(x.realisasi)}</td>
                        <td className="px-4 py-3">
                          <Serapan r={x.realisasi} a={x.anggaran} />
                        </td>
                        <td className="pr-3">
                          <MenuPos nama={x.nama} onUbah={() => mulai({ jenis: "ubah", pos: x, bidang: b.nama })} onHapus={() => mulai({ jenis: "hapus", pos: x, bidang: `Bidang ${b.id} · ${b.nama}` })} />
                        </td>
                      </tr>
                    ))}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 360: kartu per bidang */}
      <ul className="flex flex-col gap-4 md:hidden">
        {bidang.map((b) => {
          const buka = terbuka.has(b.id);
          return (
            <li key={b.id} className="rounded-xl bg-surface p-4">
              <button type="button" onClick={() => alih(b.id)} aria-expanded={buka} className="flex w-full items-start gap-3 text-left">
                <span className="flex-1">
                  <span className="block text-body-lg font-semibold">{b.nama}</span>
                  <span className="tnum block text-body-md text-text-secondary">
                    Anggaran {rupiahPendek(b.anggaran)} · realisasi {rupiahPendek(b.realisasi)}
                  </span>
                  <span className="tnum block text-body-md font-semibold">Serapan {persen(b.realisasi, b.anggaran)}%</span>
                </span>
                {buka ? <ChevronDown className="size-5 shrink-0" strokeWidth={1.75} aria-hidden /> : <ChevronRight className="size-5 shrink-0" strokeWidth={1.75} aria-hidden />}
              </button>
              {buka && b.pos.length > 0 && (
                <ul className="mt-3 divide-y divide-border rounded-lg bg-surface-muted px-3">
                  {b.pos.map((x) => (
                    <li key={x.id} className="flex items-center gap-2 py-3">
                      <span className="flex-1">
                        <span className="block text-body-md font-semibold">{x.nama}</span>
                        <span className="tnum block text-label-sm font-normal text-text-secondary">
                          {rupiahPendek(x.anggaran)} · realisasi {rupiahPendek(x.realisasi)} · {persen(x.realisasi, x.anggaran)}%
                        </span>
                      </span>
                      <MenuPos nama={x.nama} onUbah={() => mulai({ jenis: "ubah", pos: x, bidang: b.nama })} onHapus={() => mulai({ jenis: "hapus", pos: x, bidang: `Bidang ${b.id} · ${b.nama}` })} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      {/* S-10a: ubah realisasi / tambah pos */}
      <Overlay buka={aksi?.jenis === "ubah" || aksi?.jenis === "tambah"} onTutup={tutup} judul={aksi?.jenis === "tambah" ? "Tambah pos anggaran" : "Ubah realisasi"}>
        <form onSubmit={simpan} noValidate className="flex flex-col gap-4">
          {aksi?.jenis === "ubah" && (
            <>
              <p className="-mt-2 text-body-md text-text-secondary">
                {aksi.bidang} · {aksi.pos.nama}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <Input id="anggaran" label="Anggaran (Rp)" inputMode="numeric" value={isian.anggaran ?? ""} onChange={ubahRupiah("anggaran")} hint={baru?.anggaran === aksi.pos.anggaran ? "Tidak berubah" : `Sebelumnya ${rupiahPenuh(aksi.pos.anggaran)}`} error={error.anggaran} />
                <Input id="realisasi" label="Realisasi (Rp)" inputMode="numeric" value={isian.realisasi ?? ""} onChange={ubahRupiah("realisasi")} hint={baru?.realisasi === aksi.pos.realisasi ? "Tidak berubah" : `Sebelumnya ${rupiahPenuh(aksi.pos.realisasi)}`} error={error.realisasi} />
              </div>
              {pratinjau.length > 0 && (
                <p className="flex gap-3 rounded-lg bg-info-subtle p-4 text-body-md">
                  <CircleHelp className="mt-0.5 size-5 shrink-0 text-info" strokeWidth={1.75} aria-hidden />
                  <span>
                    <span className="block font-semibold">Masuk ke Jejak perubahan</span>
                    Warga akan melihat: {pratinjau.join(", ")}, oleh {pelaku}.
                  </span>
                </p>
              )}
            </>
          )}
          {aksi?.jenis === "tambah" && (
            <>
              <Select id="bidangId" label="Bidang" value={isian.bidangId ?? ""} onChange={(e) => setIsian((s) => ({ ...s, bidangId: e.target.value }))} opsi={bidang.map((b) => ({ value: String(b.id), label: `${b.id}. ${b.nama}` }))} error={error.bidangId} />
              <Input id="nama" label="Nama pos" value={isian.nama ?? ""} maxLength={120} onChange={(e) => setIsian((s) => ({ ...s, nama: e.target.value }))} hint="3–120 karakter" error={error.nama} />
              <Textarea id="keterangan" label="Keterangan (opsional)" rows={2} value={isian.keterangan ?? ""} maxLength={200} onChange={(e) => setIsian((s) => ({ ...s, keterangan: e.target.value }))} hint="Maksimal 200 karakter" error={error.keterangan} />
              <div className="grid gap-4 md:grid-cols-2">
                <Input id="anggaran" label="Anggaran (Rp)" inputMode="numeric" value={isian.anggaran ?? ""} onChange={ubahRupiah("anggaran")} error={error.anggaran} />
                <Input id="realisasi" label="Realisasi (Rp)" inputMode="numeric" value={isian.realisasi ?? ""} onChange={ubahRupiah("realisasi")} error={error.realisasi} />
              </div>
            </>
          )}
          {pesanGagal && (
            <p role="alert" className="rounded-lg bg-error-subtle p-3 text-body-md">
              {pesanGagal}
            </p>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" varian="ghost" onClick={tutup}>
              Batal
            </Button>
            <Button type="submit" memuat={menyimpan} disabled={menyimpan} ikon={<Check className="size-5" strokeWidth={1.75} aria-hidden />}>
              {aksi?.jenis === "tambah" ? "Simpan pos" : "Simpan perubahan"}
            </Button>
          </div>
        </form>
      </Overlay>

      {/* S-10b: konfirmasi hapus */}
      <Overlay konfirmasi buka={aksi?.jenis === "hapus"} onTutup={tutup} judul="Hapus pos anggaran?">
        {aksi?.jenis === "hapus" && (
          <div className="flex flex-col gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-error-subtle">
              <Trash2 className="size-5 text-error" strokeWidth={1.75} aria-hidden />
            </span>
            <p className="text-h3" aria-hidden>
              Hapus pos anggaran?
            </p>
            <p className="text-body-md text-text-secondary">
              Pos &quot;{aksi.pos.nama}&quot; di {aksi.bidang} akan dihapus. Perubahan tetap tercatat di Jejak perubahan.
            </p>
            {pesanGagal && (
              <p role="alert" className="rounded-lg bg-error-subtle p-3 text-body-md">
                {pesanGagal}
              </p>
            )}
            <div className="flex justify-end gap-3">
              <Button type="button" varian="outline" onClick={tutup}>
                Batal
              </Button>
              <Button
                type="button"
                varian="danger"
                memuat={menyimpan}
                disabled={menyimpan}
                ikon={<Trash2 className="size-5" strokeWidth={1.75} aria-hidden />}
                onClick={() => void kirim("DELETE", `/api/v1/admin/anggaran/pos/${aksi.pos.id}`, undefined, "Pos anggaran dihapus")}
              >
                Hapus
              </Button>
            </div>
          </div>
        )}
      </Overlay>

      <Toast pesan={toast} onHilang={hilangkanToast} />
    </>
  );
}
