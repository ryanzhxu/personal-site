import type { MetadataRoute } from "next";
import { labSite } from "@/content/lab";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: labSite.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
