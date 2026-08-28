import { curiosity } from "@/content/curiosity";
import type { Dictionary } from "@/content/i18n";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

/**
 * Curiosity: the same discipline as the work sections, applied to things
 * nobody paid him to find out.
 *
 * Two columns rather than the three used by "Beyond the resume", because
 * these entries are prose paragraphs rather than one-line claims and three
 * columns squeezed them to about thirty characters a line.
 */
export function CuriositySection({ dict }: { dict: Dictionary }) {
  return (
    <section id="curiosity" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.curiosity.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dict.curiosity.intro}</p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-x-12">
          {curiosity.map((item, index) => {
            const copy = dict.curiosity.items[item.id];
            return (
              <ScrollReveal key={item.id} index={index}>
                <div className="flex h-full flex-col gap-3 border-t border-accent/40 pt-5">
                  <h3 className="text-base leading-snug tracking-tight text-foreground">
                    {copy.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{copy.body}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
