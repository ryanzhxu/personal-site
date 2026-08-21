import Link from "next/link";
import { allDictionaries, localePath, type Locale } from "@/content/i18n";

/**
 * Switches between the three language versions of the *current* page, so
 * someone reading /resume/ in English lands on /zh-hk/resume/, not the home
 * page. `path` is the locale-independent path ("/" or "/resume/").
 */
export function LocaleSwitcher({
  locale,
  path,
  label,
}: {
  locale: Locale;
  path: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1" aria-label={label}>
      {allDictionaries.map((dict) => {
        const current = dict.locale === locale;
        return (
          <Link
            key={dict.locale}
            href={localePath(dict.locale, path)}
            hrefLang={dict.htmlLang}
            lang={dict.htmlLang}
            aria-current={current ? "true" : undefined}
            data-cursor-hover
            className={`inline-flex min-h-11 items-center px-2 font-mono text-xs transition-colors ${
              current ? "text-accent" : "text-muted-dim hover:text-foreground"
            }`}
          >
            {dict.nativeName}
          </Link>
        );
      })}
    </div>
  );
}
