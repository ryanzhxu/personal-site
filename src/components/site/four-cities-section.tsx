import { fourCities } from "@/content/four-cities";
import type { Dictionary } from "@/content/i18n";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

/**
 * Four cities, each in two registers: why it looks the way it does, then one
 * line on why it is his. The second is set apart rather than run on, because
 * the whole point is that they are different kinds of claim.
 */
export function FourCitiesSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="cities" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.cities.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dict.cities.intro}</p>
        </header>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-12">
          {fourCities.map((id, index) => {
            const copy = dict.cities.items[id];
            return (
              <ScrollReveal key={id} index={index}>
                <div className="flex h-full flex-col gap-3 border-t border-accent/40 pt-5">
                  <h3 className="text-base leading-snug tracking-tight text-foreground">
                    {copy.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{copy.fact}</p>
                  <p className="mt-1 border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted-dim">
                    {copy.mine}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
