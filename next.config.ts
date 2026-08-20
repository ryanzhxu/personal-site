import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site is client-side (canvas, cursor, magnetic,
  // scroll-reveal) and has no server needs, so it builds to plain files in
  // ./out and deploys to Cloudflare as static assets.
  //
  // Note this rules out next.config's `headers()` — that needs a server.
  // Security headers are served by Cloudflare from public/_headers instead.
  output: "export",

  // next/image's default loader optimizes on request, which needs a server.
  images: { unoptimized: true },

  // Emit out/resume/index.html rather than out/resume.html, so /resume
  // resolves on a static host without extension rewriting.
  trailingSlash: true,
};

export default nextConfig;
