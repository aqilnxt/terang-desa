"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type Banner = { judul: string; isi?: string };

/** Form masuk (S-08, gagal S-08a): satu banner tanpa error per isian (FR-09 Behavior 1). */
export function FormMasuk() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [banner, setBanner] = useState<Banner | null>(null);
  const [mengirim, setMengirim] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  async function kirim(e: React.FormEvent) {
    e.preventDefault();
    setMengirim(true);
    try {
      const res = await fetch("/api/v1/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, password: sandi }) });
      const json = await res.json();
      if (res.ok) {
        router.replace(json.data.tujuan);
        return;
      }
      const code = json.error?.code;
      setBanner(
        code === "INVALID_CREDENTIALS" || code === "VALIDATION_ERROR"
          ? { judul: "Email atau kata sandi salah", isi: "Periksa lagi, lalu coba masuk. Setelah 5 kali gagal, akun dikunci 15 menit." }
          : { judul: json.error?.message ?? "Ada gangguan. Coba lagi sebentar lagi." },
      );
      requestAnimationFrame(() => bannerRef.current?.focus());
    } catch {
      setBanner({ judul: "Ada gangguan. Coba lagi sebentar lagi." });
    } finally {
      setMengirim(false);
    }
  }

  return (
    <form onSubmit={kirim} className="flex flex-col gap-6">
      {banner && (
        <div ref={bannerRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-lg bg-error-subtle p-4 outline-none">
          <CircleAlert className="size-5 shrink-0 text-error" strokeWidth={1.75} aria-hidden />
          <div>
            <p className="text-body-md font-semibold">{banner.judul}</p>
            {banner.isi && <p className="text-body-md">{banner.isi}</p>}
          </div>
        </div>
      )}
      <Input id="email" label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} hint="Email yang didaftarkan admin kecamatan." />
      <Input id="sandi" label="Kata sandi" type="password" autoComplete="current-password" required minLength={8} maxLength={72} value={sandi} onChange={(e) => setSandi(e.target.value)} hint="Minimal 8 karakter." />
      <Button type="submit" penuh memuat={mengirim} disabled={mengirim}>
        {mengirim ? "Memeriksa…" : "Masuk"}
      </Button>
      <p className="text-center text-label-sm font-normal text-text-secondary">Lupa kata sandi? Hubungi pendamping desa di kecamatan.</p>
    </form>
  );
}
