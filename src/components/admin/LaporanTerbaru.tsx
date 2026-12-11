"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { ChipStatus } from "@/components/ui/ChipStatus";
import { cx } from "@/lib/cx";
import type { BarisLaporanAdmin } from "@/server/repositories/admin";

const MAKS = 3;

/** Kartu daftar "Laporan terbaru": tab Semua / Baru (status diterima), 3 teratas. */
export function LaporanTerbaru({ laporan }: { laporan: BarisLaporanAdmin[] }) {
  const [tab, setTab] = useState<"semua" | "baru">("semua");
  const daftar = (tab === "baru" ? laporan.filter((l) => l.status === "diterima") : laporan).slice(0, MAKS);
  return (
    <section className="flex flex-col gap-4 rounded-xl bg-surface p-4 md:p-6" aria-labelledby="judul-laporan-terbaru">
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <h2 id="judul-laporan-terbaru" className="flex-1 text-h3">
          Laporan terbaru
        </h2>
        <div role="group" aria-label="Saring laporan" className="flex gap-1.5">
          {(["semua", "baru"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={cx("min-h-11 rounded-full px-3.5 py-1.5 text-body-md", tab === t ? "bg-primary text-on-primary" : "border border-border hover:bg-surface-muted")}
            >
              {t === "semua" ? "Semua" : "Baru"}
            </button>
          ))}
        </div>
      </div>
      {daftar.length === 0 ? (
        <p className="py-4 text-center text-body-md text-text-secondary">{tab === "baru" ? "Belum ada laporan baru." : "Belum ada laporan."}</p>
      ) : (
        <>
          <div className="flex text-body-md text-text-secondary" aria-hidden>
            <span className="flex flex-1 items-center gap-1.5">
              <UserRound className="size-4 text-secondary" strokeWidth={1.75} />
              Pelapor
            </span>
            <span className="flex w-32 items-center gap-1.5">
              <CircleCheck className="size-4 text-secondary" strokeWidth={1.75} />
              Status
            </span>
          </div>
          <ul className="flex flex-col divide-y divide-border">
            {daftar.map((l) => (
              <li key={l.tiket}>
                <Link href={`/admin/laporan?tiket=${l.tiket}`} className="flex items-center gap-3 py-3 hover:bg-surface-muted">
                  <Avatar nama={l.nama} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body-md font-semibold">{l.nama ?? "Anonim"}</span>
                    <span className="line-clamp-2 text-label-sm font-normal text-text-secondary">{l.proyek ?? l.tiket}</span>
                  </span>
                  <span className="w-32 shrink-0">
                    <ChipStatus status={l.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
