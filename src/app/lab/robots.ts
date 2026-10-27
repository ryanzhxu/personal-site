import type { MetadataRoute } from "next";
import { labSite } from "@/content/lab";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${labSite.url}/sitemap.xml`,
  };
}
