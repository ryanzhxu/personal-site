import Link from "next/link";
import { site } from "@/content/site";
import { localePath, type Dictionary } from "@/content/i18n";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

/**
 * Sticky nav.
 *
 * Deliberately not a hamburger: there are only five destinations plus a short
 * language switcher, and they wrap to fit at 360px. A disclosure menu would
 * add a JavaScript state machine and a focus trap to hide five short words.
 */
export function Header({ dict, path }: { dict: Dictionary; path: string }) {
  const items = [
    { label: dict.nav.work, href: `${localePath(dict.locale, "/")}#work` },
    { label: dict.nav.experience, href: `${localePath(dict.locale, "/")}#experience` },
    { label: dict.nav.beyond, href: `${localePath(dict.locale, "/")}#beyond` },
    { label: dict.nav.resume, href: localePath(dict.locale, "/resume/") },
    { label: dict.nav.contact, href: `${localePath(dict.locale, "/")}#contact` },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8"
      >
        <Link
          href={localePath(dict.locale, "/")}
          data-cursor-hover
          className="font-mono text-sm tracking-tight text-foreground"
        >
          {site.domain}
        </Link>

        {/* Wraps rather than staying on one line: adding the three-item
            language switcher pushed the row past 390px, which is inside the
            phone range this site is required to fit. */}
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-3">
          <ul className="flex flex-wrap items-center gap-x-1 sm:gap-x-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-cursor-hover
                  className="inline-flex min-h-11 items-center rounded-full px-2 text-xs text-muted transition-colors hover:text-foreground sm:px-3 sm:text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden="true" className="hidden h-4 w-px bg-hairline sm:block" />

          <LocaleSwitcher
            locale={dict.locale}
            path={path}
            label={dict.switcher.label}
          />

          <ThemeToggle label={dict.themeToggle} />
        </div>
      </nav>
    </header>
  );
}
