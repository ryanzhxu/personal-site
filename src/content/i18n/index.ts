import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { zhHK } from "./zh-hk";
import { zhCN } from "./zh-cn";

export { locales } from "./types";
export type { Dictionary, Locale } from "./types";

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  "zh-hk": zhHK,
  "zh-cn": zhCN,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Every locale in switcher order, English first — it stays the primary. */
export const allDictionaries: Dictionary[] = [en, zhHK, zhCN];

/**
 * Build a path within a locale. English has no prefix, so `/` and `/resume/`
 * stay canonical.
 */
export function localePath(locale: Locale, path = "/"): string {
  const prefix = dictionaries[locale].prefix;
  if (path === "/") return prefix === "" ? "/" : `${prefix}/`;
  return `${prefix}${path}`;
}

/**
 * hreflang alternates for a page, so search engines treat the three versions
 * as one page in three languages rather than duplicates.
 */
export function alternatesFor(path = "/"): Record<string, string> {
  return {
    "en": localePath("en", path),
    "zh-Hant-HK": localePath("zh-hk", path),
    "zh-Hans": localePath("zh-cn", path),
  };
}
