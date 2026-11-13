import type { NextConfig } from "next";

// Sitio 100% estático para GitHub Pages (no hay servidor Node).
// El repo se llama gabo52.github.io, así que no hace falta basePath.
const nextConfig: NextConfig = {
  output: "export",
  // /en -> /en/index.html: GitHub Pages lo sirve sin reglas extra.
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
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
