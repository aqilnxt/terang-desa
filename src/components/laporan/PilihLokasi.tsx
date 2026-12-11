"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { Map as PetaLeaflet, Marker } from "leaflet";
import { CircleAlert, MapPin, Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

type Titik = { lat: number; lng: number };

const IKON_PIN =
  '<svg viewBox="0 0 24 24" width="32" height="32" fill="#ffffff" stroke="#1a1c1f" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>';

/** Pilih lokasi (State Kosong/Terpilih): peta kecil, pin bisa dipindah setelah "Ubah titik". */
export function PilihLokasi({
  titik,
  label,
  onUbah,
  error,
  judul = "Lokasi kejadian",
  pusat,
}: {
  titik: Titik | null;
  label: string | null;
  onUbah: (t: Titik) => void;
  error?: string;
  judul?: string;
  /** Pusat peta saat belum ada titik. */
  pusat?: Titik | null;
}) {
  const wadah = useRef<HTMLDivElement>(null);
  const peta = useRef<{ map: PetaLeaflet; pin: Marker } | null>(null);
  const [ubah, setUbah] = useState(false);
  const ubahRef = useRef(onUbah);
  useEffect(() => {
    ubahRef.current = onUbah;
  });
  const awal = useRef(titik ?? pusat ?? null);

  useEffect(() => {
    let batal = false;
    import("leaflet").then((L) => {
      if (batal || !wadah.current) {
        return;
      }
      const t = awal.current ?? { lat: -7.05, lng: 110.44 };
      const map = L.map(wadah.current, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, keyboard: false }).setView(
        [t.lat, t.lng],
        16,
      );
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const pin = L.marker([t.lat, t.lng], {
        keyboard: false,
        icon: L.divIcon({ className: "", html: IKON_PIN, iconSize: [32, 32], iconAnchor: [16, 30] }),
      }).addTo(map);
      pin.on("dragend", () => ubahRef.current(pin.getLatLng()));
      map.on("click", (e) => {
        if (pin.dragging?.enabled()) {
          pin.setLatLng(e.latlng);
          ubahRef.current(e.latlng);
        }
      });
      peta.current = { map, pin };
    });
    return () => {
      batal = true;
      peta.current?.map.remove();
      peta.current = null;
    };
  }, []);

  // titik berubah dari luar (ganti proyek): pindahkan pin
  useEffect(() => {
    if (titik && peta.current) {
      peta.current.pin.setLatLng([titik.lat, titik.lng]);
      peta.current.map.panTo([titik.lat, titik.lng]);
    }
  }, [titik]);

  useEffect(() => {
    const p = peta.current;
    if (!p) {
      return;
    }
    const h = [p.map.dragging, p.map.scrollWheelZoom, p.map.touchZoom, p.pin.dragging];
    h.forEach((x) => (ubah ? x?.enable() : x?.disable()));
  }, [ubah]);

  return (
    <div className="flex flex-col gap-2">
      <p id="lokasi-label" className="text-body-md font-semibold">
        {judul}
      </p>
      {/* kelas dinamis di pembungkus: Leaflet menambah kelas sendiri ke div peta, jangan ditimpa React */}
      <div className={cx("isolate overflow-hidden rounded-lg border", error ? "border-error" : "border-border", ubah && "cursor-crosshair")}>
        <div ref={wadah} className="h-44" role="img" aria-labelledby="lokasi-label" aria-describedby="lokasi-pesan" />
      </div>
      <p className="flex items-center gap-1.5 text-label-sm font-normal text-text-secondary">
        <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
        {titik ? `${label ? `${label} · ` : ""}${titik.lat.toFixed(4)}, ${titik.lng.toFixed(4)}` : "Belum ada titik"}
      </p>
      {ubah && <p className="text-label-sm font-normal text-text-secondary">Ketuk peta atau geser pin ke titik kejadian.</p>}
      <p id="lokasi-pesan" className={cx("flex items-center gap-1.5 text-label-sm text-error-text", !error && "sr-only")}>
        {error && <CircleAlert className="size-4 shrink-0 text-error" strokeWidth={1.75} aria-hidden />}
        {error}
      </p>
      <div>
        <Button type="button" varian="ghost" ukuran="sm" onClick={() => setUbah((v) => !v)} ikon={<Pencil className="size-4" strokeWidth={1.75} aria-hidden />}>
          {ubah ? "Selesai" : "Ubah titik"}
        </Button>
      </div>
    </div>
  );
}
