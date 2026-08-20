import type { Metadata } from "next";
import { site } from "@/content/site";
import {
  resumeEducation,
  resumeExperience,
  resumeHeader,
  resumePdfAvailable,
  resumeProfile,
  resumeSkills,
} from "@/content/resume";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Magnetic } from "@/components/motion/magnetic";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${site.name} — ${site.description}`,
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-hairline pb-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const hasContent = resumeExperience.length > 0;

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
            <h1 className="text-4xl tracking-tight sm:text-5xl">
              {resumeHeader?.name ?? "Resume"}
            </h1>

            {resumeHeader ? (
              <p className="mt-3 font-mono text-sm text-accent">
                {resumeHeader.title}
              </p>
            ) : null}

            {resumeHeader ? (
              // Phone is deliberately absent — see the note in content/resume.ts.
              <p className="mt-4 font-mono text-xs text-muted-dim">
                {resumeHeader.location} ·{" "}
                <a
                  href={`mailto:${resumeHeader.email}`}
                  data-cursor-hover
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  {resumeHeader.email}
                </a>{" "}
                ·{" "}
                <a
                  href={site.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  github.com/ryanzhxu
                </a>
              </p>
            ) : null}

            {resumeProfile ? (
              <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-muted">
                {resumeProfile}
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
                {resumeSkills.length > 0 ? (
                  <ScrollReveal>
                    <div className="flex flex-col gap-4">
                      <SectionHeading>Technical skills</SectionHeading>
                      <dl className="flex flex-col gap-3">
                        {resumeSkills.map((group) => (
                          <div
                            key={group.category}
                            className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-4"
                          >
                            <dt className="font-mono text-xs text-foreground">
                              {group.category}
                            </dt>
                            <dd className="font-mono text-sm leading-relaxed text-muted">
                              {group.items}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </ScrollReveal>
                ) : null}

                <ScrollReveal index={1}>
                  <div className="flex flex-col gap-8">
                    <SectionHeading>Experience</SectionHeading>

                    {resumeExperience.map((org) => (
                      <div key={org.organization} className="flex flex-col gap-5">
                        <h3 className="font-mono text-sm tracking-tight text-foreground">
                          {org.organization}
                          <span className="text-muted-dim"> · {org.location}</span>
                        </h3>

                        {org.roles.map((role) => (
                          <article
                            key={`${org.organization}-${role.role}-${role.period}`}
                            className="flex flex-col gap-2 border-l border-hairline pl-5"
                          >
                            <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                              <h4 className="text-lg tracking-tight">{role.role}</h4>
                              <p className="font-mono text-xs text-muted-dim">
                                {role.period}
                              </p>
                            </header>

                            <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
                              {role.bullets.map((bullet) => (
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
                    ))}
                  </div>
                </ScrollReveal>

                {resumeEducation.length > 0 ? (
                  <ScrollReveal index={2}>
                    <div className="flex flex-col gap-4">
                      <SectionHeading>Education</SectionHeading>
                      {resumeEducation.map((entry) => (
                        <div
                          key={entry.institution}
                          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                        >
                          <p className="text-lg tracking-tight">
                            {entry.institution}
                            <span className="text-muted"> · {entry.credential}</span>
                          </p>
                          <p className="font-mono text-xs text-muted-dim">
                            {entry.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>
                ) : null}
              </div>
            ) : (
              /* Deliberately visible rather than silently blank: this page must
                 not look finished before the content is really in place. */
              <div className="rounded-xl border border-dashed border-accent/40 p-6">
                <p className="font-mono text-sm text-accent">
                  Resume content not yet transcribed.
                </p>
                <p className="mt-2 font-mono text-sm leading-relaxed text-muted">
                  Waiting on the North America General → Cloud/Backend/Production
                  AI Hybrid source file. Fill in
                  <code className="mx-1 text-foreground">src/content/resume.ts</code>
                  and drop the PDF into
                  <code className="mx-1 text-foreground">public/resume/</code>.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
