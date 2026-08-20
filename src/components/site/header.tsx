import Link from "next/link";
import { site } from "@/content/site";

/**
 * Sticky nav.
 *
 * Deliberately not a hamburger: there are only four destinations, and at 360px
 * they still fit as a single compact row. A disclosure menu would add a
 * JavaScript state machine and a focus trap to hide four short words.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8"
      >
        <Link
          href="/"
          data-cursor-hover
          className="font-mono text-sm tracking-tight text-foreground"
        >
          {site.domain}
        </Link>

        <ul className="flex flex-shrink-0 items-center gap-1 sm:gap-2">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                data-cursor-hover
                className="inline-flex min-h-11 items-center rounded-full px-3 font-mono text-xs text-muted transition-colors hover:text-foreground sm:text-sm"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
