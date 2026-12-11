"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, Filter, QrCode, Search, Send } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { KosongState } from "@/components/ui/Feedback";
import { kelasIsian } from "@/components/ui/Field";
import { Overlay } from "@/components/ui/Overlay";
import { Segmented } from "@/components/ui/Segmented";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Toast } from "@/components/ui/Toast";
import { cx } from "@/lib/cx";
import { tanggal } from "@/lib/format";
import { KATEGORI, LABEL_STATUS, MAKS_BALASAN, STATUS_LAPORAN, statusBerikut, validasiStatusLaporan, type Kategori, type StatusLaporan } from "@/lib/laporan";
import { MAKS_CARI } from "@/lib/proyek";
import type { BarisLaporanAdmin, DetailLaporanAdmin } from "@/server/repositories/admin";

type Tab = "semua" | StatusLaporan;

type Props = {
  laporan: BarisLaporanAdmin[];
  jumlah: Record<StatusLaporan, number>;
  desa: string;
  tiketAwal: string | null;
};

const GAGAL = "Ada gangguan. Coba lagi sebentar lagi.";

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-label-sm text-text-secondary">{label}</dt>
      <dd className="text-body-md">{children}</dd>
    </div>
  );
}

/** SCR-12 kelola laporan: tabel 768+, kartu 360, detail drawer (S-12a), kosong (S-12b). */
export function KelolaLaporan({ laporan, jumlah, desa, tiketAwal }: Props) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [kategori, setKategori] = useState<"" | Kategori>("");
  const [tab, setTab] = useState<Tab>("semua");
  const hasil = useMemo(() => {
    const k = q.trim().toLowerCase();
    return laporan.filter(
      (l) => (tab === "semua" || l.status === tab) && (!kategori || l.kategori === kategori) && (!k || l.tiket.toLowerCase().includes(k) || (l.proyek ?? "").toLowerCase().includes(k)),
    );
  }, [laporan, q, kategori, tab]);

  // ?tiket= dari dasbor: detail laporan itu langsung terbuka
  const [bukaId, setBukaId] = useState<string | null>(() => (tiketAwal ? (laporan.find((x) => x.tiket === tiketAwal)?.id ?? null) : null));
  const [detail, setDetail] = useState<DetailLaporanAdmin | null>(null);
  const [status, setStatus] = useState("");
  const [balasan, setBalasan] = useState("");
  const [error, setError] = useState<Record<string, string>>({});
  const [pesanGagal, setPesanGagal] = useState<string | null>(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const hilangkanToast = useCallback(() => setToast(null), []);

  function buka(id: string) {
    setBukaId(id);
    setDetail(null);
    setError({});
    setPesanGagal(null);
  }

  // ambil detail (API-22) tiap kali laporan dibuka
  useEffect(() => {
    if (!bukaId) {
      return;
    }
    let batal = false;
    fetch(`/api/v1/admin/laporan/${bukaId}`)
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        if (batal) {
          return;
        }
        if (res.ok) {
          const d: DetailLaporanAdmin = json.data;
          setDetail(d);
          setStatus(statusBerikut(d.status)[0] ?? d.status);
          setBalasan(d.balasan?.isi ?? "");
        } else {
          setPesanGagal(json?.error?.message ?? GAGAL);
        }
      })
      .catch(() => !batal && setPesanGagal(GAGAL));
    return () => {
      batal = true;
    };
  }, [bukaId]);

  function tutup() {
    setBukaId(null);
    if (tiketAwal) {
      router.replace("/admin/laporan");
    }
  }

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    if (!detail) {
      return;
    }
    const v = validasiStatusLaporan(detail.status, { status, balasan });
    if (v.mundur) {
      setError({ status: "Status laporan tidak bisa dikembalikan ke langkah sebelumnya." });
      return;
    }
    setError(v.fields);
    const salah = Object.keys(v.fields)[0];
    if (salah) {
      document.getElementById(salah)?.focus();
      return;
    }
    setMenyimpan(true);
    setPesanGagal(null);
    try {
      const res = await fetch(`/api/v1/admin/laporan/${detail.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status, balasan }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok) {
        tutup();
        setToast("Status laporan diperbarui");
        router.refresh();
        return;
      }
      if (json?.error?.code === "INVALID_TRANSITION") {
        setError({ status: json.error.message });
      } else {
        setError(json?.error?.fields ?? {});
        setPesanGagal(json?.error?.fields ? null : (json?.error?.message ?? GAGAL));
      }
    } catch {
      setPesanGagal(GAGAL);
    } finally {
      setMenyimpan(false);
    }
  }

  const tabs: Tab[] = ["semua", ...STATUS_LAPORAN];
  const total = laporan.length;
  const pilihan = detail ? statusBerikut(detail.status) : [];
  const butuhBalasan = status === "ditanggapi" || status === "selesai";

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative min-w-0 md:flex-1 lg:w-80 lg:flex-none">
            <label htmlFor="cari-laporan" className="sr-only">
              Cari nomor tiket atau proyek
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-text-secondary" strokeWidth={1.75} aria-hidden />
            <input
              id="cari-laporan"
              type="search"
              value={q}
              maxLength={MAKS_CARI}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nomor tiket atau proyek"
              className={cx(kelasIsian(), "pl-11")}
            />
          </div>
          <div className="relative md:shrink-0">
            <label htmlFor="saring-kategori" className="sr-only">
              Saring kategori
            </label>
            <Filter className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2" strokeWidth={1.75} aria-hidden />
            <select
              id="saring-kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value as "" | Kategori)}
              className="h-full min-h-12 w-full appearance-none rounded-md border border-border-strong bg-surface pl-11 pr-10 text-body-md font-semibold"
            >
              <option value="">Kategori</option>
              {Object.entries(KATEGORI).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2" strokeWidth={1.75} aria-hidden />
          </div>
        </div>
        <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <Segmented
            label="Saring status"
            nilai={tab}
            onPilih={setTab}
            pilihan={tabs.map((t) => ({
              nilai: t,
              label: (
                <>
                  {t === "semua" ? "Semua" : LABEL_STATUS[t]}
                  <span className="tnum hidden text-text-secondary md:inline"> {t === "semua" ? total : jumlah[t]}</span>
                </>
              ),
            }))}
          />
        </div>
      </div>

      {hasil.length === 0 ? (
        <KosongState
          judul="Belum ada laporan di tab ini."
          keterangan={`Laporan warga untuk ${desa} akan muncul di sini.`}
          aksi={
            <ButtonLink href="/admin/proyek" varian="outline" ikon={<QrCode className="size-5" strokeWidth={1.75} aria-hidden />}>
              Lihat QR papan proyek
            </ButtonLink>
          }
        />
      ) : (
        <>
          {/* 768+: tabel */}
          <div className="hidden rounded-xl bg-surface md:block">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-muted text-body-md font-semibold">
                  <th scope="col" className="rounded-tl-xl px-4 py-3">Tiket</th>
                  <th scope="col" className="px-4 py-3">Proyek & kategori</th>
                  <th scope="col" className="px-4 py-3">Pelapor</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3">Masuk</th>
                  <th scope="col" className="w-14 rounded-tr-xl">
                    <span className="sr-only">Buka</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {hasil.map((l) => (
                  <tr key={l.id} className="cursor-pointer hover:bg-surface-muted" onClick={() => buka(l.id)}>
                    <td className="tnum px-4 py-3 text-body-md font-semibold">{l.tiket}</td>
                    <td className="px-4 py-3">
                      <p className="text-body-md font-semibold">{l.proyek ?? "Tanpa proyek"}</p>
                      <p className="text-label-sm font-normal text-text-secondary">{KATEGORI[l.kategori]}</p>
                    </td>
                    <td className="px-4 py-3 text-body-md">{l.nama ?? "Anonim"}</td>
                    <td className="px-4 py-3">
                      <ChipStatus status={l.status} />
                    </td>
                    <td className="tnum px-4 py-3 text-body-md">{tanggal(l.diterimaPada)}</td>
                    <td className="pr-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          buka(l.id);
                        }}
                        className="flex size-11 items-center justify-center rounded-md hover:bg-surface"
                        aria-label={`Buka laporan ${l.tiket}`}
                      >
                        <ChevronRight className="size-5" strokeWidth={1.75} aria-hidden />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 360: kartu */}
          <ul className="flex flex-col gap-3 md:hidden">
            {hasil.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => buka(l.id)} className="flex w-full flex-col gap-1 rounded-xl bg-surface p-4 text-left">
                  <span className="flex items-center gap-2">
                    <span className="tnum flex-1 text-body-md font-semibold">{l.tiket}</span>
                    <ChipStatus status={l.status} />
                  </span>
                  <span className="text-body-lg font-semibold">{l.proyek ?? "Tanpa proyek"}</span>
                  <span className="tnum text-body-md text-text-secondary">
                    {KATEGORI[l.kategori]} · {l.nama ?? "Anonim"} · {tanggal(l.diterimaPada)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* S-12a: detail laporan (drawer) */}
      <Overlay drawer buka={bukaId !== null} onTutup={tutup} judul={detail?.tiket ?? "Detail laporan"}>
        {!detail ? (
          pesanGagal ? (
            <p role="alert" className="rounded-lg bg-error-subtle p-3 text-body-md">
              {pesanGagal}
            </p>
          ) : (
            <div className="flex animate-pulse flex-col gap-3" aria-hidden>
              <div className="h-4 w-1/2 rounded-full bg-surface-muted" />
              <div className="h-24 rounded-lg bg-surface-muted" />
            </div>
          )
        ) : (
          <form onSubmit={simpan} noValidate className="flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <ChipStatus status={detail.status} />
              <span className="tnum text-label-sm text-text-secondary">Masuk {tanggal(detail.diterimaPada)}</span>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <Info label="Proyek">
                {detail.proyekData ? (
                  <Link href={`/proyek/${detail.proyekData.id}`} className="font-semibold underline">
                    {detail.proyek}
                  </Link>
                ) : (
                  "Tanpa proyek"
                )}
              </Info>
              <Info label="Kategori">{KATEGORI[detail.kategori]}</Info>
              <Info label="Lokasi">{detail.lokasi.label ?? `${detail.lokasi.lat.toFixed(4)}, ${detail.lokasi.lng.toFixed(4)}`}</Info>
              <Info label="Pelapor">
                {detail.nama ?? "Anonim"}
                {detail.whatsapp && (
                  <span className="tnum block text-text-secondary">{detail.whatsapp}</span>
                )}
              </Info>
            </dl>
            {detail.proyekData && (
              <p className="tnum rounded-lg bg-surface-muted p-3 text-body-md">
                Dana terpakai {detail.proyekData.danaTerpakai}% · fisik {detail.proyekData.progres}% · target {tanggal(detail.proyekData.targetSelesai)}
              </p>
            )}
            <p className="whitespace-pre-line text-body-md">{detail.keterangan}</p>
            {detail.foto.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {detail.foto.map((src, i) => (
                  <a key={src} href={src} target="_blank" rel="noreferrer" className="block aspect-square overflow-hidden rounded-lg bg-surface-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element -- signed URL Storage, berubah tiap buka */}
                    <img src={src} alt={`Foto laporan ${i + 1}`} className="size-full object-cover" />
                  </a>
                ))}
              </div>
            )}
            {pilihan.length === 0 ? (
              <div className="flex flex-col gap-1 rounded-lg bg-success-subtle p-3 text-body-md">
                <p className="font-semibold">Laporan sudah selesai.</p>
                {detail.balasan && <p className="whitespace-pre-line">{detail.balasan.isi}</p>}
              </div>
            ) : (
              <>
                <Select
                  id="status"
                  label="Ubah status"
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                    setError({});
                  }}
                  opsi={pilihan.map((s) => ({ value: s, label: LABEL_STATUS[s] }))}
                  hint={`Sekarang ${LABEL_STATUS[detail.status]}. Status hanya bisa maju.`}
                  error={error.status}
                />
                <Textarea
                  id="balasan"
                  label={butuhBalasan ? "Balasan untuk pelapor" : "Balasan untuk pelapor (opsional)"}
                  rows={5}
                  maxLength={MAKS_BALASAN}
                  value={balasan}
                  onChange={(e) => {
                    setBalasan(e.target.value);
                    setError((s) => ({ ...s, balasan: "" }));
                  }}
                  hint="Tampil di halaman lacak tiket pelapor. 10–1000 karakter."
                  error={error.balasan || undefined}
                />
                {pesanGagal && (
                  <p role="alert" className="rounded-lg bg-error-subtle p-3 text-body-md">
                    {pesanGagal}
                  </p>
                )}
                <div className="sticky -bottom-6 -mx-6 -mb-6 flex justify-end gap-3 border-t border-border bg-surface px-6 py-4">
                  <Button type="button" varian="outline" onClick={tutup}>
                    Batal
                  </Button>
                  <Button type="submit" memuat={menyimpan} disabled={menyimpan} ikon={<Send className="size-5" strokeWidth={1.75} aria-hidden />}>
                    {balasan.trim() ? "Simpan & kirim balasan" : "Simpan status"}
                  </Button>
                </div>
              </>
            )}
          </form>
        )}
      </Overlay>

      {toast && <Toast pesan={toast} onHilang={hilangkanToast} />}
    </>
  );
}
