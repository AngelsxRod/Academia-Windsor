import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera un sitio estático en la carpeta `out/`, que se puede publicar en
  // cualquier hosting (Vercel, Netlify, GitHub Pages, etc.).
  output: "export",
  images: {
    // La optimización de imágenes necesita servidor; con `output: "export"`
    // las imágenes ya vienen optimizadas desde `src/assets/images`.
    unoptimized: true,
  },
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
