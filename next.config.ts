import type { NextConfig } from "next";

// Sitio estático para GitHub Pages (rayloria.github.io, sin basePath).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
