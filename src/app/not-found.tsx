import Link from "next/link";
import { getDictionary } from "@/content/i18n";

/**
 * 404.
 *
 * English only, on purpose: a static export produces a single 404.html served
 * for every unmatched path, so it cannot know which locale the visitor was
 * heading for. English is the primary version, so it is the honest default —
 * and the links out lead somewhere real in any case.
 */
const dict = getDictionary("en");

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>

      <h1 className="mt-5 text-balance text-3xl tracking-tight sm:text-4xl">
        That page isn&rsquo;t here.
      </h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be out of date, or the address may have a typo in it.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          data-cursor-hover
          className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          Home
        </Link>

        <Link
          href="/#work"
          data-cursor-hover
          className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          {dict.nav.work}
        </Link>

        <Link
          href="/resume/"
          data-cursor-hover
          className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          {dict.nav.resume}
        </Link>
      </div>
    </main>
  );
}
