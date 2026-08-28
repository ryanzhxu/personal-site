import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { alternatesFor, localePath, locales } from "@/content/i18n";

/**
 * Sitemap covering every locale of every page.
 *
 * Each entry carries the `alternates.languages` map, so the three versions of
 * a page are declared as translations of one another rather than as three
 * unrelated URLs competing for the same queries.
 */
export const dynamic = "force-static";

const paths = ["/", "/resume/", "/colophon/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}${localePath(locale, path)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      // English is canonical, so it carries the higher priority.
      priority: locale === "en" ? (path === "/" ? 1 : 0.8) : 0.5,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternatesFor(path)).map(([lang, href]) => [
            lang,
            `${site.url}${href}`,
          ]),
        ),
      },
    })),
  );
}
