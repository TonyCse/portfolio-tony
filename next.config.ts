import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Autorise le téléphone sur le réseau local à charger les ressources de dev (HMR, JS).
  allowedDevOrigins: ["192.168.1.14"],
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
