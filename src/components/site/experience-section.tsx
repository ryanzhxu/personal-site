import { experience } from "@/content/experience";
import type { Dictionary } from "@/content/i18n";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

/** Shared cap height for every wordmark, so the three read as one set. */
const MARK_HEIGHT = "1.75rem";

/**
 * Employment history, one company per row.
 *
 * The company block is sticky on desktop and the roles scroll past it, so a
 * promotion track reads as one continuous stretch at one employer rather than
 * three unrelated entries. `md:self-start` is required for that — a stretched
 * grid item is as tall as its row and has nothing to scroll within.
 *
 * Companies with a single role get the same treatment. Sticky costs nothing
 * when the column is short, and a special case would only add a branch.
 */
export function ExperienceSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.experience.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dict.experience.intro}</p>
        </header>

        <div className="mt-16 flex flex-col gap-16 sm:gap-20">
          {experience.map((company, companyIndex) => (
            <ScrollReveal key={company.id} index={companyIndex}>
              <article className="grid gap-6 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-12">
                {/* top-24 clears the sticky site header plus a little air. */}
                <div className="flex flex-col gap-3 md:sticky md:top-24 md:self-start">
                  <CompanyMark company={company} />
                  <div>
                    <h3 className="text-lg leading-snug tracking-tight text-foreground">
                      {company.name}
                    </h3>
                    <p className="mt-1 text-xs text-dim">
                      {dict.experience.locations[company.id]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-8">
                  {company.roles.map((role) => {
                    const copy = dict.experience.roles[role.id];
                    return (
                      <div
                        key={role.id}
                        className="border-t border-accent/40 pt-5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="text-base tracking-tight text-foreground">
                            {copy.title}
                          </h4>
                          <p className="font-mono text-xs tabular-nums text-dim">
                            {copy.period}
                          </p>
                        </div>

                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                          {copy.description}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {role.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.6875rem] leading-none text-dim"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The company's wordmark, drawn as a CSS mask filled with currentColor so it
 * inherits the theme instead of carrying its own brand colour.
 *
 * The box is sized from the source aspect ratio rather than left to `contain`,
 * because a mask paints the whole element and an auto-width box would smear
 * the mark across it. Decorative: the company name sits next to it in text.
 */
function CompanyMark({ company }: { company: (typeof experience)[number] }) {
  return (
    <span
      aria-hidden="true"
      className="block bg-current text-foreground"
      style={{
        height: MARK_HEIGHT,
        width: `calc(${MARK_HEIGHT} * ${company.logoAspect})`,
        maskImage: `url(${company.logo})`,
        WebkitMaskImage: `url(${company.logo})`,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
      }}
    />
  );
}
