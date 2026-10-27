import Link from "next/link";
import { site } from "@/content/site";
import { localePath, type Dictionary } from "@/content/i18n";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

/**
 * Sticky nav. Two rows on a phone, one from `sm` up.
 *
 * Five destinations plus a three-item language switcher cannot share a 390px
 * line. Letting them wrap freely produced a 193px sticky header — 23% of an
 * 844px screen. So the wordmark and the language/theme controls share the
 * first row, and the links take the second, scrolling sideways if they
 * overflow. Nothing is dropped and every target stays 44px.
 *
 * The three children are flat siblings rather than nested, which matters: a
 * full-width list inside a wrapper drags that wrapper onto its own line and
 * you get three rows instead of two. `order` and `ml-auto` do the arranging,
 * so the DOM order stays wordmark, links, controls.
 *
 * Deliberately not a hamburger: a disclosure menu would add a JavaScript state
 * machine and a focus trap to hide five short words.
 */
export function Header({ dict, path }: { dict: Dictionary; path: string }) {
  const items = [
    { label: dict.nav.work, href: `${localePath(dict.locale, "/")}#work` },
    { label: dict.nav.experience, href: `${localePath(dict.locale, "/")}#experience` },
    { label: dict.nav.beyond, href: `${localePath(dict.locale, "/")}#beyond` },
    { label: dict.nav.resume, href: localePath(dict.locale, "/resume/") },
    { label: dict.nav.contact, href: `${localePath(dict.locale, "/")}#contact` },
    { label: dict.nav.lab, href: "https://lab.ryanxu.dev", external: true },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2.5 sm:gap-y-2 sm:px-8 sm:py-3"
      >
        <Link
          href={localePath(dict.locale, "/")}
          data-cursor-hover
          className="font-mono text-sm tracking-tight text-foreground"
        >
          {site.domain}
        </Link>

        {/* Controls: pinned right of the wordmark on row one, last on desktop. */}
        <div className="order-2 ml-auto flex items-center gap-x-2 sm:order-3 sm:ml-0 sm:gap-x-3">
          <span aria-hidden="true" className="hidden h-4 w-px bg-hairline sm:block" />

          <LocaleSwitcher
            locale={dict.locale}
            path={path}
            label={dict.switcher.label}
          />

          <ThemeToggle label={dict.themeToggle} />
        </div>

        {/* Links: own row on a phone, pushed right of the wordmark from `sm`.
            No negative-margin bleed here — `w-full` plus `-mx-5` measures
            100% + 40px, which overflows the row and pushed the language and
            theme controls off the right edge of a 390px screen. */}
        <ul className="order-3 flex w-full items-center gap-x-1 overflow-x-auto [scrollbar-width:none] sm:order-2 sm:ml-auto sm:w-auto sm:gap-x-2 sm:overflow-x-visible [&::-webkit-scrollbar]:hidden">
          {items.map((item) =>
            item.external ? (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-xs text-muted transition-colors hover:text-foreground sm:px-3 sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-cursor-hover
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-xs text-muted transition-colors hover:text-foreground sm:px-3 sm:text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
}
