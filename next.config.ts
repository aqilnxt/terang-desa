import type { NextConfig } from "next";

// Foto proyek disajikan dari Supabase Storage (lokal 127.0.0.1:553xx, cloud *.supabase.co)
const storage = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:55321");

const nextConfig: NextConfig = {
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
