import { beyondResume } from "@/content/beyond-resume";
import type { Dictionary } from "@/content/i18n";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function BeyondResumeSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="beyond" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.beyond.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dict.beyond.intro}</p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {beyondResume.map((cluster, index) => {
            const copy = dict.beyond.clusters[cluster.id];
            return (
              <ScrollReveal key={cluster.id} index={index}>
                <div className="flex h-full flex-col gap-4 border-t border-accent/40 pt-5">
                  <h3 className="text-xs uppercase tracking-[0.15em] text-accent">
                    {copy.title}
                  </h3>
                  <ul className="flex flex-col gap-4">
                    {copy.items.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
