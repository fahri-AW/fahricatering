import type { NextConfig } from "next";
const config: NextConfig = { experimental: { cpus: 1, webpackBuildWorker: false }, images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] }, poweredByHeader: false };
export default config;
