import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Travelling between worlds reloads the page: without this the browser asks about each of
  // the 300 sprites again on every trip.
  headers: async () => [{ source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=604800" }] }],
};

export default nextConfig;
