"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { List, Map as IkonPeta, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { KosongState } from "@/components/ui/Feedback";
import { FilterStatus } from "@/components/ui/FilterStatus";
import { Segmented } from "@/components/ui/Segmented";
import { kelasIsian } from "@/components/ui/Field";
import { KartuProyek } from "@/components/proyek/KartuProyek";
import { cx } from "@/lib/cx";
import { MAKS_CARI, saringProyek, type FilterStatus as Status } from "@/lib/proyek";
import type { ProyekKartu } from "@/server/services/portal";

// Leaflet butuh window: dimuat hanya di browser
const PetaProyek = dynamic(() => import("./PetaProyek").then((m) => m.PetaProyek), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse rounded-xl bg-surface-muted" />,
});

type Tampilan = "daftar" | "peta";

/** Toolbar cari + Filter status, daftar Kartu proyek, dan peta (sticky di 1024+, tab Daftar/Peta di 360/768). */
export function DaftarProyek({ proyek, jumlah }: { proyek: ProyekKartu[]; jumlah: Record<Status, number> }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<Status>("semua");
  const [tampilan, setTampilan] = useState<Tampilan>("daftar");
  const hasil = useMemo(() => saringProyek(proyek, q, status), [proyek, q, status]);
  const filter = <FilterStatus nilai={status} jumlah={jumlah} onPilih={setStatus} />;

  return (
    <>
      <div className="flex flex-col items-start gap-3 md:flex-row md:items-center lg:gap-4">
        <div className="relative w-full md:flex-1">
          <label htmlFor="cari-proyek" className="sr-only">
            Cari nama proyek atau lokasi
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-text-secondary" strokeWidth={1.75} aria-hidden />
          <input
            id="cari-proyek"
            type="search"
            value={q}
            maxLength={MAKS_CARI}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama proyek atau lokasi"
            className={cx(kelasIsian(), "pl-11")}
          />
        </div>
        <div className="lg:hidden">
          <Segmented
            label="Tampilan"
            nilai={tampilan}
            onPilih={setTampilan}
            pilihan={[
              { nilai: "daftar", label: "Daftar", ikon: <List className="size-4" strokeWidth={1.75} aria-hidden /> },
              { nilai: "peta", label: "Peta", ikon: <IkonPeta className="size-4" strokeWidth={1.75} aria-hidden /> },
            ]}
          />
        </div>
        <div className="hidden lg:block">{filter}</div>
      </div>
      {/* 360/768: baris filter sendiri, bisa digeser */}
      <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:hidden">{filter}</div>

      <div className="flex items-start gap-6">
        <div className={cx("flex-1", tampilan === "peta" && "hidden lg:block")}>
          {hasil.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3">
              {hasil.map((p) => (
                <KartuProyek key={p.id} proyek={p} />
              ))}
            </div>
          ) : (
            <KosongState
              judul="Tidak ada proyek yang cocok"
              aksi={
                <Button
                  varian="outline"
                  onClick={() => {
                    setQ("");
                    setStatus("semua");
                  }}
                >
                  Hapus filter
                </Button>
              }
            />
          )}
        </div>
        <div
          className={cx(
            "h-120 w-full lg:sticky lg:top-22 lg:h-[calc(100svh-7rem)] lg:w-100 lg:shrink-0 xl:w-120 2xl:w-100",
            tampilan === "daftar" && "hidden lg:block",
          )}
        >
          <PetaProyek proyek={hasil} />
        </div>
      </div>
    </>
  );
}
