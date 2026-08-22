import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Everything is public and indexable — there is no private area to exclude.
 * The one job this file does is point crawlers at the sitemap.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
