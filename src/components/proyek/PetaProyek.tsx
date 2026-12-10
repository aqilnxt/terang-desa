"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { LayerGroup, Map as PetaLeaflet } from "leaflet";
import { kelompok } from "@/lib/proyek";
import { rupiahPendek } from "@/lib/format";
import type { ProyekKartu } from "@/server/services/portal";

/** Ikon lucide triangle-alert untuk pin Alarm. */
const SEGITIGA =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>';

const PIN = {
  alarm: { ukuran: 36, kelas: "bg-error text-on-error", html: SEGITIGA, label: "Alarm" },
  berjalan: { ukuran: 18, kelas: "bg-primary", html: "", label: "Berjalan" },
  selesai: { ukuran: 18, kelas: "bg-success", html: "", label: "Selesai" },
};

/** Isi popup dibangun dengan textContent: nama proyek berasal dari data, bukan HTML. */
function isiPopup(p: ProyekKartu) {
  const el = document.createElement("div");
  el.className = "flex flex-col items-start gap-2";
  const chip = document.createElement("span");
  const k = kelompok(p);
  chip.className = `rounded-full px-2.5 py-1 text-label-sm ${k === "alarm" ? "bg-error-subtle" : k === "selesai" ? "bg-success-subtle" : "bg-primary-subtle"}`;
  chip.textContent = PIN[k].label;
  const nama = document.createElement("p");
  nama.className = "text-body-md font-semibold text-text-primary";
  nama.textContent = p.nama;
  const meta = document.createElement("p");
  meta.className = "tnum text-body-md text-text-secondary";
  meta.textContent = `Dana ${p.danaTerpakai}% · fisik ${p.progres}% · ${rupiahPendek(p.anggaran)}`;
  const tautan = document.createElement("a");
  tautan.href = `/proyek/${p.id}`;
  tautan.className = "text-body-md font-semibold text-secondary-text";
  tautan.textContent = "Lihat detail →";
  el.append(chip, nama, meta, tautan);
  return el;
}

/** Peta proyek (FR-05): pin per status di OpenStreetMap, legenda, popup ringkas. Proyek tanpa titik tidak dipasang pin. */
export function PetaProyek({ proyek }: { proyek: ProyekKartu[] }) {
  const wadah = useRef<HTMLDivElement>(null);
  const peta = useRef<{ map: PetaLeaflet; pin: LayerGroup; L: typeof import("leaflet") } | null>(null);
  const [siap, setSiap] = useState(false);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    let batal = false;
    let amati: ResizeObserver | undefined;
    import("leaflet").then((L) => {
      if (batal || !wadah.current) {
        return;
      }
      const map = L.map(wadah.current, { scrollWheelZoom: false, zoomControl: false });
      // pojok kiri atas milik legenda
      L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      })
        .on("tileerror", () => setGagal(true))
        .addTo(map);
      // shortcut: titik awal = wilayah seed, sebelum fitBounds; desa tanpa pin tetap di sini. Pakai lat/lng desa bila ada desa lain
      map.setView([-7.05, 110.44], 14);
      // peta di tab tersembunyi (360/768) baru punya ukuran saat ditampilkan
      amati = new ResizeObserver(() => map.invalidateSize());
      amati.observe(wadah.current);
      peta.current = { map, pin: L.layerGroup().addTo(map), L };
      setSiap(true);
    });
    return () => {
      batal = true;
      amati?.disconnect();
      peta.current?.map.remove();
      peta.current = null;
    };
  }, []);

  useEffect(() => {
    const p = peta.current;
    if (!siap || !p) {
      return;
    }
    p.pin.clearLayers();
    const bertitik = proyek.filter((x) => x.lat !== null && x.lng !== null);
    for (const x of bertitik) {
      const gaya = PIN[kelompok(x)];
      p.L.marker([x.lat!, x.lng!], {
        title: `${x.nama} (${gaya.label})`,
        zIndexOffset: gaya.ukuran > 18 ? 1000 : 0,
        icon: p.L.divIcon({
          className: "",
          iconSize: [gaya.ukuran, gaya.ukuran],
          html: `<span class="flex size-full items-center justify-center rounded-full border-2 border-surface shadow-sm ${gaya.kelas}">${gaya.html}</span>`,
        }),
      })
        .bindPopup(() => isiPopup(x), { closeButton: false, className: "popup-proyek", offset: [0, -gaya.ukuran / 2] })
        .addTo(p.pin);
    }
    if (bertitik.length > 0) {
      p.map.fitBounds(
        p.L.latLngBounds(bertitik.map((x) => [x.lat!, x.lng!])),
        { padding: [56, 56], maxZoom: 16 },
      );
    }
  }, [proyek, siap]);

  return (
    <div className="relative isolate size-full overflow-hidden rounded-xl bg-surface-muted">
      <div ref={wadah} className="size-full" />
      <ul className="absolute left-3 top-3 z-1000 flex gap-3 rounded-md bg-surface px-3 py-2 shadow-sm" aria-label="Legenda peta">
        {Object.values(PIN).map((g) => (
          <li key={g.label} className="flex items-center gap-1.5 text-label-sm font-normal">
            <span className={`size-2.5 rounded-full ${g.kelas.split(" ")[0]}`} aria-hidden />
            {g.label}
          </li>
        ))}
      </ul>
      {gagal && (
        <p role="status" className="absolute inset-x-3 bottom-3 z-1000 rounded-md bg-surface px-3 py-2 text-body-md shadow-sm">
          Peta belum bisa dimuat. Daftar proyek tetap bisa dipakai.
        </p>
      )}
    </div>
  );
}
