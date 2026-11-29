import { resolveSiteConfig } from "./lib/site.mjs";

const { basePath } = resolveSiteConfig(process.env);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
