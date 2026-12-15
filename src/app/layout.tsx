import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Terang Desa",
  description: "Uang desa, terang untuk warga. Transparansi Dana Desa untuk warga, perangkat desa, dan pengawas.",
  // profil demo (launch.md §0): dibuka lewat tautan, tidak untuk diindeks
  robots: { index: false, follow: false },
  openGraph: { title: "Terang Desa", description: "Uang desa, terang untuk warga.", siteName: "Terang Desa", locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image", title: "Terang Desa", description: "Uang desa, terang untuk warga." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
