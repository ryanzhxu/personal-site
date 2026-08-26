import type { Metadata } from "next";
import { site } from "@/content/site";
import { localePath, type Dictionary, type Locale } from "@/content/i18n";

/** og:locale wants underscores, not the BCP-47 tags used on <html lang>. */
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  "zh-hk": "zh_HK",
  "zh-cn": "zh_CN",
};

/**
 * Open Graph and Twitter card metadata for one locale.
 *
 * Exists because those blocks do NOT inherit per-locale values. Next merges
 * metadata shallowly, so a page that sets only `title` and `description` keeps
 * the root layout's `openGraph`, which is English. The result was that sharing
 * /zh-hk/ or /zh-cn/ anywhere — LinkedIn, WhatsApp, WeChat — produced an
 * English preview card under a Chinese page. Every field the root sets has to
 * be restated here, not just the ones that change.
 *
 * `path` is the locale-independent path, matching alternatesFor().
 */
export function socialFor(dict: Dictionary, path: string): Metadata {
  const url = `${site.url}${localePath(dict.locale, path)}`;
  return {
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url,
      siteName: site.name,
      type: "website",
      locale: OG_LOCALE[dict.locale],
      // The card image is language-neutral by design: the name and domain
      // carry it, so one PNG serves all three locales.
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.domain}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: ["/og.png"],
    },
  };
}
