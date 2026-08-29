import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { isStaging } from "@/lib/site-env";

/**
 * Production is fully indexable — there is no private area to exclude, and the
 * one job here is pointing crawlers at the sitemap.
 *
 * Staging is the opposite: a byte-identical copy of the whole site on another
 * hostname is exactly what duplicate-content penalties are for, so it refuses
 * every crawler and offers no sitemap.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (isStaging) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
