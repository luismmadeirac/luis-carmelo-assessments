import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    // Product images come from the Fake Store API (e.g. /img/81fPKd-2AYL._AC_SL1500_t.png)
    remotePatterns: [new URL("https://fakestoreapi.com/img/**")],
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
