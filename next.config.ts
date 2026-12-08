import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export, like the current site: cheap hosting anywhere, real /homes/<id>/ pages.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Tailwind CSS v4 through its Turbopack loader (set up by create-next-app).
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
