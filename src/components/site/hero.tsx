import Link from "next/link";
import { localePath, type Dictionary } from "@/content/i18n";
import { isLatinOnly } from "@/lib/script";
import { BackgroundCanvas } from "@/components/motion/background-canvas";
import { Magnetic } from "@/components/motion/magnetic";

/**
 * Asymmetric Signal hero: headline on the left, a readout beside it, over the
 * reactive dot grid and radar sweep.
 *
 * The two-column grid collapses to one below `md`, which is what keeps the
 * readout from forcing horizontal overflow on a 360px screen.
 */
export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <BackgroundCanvas />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* Balanced hierarchy: the name was a 13.5px eyebrow against a 67.5px
            headline, a 5:1 ratio that made the tagline the subject of the page.
            On a personal site the person is the subject. The name now reads at
            a glance without becoming a business card. */}
        <p className="text-2xl tracking-tight text-foreground sm:text-3xl">
          {dict.displayName}
        </p>

        <div className="mt-6 grid items-end gap-8 md:grid-cols-[minmax(0,560px)_1fr]">
          <h1 className="text-balance text-3xl leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            {dict.hero.headline}
          </h1>

          <dl className="flex flex-col gap-2 text-xs sm:text-sm">
            {dict.hero.readout.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-dashed border-hairline pb-1.5"
              >
                <dt className="text-muted-dim">{row.label}</dt>
                {/* Monospace only where the value is pure Latin — Plex Mono has
                    no CJK glyphs, so Chinese values must not be set in it. */}
                <dd
                  className={`text-right text-accent ${
                    isLatinOnly(row.value) ? "font-mono" : ""
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
          {dict.hero.subtext}
        </p>

        {/* The origin line is hidden, not deleted — dict.hero.origin and all
            three translations are untouched, so restoring it is uncommenting
            this block. It said why the language switcher exists; with it off,
            a visitor meets three locales in the header with no reason given,
            which is the trade Ryan chose. */}
        {/* <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-dim">
          {dict.hero.origin}
        </p> */}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <Link
              href={`${localePath(dict.locale, "/")}#work`}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              {dict.hero.viewProjects}
            </Link>
          </Magnetic>

          <Magnetic>
            <Link
              href={localePath(dict.locale, "/resume/")}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {dict.hero.resume}
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
