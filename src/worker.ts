export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    // _next/* (hashed build chunks) and icon.svg (the app-wide favicon) are
    // shared, unprefixed assets with no /lab copy — prefixing them 404s every
    // CSS/JS chunk the lab page loads.
    if (
      url.hostname === "lab.ryanxu.dev" &&
      !url.pathname.startsWith("/lab") &&
      !url.pathname.startsWith("/_next/") &&
      url.pathname !== "/icon.svg"
    ) {
      url.pathname = `/lab${url.pathname}`;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
