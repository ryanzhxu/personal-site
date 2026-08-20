import Link from "next/link";
import { site } from "@/content/site";
import { BackgroundCanvas } from "@/components/motion/background-canvas";
import { Magnetic } from "@/components/motion/magnetic";

/**
 * Asymmetric Signal hero: headline on the left, a monospace readout beside it,
 * over the reactive dot grid and radar sweep.
 *
 * The two-column grid collapses to one column below `md`, which is what keeps
 * the readout from forcing horizontal overflow on a 360px screen.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <BackgroundCanvas />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {site.name}
        </p>

        <div className="mt-6 grid items-end gap-8 md:grid-cols-[minmax(0,560px)_1fr]">
          <h1 className="text-balance text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {site.hero.headline}
          </h1>

          <dl className="flex flex-col gap-2 font-mono text-xs sm:text-sm">
            {site.hero.readout.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-dashed border-hairline pb-1.5"
              >
                <dt className="text-muted-dim">{row.label}</dt>
                <dd className="text-right text-accent">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 max-w-2xl font-mono text-sm leading-relaxed text-muted">
          {site.hero.subtext}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <Link
              href="/#work"
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-[#0b0b0c] transition-opacity hover:opacity-90"
            >
              View projects
            </Link>
          </Magnetic>

          <Magnetic>
            <Link
              href="/resume"
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Resume
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
