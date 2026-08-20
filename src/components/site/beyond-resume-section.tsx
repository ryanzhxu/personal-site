import { beyondResume } from "@/content/beyond-resume";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function BeyondResumeSection() {
  return (
    <section id="beyond" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">Beyond the resume</h2>
          <p className="mt-3 font-mono text-sm leading-relaxed text-muted">
            The parts of the job a bullet list tends to flatten: what got
            measured before it got built, what got reported when it didn&apos;t
            work, and what got left quieter for everyone after.
          </p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {beyondResume.map((cluster, index) => (
            <ScrollReveal key={cluster.id} index={index}>
              <div className="flex h-full flex-col gap-4 border-t border-accent/40 pt-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {cluster.title}
                </h3>
                <ul className="flex flex-col gap-4">
                  {cluster.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-sm leading-relaxed text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
