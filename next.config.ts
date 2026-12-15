import type { NextConfig } from "next";

// Foto proyek disajikan dari Supabase Storage (lokal 127.0.0.1:553xx, cloud *.supabase.co)
const storage = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:55321");

// SEC-08. shortcut: script/style 'unsafe-inline' karena Next menyisipkan skrip inline tanpa nonce; naikkan ke CSP bernonce bila ada waktu
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${storage.origin} https://tile.openstreetmap.org`,
  `connect-src 'self' ${storage.origin}`,
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
  // AGENTS.md milik project; jangan biarkan `next dev` menyisipkan blok sendiri
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    remotePatterns: [
      {
        protocol: storage.protocol.replace(":", "") as "http" | "https",
        hostname: storage.hostname,
        port: storage.port,
        pathname: "/storage/v1/object/**",
      },
    ],
    // shortcut: Storage lokal ada di 127.0.0.1; matikan saat deploy cloud (URL publik)
    dangerouslyAllowLocalIP: storage.hostname === "127.0.0.1",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
