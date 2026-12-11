"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { Map as PetaLeaflet } from "leaflet";
import type { DesaWilayah } from "@/server/services/pengawas";

const TINGKAT = {
  tinggi: { kelas: "bg-success text-on-success", label: "Tinggi" },
  sedang: { kelas: "bg-secondary text-on-secondary", label: "Sedang" },
  rendah: { kelas: "bg-error text-on-error", label: "Rendah" },
};

/** Peta kecamatan (SCR-13): satu pin per desa, warna = tingkat skor, inisial + skor tertulis di pin (bukan warna saja). */
export function PetaDesa({ desa }: { desa: DesaWilayah[] }) {
  const wadah = useRef<HTMLDivElement>(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    let batal = false;
    let amati: ResizeObserver | undefined;
    let map: PetaLeaflet | undefined;
    import("leaflet").then((L) => {
      if (batal || !wadah.current) {
        return;
      }
      map = L.map(wadah.current, { scrollWheelZoom: false });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      })
        .on("tileerror", () => setGagal(true))
        .addTo(map);
      const bertitik = desa.filter((d) => d.lat !== null && d.lng !== null);
      for (const d of bertitik) {
        const t = TINGKAT[d.tingkat];
        const isi = document.createElement("a");
        isi.href = `/desa/${d.slug}`;
        isi.className = "text-body-md font-semibold text-secondary-text";
        isi.textContent = `Lihat Desa ${d.nama} →`;
        L.marker([d.lat!, d.lng!], {
          title: `Desa ${d.nama}, skor ${d.skor} (${t.label})`,
          icon: L.divIcon({
            className: "",
            iconSize: [44, 44],
            html: `<span class="tnum flex size-full flex-col items-center justify-center rounded-full border-2 border-surface text-label-sm font-semibold leading-none shadow-sm ${t.kelas}"><span>${d.inisial}</span><span>${d.skor}</span></span>`,
          }),
        })
          .bindPopup(isi, { closeButton: false })
          .addTo(map);
      }
      map.setView([-7.05, 110.44], 13);
      if (bertitik.length > 0) {
        map.fitBounds(L.latLngBounds(bertitik.map((d) => [d.lat!, d.lng!])), { padding: [56, 56], maxZoom: 15 });
      }
      amati = new ResizeObserver(() => map?.invalidateSize());
      amati.observe(wadah.current);
    });
    return () => {
      batal = true;
      amati?.disconnect();
      map?.remove();
    };
  }, [desa]);

  return (
    <div className="relative isolate size-full min-h-72 overflow-hidden rounded-xl bg-surface-muted">
      <div ref={wadah} className="size-full min-h-72" />
      <ul className="absolute left-3 top-3 z-1000 flex gap-3 rounded-md bg-surface px-3 py-2 shadow-sm" aria-label="Legenda skor">
        {Object.values(TINGKAT).map((g) => (
          <li key={g.label} className="flex items-center gap-1.5 text-label-sm font-normal">
            <span className={`size-2.5 rounded-full ${g.kelas.split(" ")[0]}`} aria-hidden />
            Skor {g.label}
          </li>
        ))}
      </ul>
      {gagal && (
        <p role="status" className="absolute inset-x-3 bottom-3 z-1000 rounded-md bg-surface px-3 py-2 text-body-md shadow-sm">
          Peta belum bisa dimuat. Peringkat desa di samping tetap bisa dipakai.
        </p>
      )}
    </div>
  );
}
