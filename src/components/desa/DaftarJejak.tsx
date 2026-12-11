"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { KosongState } from "@/components/ui/Feedback";
import { Segmented } from "@/components/ui/Segmented";
import { kelasIsian } from "@/components/ui/Field";
import { JENIS_JEJAK, labelSelisih, nilaiJejak, type JenisJejak } from "@/lib/jejak";
import { MAKS_CARI } from "@/lib/proyek";
import { tanggal } from "@/lib/format";
import type { ItemJejak } from "@/server/services/jejak";

type Meta = { page: number; limit: number; total: number; sejak: string | null };
const LABEL: Record<JenisJejak, string> = { semua: "Semua", anggaran: "Anggaran", proyek: "Proyek", laporan: "Laporan" };

const bulan = (w: string) => new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(w));
const waktu = (w: string) => `${tanggal(w)} · ${new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }).format(new Date(w)).replace(":", ".")}`;

/** Daftar jejak per bulan (SCR-07): cari + tab jenis + Muat lebih banyak, data dari API-07. */
export function DaftarJejak({ slug, awal, meta: metaAwal }: { slug: string; awal: ItemJejak[]; meta: Meta }) {
  const [jenis, setJenis] = useState<JenisJejak>("semua");
  const [q, setQ] = useState("");
  const [item, setItem] = useState(awal);
  const [meta, setMeta] = useState(metaAwal);
  const [muat, setMuat] = useState(false);
  const [gagal, setGagal] = useState(false);
  const pertama = useRef(true);

  async function ambil(page: number, ganti: boolean, j = jenis, kata = q) {
    setMuat(true);
    setGagal(false);
    try {
      const sp = new URLSearchParams({ jenis: j, page: String(page), limit: String(meta.limit) });
      if (kata.trim()) {
        sp.set("q", kata.trim());
      }
      const r = await fetch(`/api/v1/desa/${slug}/jejak?${sp}`);
      if (!r.ok) {
        throw new Error();
      }
      const b = (await r.json()) as { data: ItemJejak[]; meta: Meta };
      setItem((lama) => (ganti ? b.data : [...lama, ...b.data]));
      setMeta(b.meta);
    } catch {
      setGagal(true);
    } finally {
      setMuat(false);
    }
  }

  // ganti jenis atau kata cari → ambil ulang dari halaman 1 (cari ditunda 300 ms)
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false;
      return;
    }
    const t = setTimeout(() => ambil(1, true), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jenis, q]);

  const grup = item.reduce<{ bulan: string; isi: ItemJejak[] }[]>((a, x) => {
    const b = bulan(x.waktu);
    (a.at(-1)?.bulan === b ? a.at(-1)! : a[a.push({ bulan: b, isi: [] }) - 1]).isi.push(x);
    return a;
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Cari proyek atau nama perangkat</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <input type="search" value={q} maxLength={MAKS_CARI} onChange={(e) => setQ(e.target.value)} placeholder="Cari proyek atau nama perangkat" className={`${kelasIsian()} pl-11`} />
        </label>
        <div className="overflow-x-auto">
          <Segmented label="Jenis catatan" nilai={jenis} onPilih={setJenis} pilihan={JENIS_JEJAK.map((j) => ({ nilai: j, label: LABEL[j] }))} />
        </div>
      </div>

      <div aria-live="polite" className="flex flex-col gap-6">
        {grup.length === 0 && !muat ? (
          <KosongState judul="Belum ada perubahan tercatat." keterangan={q || jenis !== "semua" ? "Coba ganti kata cari atau jenis catatan." : undefined} />
        ) : (
          grup.map((g) => (
            <section key={g.bulan} aria-label={g.bulan} className="flex flex-col gap-3">
              <h2 className="text-label-sm font-semibold uppercase text-text-secondary">{g.bulan}</h2>
              <ul className="flex flex-col gap-3">
                {g.isi.map((x) => (
                  <BarisJejak key={x.id} x={x} />
                ))}
              </ul>
            </section>
          ))
        )}
      </div>

      {gagal && (
        <p role="alert" className="rounded-md bg-error-subtle px-4 py-3 text-body-md">
          Ada gangguan. Coba lagi sebentar lagi.
        </p>
      )}
      <div className="flex flex-col items-center gap-3">
        <p className="tnum text-body-md text-text-secondary">
          Menampilkan {item.length} dari {meta.total} catatan{meta.sejak ? ` · data sejak ${tanggal(meta.sejak)}` : ""}
        </p>
        {item.length < meta.total && (
          <Button varian="outline" disabled={muat} onClick={() => ambil(meta.page + 1, false)}>
            {muat ? "Memuat…" : "Muat lebih banyak"}
          </Button>
        )}
      </div>
    </div>
  );
}

function BarisJejak({ x }: { x: ItemJejak }) {
  const sel = labelSelisih(x.satuan, x.selisih);
  const nama = x.tautan ? (
    <Link href={x.tautan} className="font-semibold underline-offset-2 hover:underline">
      {x.objek.nama}
    </Link>
  ) : (
    <span className="font-semibold">{x.objek.nama}</span>
  );
  return (
    <li className="flex flex-col gap-2 rounded-xl bg-surface p-4 md:flex-row md:items-center md:gap-6 md:p-5">
      <div className="min-w-0 flex-1">
        <p className="text-body-md">
          <span className="font-semibold">{x.pelaku}</span> <span className="text-text-secondary">({x.jabatan})</span> {x.aksi}
        </p>
        <p className="flex flex-wrap items-center gap-2 text-body-md">
          {nama}
          {x.objek.alarm && (
            <span className="inline-flex items-center gap-1 rounded-full bg-error-subtle px-2 py-0.5 text-label-sm">
              <TriangleAlert className="size-3.5 text-error" strokeWidth={1.75} aria-hidden />
              Alarm
            </span>
          )}
        </p>
      </div>
      <p className="tnum flex flex-wrap items-center gap-x-2 text-body-md">
        <span className="text-text-secondary">{nilaiJejak(x.satuan, x.nilaiLama)}</span>
        <ArrowRight className="size-4 text-text-secondary" strokeWidth={1.75} aria-label="menjadi" />
        <span className="font-semibold">{nilaiJejak(x.satuan, x.nilaiBaru)}</span>
        {sel && <span className="rounded-full bg-secondary-subtle px-2 py-0.5 text-label-sm font-semibold">{sel}</span>}
      </p>
      <p className="tnum text-label-sm font-normal text-text-secondary md:w-40 md:text-right">{waktu(x.waktu)}</p>
    </li>
  );
}
