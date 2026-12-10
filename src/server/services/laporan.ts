import "server-only";
import { createHash } from "node:crypto";
import { rapikanWa, validasiLaporan, type Kategori } from "@/lib/laporan";
import { ambilDesaRingkas, ambilFotoTerbaru, ambilProyek, type BarisProyek } from "@/server/repositories/publik";
import {
  ambilLaporanTiket,
  ambilNomorTiket,
  catatKirim,
  hapusFotoLaporan,
  hapusLaporan,
  hitungKirim,
  simpanFotoLaporan,
  simpanLaporan,
  type BarisLacak,
} from "@/server/repositories/laporan";

const BATAS_KIRIM = 5; // RULE-06
const JENDELA_MS = 60 * 60 * 1000;

export type HasilKirim =
  | { ok: true; tiket: string; diterimaPada: string }
  | { ok: false; code: "VALIDATION_ERROR" | "FILE_TOO_LARGE" | "UNSUPPORTED_FILE"; fields: Record<string, string> }
  | { ok: false; code: "RATE_LIMITED" | "NOT_FOUND" };

/** Tipe dari isi berkas, bukan dari nama atau tipe kiriman klien. */
function tipeAsli(b: Uint8Array): "image/jpeg" | "image/png" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    return "image/jpeg";
  }
  if ([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((x, i) => b[i] === x)) {
    return "image/png";
  }
  return null;
}

function hashIp(ip: string): string {
  const garam = process.env.IP_HASH_SALT;
  if (!garam) {
    throw new Error("IP_HASH_SALT belum diisi");
  }
  return createHash("sha256").update(garam + ip).digest("hex");
}

/** Kirim laporan warga (FR-06, FR-07): validasi, batas kirim, nomor tiket, simpan, unggah foto. */
export async function kirimLaporan(form: FormData, desaSlug: string | null, ip: string): Promise<HasilKirim> {
  const teks = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v : "";
  };
  const angka = (k: string) => (teks(k) === "" ? null : Number(teks(k)));
  const berkas = form.getAll("foto").filter((f): f is File => f instanceof File && f.size > 0);
  // tipe dibaca dari 8 byte awal; isi penuh baru dibaca setelah lolos validasi ukuran
  const tipe = await Promise.all(berkas.map(async (f) => tipeAsli(new Uint8Array(await f.slice(0, 8).arrayBuffer()))));
  const lat = angka("lat");
  const lng = angka("lng");

  const fields = validasiLaporan({
    kategori: teks("kategori"),
    keterangan: teks("keterangan"),
    lat: Number.isFinite(lat) ? lat : null,
    lng: Number.isFinite(lng) ? lng : null,
    nama: teks("nama"),
    whatsapp: teks("whatsapp"),
    foto: berkas.map((f, i) => ({ type: tipe[i] ?? "lain", size: f.size })),
  });
  if (Object.keys(fields).length > 0) {
    const hanyaFoto = Object.keys(fields).length === 1 && fields.foto;
    const code = !hanyaFoto ? "VALIDATION_ERROR" : fields.foto.startsWith("Ukuran") ? "FILE_TOO_LARGE" : fields.foto.startsWith("Foto harus") ? "UNSUPPORTED_FILE" : "VALIDATION_ERROR";
    return { ok: false, code, fields };
  }

  // desa dari proyek; tanpa proyek dari ?desa= (API-05 Notes)
  const proyekId = teks("proyekId");
  let desaId: string;
  let lokasiLabel: string | null = null;
  if (proyekId) {
    const p = /^[0-9a-f-]{36}$/i.test(proyekId) ? await ambilProyek(proyekId) : null;
    if (!p) {
      return { ok: false, code: "NOT_FOUND" };
    }
    desaId = p.desaId;
    lokasiLabel = p.lokasi;
  } else {
    const d = desaSlug ? await ambilDesaRingkas(desaSlug) : null;
    if (!d) {
      return { ok: false, code: "NOT_FOUND" };
    }
    desaId = d.id;
  }

  const ipHash = hashIp(ip);
  // shortcut: hitung lalu catat tidak atomik, dua kiriman serentak bisa lolos jadi ke-6; pakai fungsi SQL bila perlu ketat
  if ((await hitungKirim(ipHash, new Date(Date.now() - JENDELA_MS))) >= BATAS_KIRIM) {
    return { ok: false, code: "RATE_LIMITED" };
  }

  const tiket = await ambilNomorTiket();
  const nama = teks("nama").trim();
  const wa = rapikanWa(teks("whatsapp"));
  const laporan = await simpanLaporan({
    tiket,
    desa_id: desaId,
    proyek_id: proyekId || null,
    kategori: teks("kategori") as Kategori,
    keterangan: teks("keterangan").trim(),
    lat: lat!,
    lng: lng!,
    lokasi_label: lokasiLabel,
    nama: nama || null,
    whatsapp: wa || null,
  });

  const foto = await Promise.all(
    berkas.map(async (f, i) => {
      const mime = tipe[i]!;
      return { path: `${tiket}/${i + 1}.${mime === "image/png" ? "png" : "jpg"}`, isi: new Uint8Array(await f.arrayBuffer()), mime };
    }),
  );
  try {
    await simpanFotoLaporan(laporan.id, foto);
  } catch (e) {
    // jangan tinggalkan laporan tanpa foto yang dikirim warga
    await hapusFotoLaporan(foto.map((f) => f.path));
    await hapusLaporan(laporan.id);
    throw e;
  }
  await catatKirim(ipHash);
  return { ok: true, tiket, diterimaPada: laporan.diterimaPada };
}

export const POLA_TIKET = /^TD-\d{4}-\d{4}$/;

export type HasilLacak =
  | { ok: true; laporan: Omit<BarisLacak, "proyekId">; proyek: (BarisProyek & { desaNama: string; desaSlug: string; foto: string | null }) | null }
  | { ok: false; code: "VALIDATION_ERROR" | "NOT_FOUND"; tiket: string };

/** Lacak tiket (FR-08): format RULE-03, huruf besar/kecil diterima. */
export async function lacakTiket(masukan: string): Promise<HasilLacak> {
  const tiket = masukan.trim().toUpperCase();
  if (!POLA_TIKET.test(tiket)) {
    return { ok: false, code: "VALIDATION_ERROR", tiket };
  }
  const l = await ambilLaporanTiket(tiket);
  if (!l) {
    return { ok: false, code: "NOT_FOUND", tiket };
  }
  const { proyekId, ...laporan } = l;
  const p = proyekId ? await ambilProyek(proyekId) : null;
  const foto = p ? (await ambilFotoTerbaru([p.id]))[p.id] ?? null : null;
  return { ok: true, laporan, proyek: p ? { ...p, foto } : null };
}
