import type { Metadata } from "next";
import { site } from "@/content/site";
import {
  resumePdfAvailable,
  resumeSections,
  resumeSummary,
} from "@/content/resume";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Magnetic } from "@/components/motion/magnetic";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${site.name} — ${site.description}`,
};

export default function ResumePage() {
  const hasContent = resumeSections.length > 0;

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
            <h1 className="text-4xl tracking-tight sm:text-5xl">Resume</h1>

            {resumeSummary ? (
              <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-muted">
                {resumeSummary}
              </p>
            ) : null}

            {resumePdfAvailable ? (
              <div className="mt-8">
                <Magnetic>
                  <a
                    href={site.resume.pdfPath}
                    download
                    data-cursor-hover
                    className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-mono text-sm text-[#0b0b0c] transition-opacity hover:opacity-90"
                  >
                    Download PDF
                  </a>
                </Magnetic>
              </div>
            ) : null}
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
            {hasContent ? (
              <div className="flex flex-col gap-14">
                {resumeSections.map((section, sectionIndex) => (
                  <ScrollReveal key={section.id} index={sectionIndex}>
                    <div className="flex flex-col gap-6">
                      <h2 className="border-b border-hairline pb-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        {section.title}
                      </h2>

                      {section.entries.map((entry) => (
                        <article
                          key={`${entry.organization}-${entry.role}-${entry.period}`}
                          className="flex flex-col gap-2"
                        >
                          <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="text-lg tracking-tight">
                              {entry.role}
                              <span className="text-muted"> · {entry.organization}</span>
                            </h3>
                            <p className="font-mono text-xs text-muted-dim">
                              {entry.period}
                              {entry.location ? ` · ${entry.location}` : ""}
                            </p>
                          </header>

                          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
                            {entry.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="font-mono text-sm leading-relaxed text-muted"
                              >
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              /* Deliberately visible rather than silently blank: the resume
                 content could not be read off disk at scaffold time, and this
                 page must not look finished until it has been filled in. */
              <div className="rounded-xl border border-dashed border-accent/40 p-6">
                <p className="font-mono text-sm text-accent">
                  Resume content not yet transcribed.
                </p>
                <p className="mt-2 font-mono text-sm leading-relaxed text-muted">
                  The canonical resume file could not be read from ~/Documents
                  (permission denied), so nothing has been copied into
                  <code className="mx-1 text-foreground">src/content/resume.ts</code>
                  yet. Fill that in — and drop the PDF into
                  <code className="mx-1 text-foreground">public/resume/</code> —
                  before launch.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
