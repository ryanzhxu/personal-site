import Link from "next/link";
import { site } from "@/content/site";
import { localePath, type Dictionary } from "@/content/i18n";
import {
  colophonEntries,
  shippedFontKb,
  FONT_SOURCE_MB,
  measured,
} from "@/content/colophon";
import { Header } from "./header";

/**
 * The colophon page.
 *
 * A server component on purpose: `shippedFontKb()` reads the built font files
 * off disk, which only works at build time. Do not add "use client" here.
 */
export function ColophonView({ dict }: { dict: Dictionary }) {
  const fontKb = shippedFontKb();

  // Figures attached to the entries that have one. Everything else is prose.
  const stats: Partial<Record<(typeof colophonEntries)[number], string>> = {
    // Lighthouse belongs to the static-hosting claim, not to the privacy one —
    // it is what "no server" actually buys.
    stack: `Lighthouse ${measured.lighthouse.scores} · ${measured.lighthouse.on}`,
    fonts: `${FONT_SOURCE_MB} MB → ${fontKb} KB`,
    prefetch: `${measured.prefetch.before} KB → ${measured.prefetch.after} KB`,
  };

  return (
    <div lang={dict.htmlLang}>
      <Header dict={dict} path="/colophon/" />
      <main className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
        <h1 className="text-3xl tracking-tight sm:text-4xl">{dict.colophon.heading}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {dict.colophon.intro}
        </p>

        <div className="mt-12 flex flex-col gap-10">
          {colophonEntries.map((id) => {
            const copy = dict.colophon.entries[id];
            const stat = stats[id];
            return (
              <section key={id} className="border-t border-accent/40 pt-5">
                <h2 className="text-base leading-snug tracking-tight text-foreground">
                  {copy.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{copy.body}</p>
                {stat ? (
                  <p className="mt-3 font-mono text-xs tabular-nums text-accent">
                    <span className="text-dim">{dict.colophon.measuredLabel} </span>
                    {stat}
                  </p>
                ) : null}
              </section>
            );
          })}
        </div>

        <p className="mt-14 max-w-2xl border-t border-hairline pt-6 text-sm leading-relaxed text-muted-dim">
          {dict.colophon.footnote}
        </p>

        <p className="mt-10">
          <Link
            href={localePath(dict.locale, "/")}
            data-cursor-hover
            className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            {site.domain}
          </Link>
        </p>
      </main>
    </div>
  );
}
