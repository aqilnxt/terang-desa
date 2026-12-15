import { ImageResponse } from "next/og";

export const alt = "Terang Desa: uang desa, terang untuk warga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar pratinjau tautan (LCH-18), 1200×630. Warna dari token globals.css. */
export default function Gambar() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#f1f2f4", color: "#1a1c1f" }}>
        <div style={{ display: "flex", width: 96, height: 96, borderRadius: 48, background: "#f97d37", marginBottom: 40 }} />
        <div style={{ fontSize: 96, fontWeight: 700 }}>Terang Desa</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#5e636d" }}>Uang desa, terang untuk warga.</div>
      </div>
    ),
    size,
  );
}
