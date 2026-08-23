import { site } from "@/content/site";
import type { Dictionary } from "@/content/i18n";
import {
  resumeEducation,
  resumeExperience,
  resumeHeader,
  resumePdfAvailable,
  resumeProfile,
  resumeSkills,
} from "@/content/resume";
import { Header } from "./header";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Magnetic } from "@/components/motion/magnetic";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-hairline pb-2 text-xs uppercase tracking-[0.15em] text-accent">
      {children}
    </h2>
  );
}

/**
 * The resume page for any locale.
 *
 * Only the chrome is localised — headings, labels, the download button. The
 * resume body stays in English on every locale, which is deliberate: Hong Kong
 * CVs are English by default. The body is wrapped in lang="en" so a screen
 * reader switches voice for it rather than reading English with a Chinese
 * pronunciation model.
 */
export function ResumeView({ dict }: { dict: Dictionary }) {
  const hasContent = resumeExperience.length > 0;

  return (
    <div lang={dict.htmlLang}>
      <Header dict={dict} path="/resume/" />
      <main>
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
            <h1 className="text-4xl tracking-tight sm:text-5xl">
              {dict.resume.heading}
            </h1>

            {resumeHeader ? (
              <>
                <p className="mt-3 text-sm text-accent" lang="en">
                  {resumeHeader.title}
                </p>
                <p className="mt-4 font-mono text-xs text-muted-dim" lang="en">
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
                    {resumeHeader.github}
                  </a>{" "}
                  ·{" "}
                  {/* Not from the canonical resume document, which lists only
                      email, phone and GitHub. Added here because someone who
                      arrives from a LinkedIn post needs a way back. */}
                  <a
                    href={site.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover
                    className="underline-offset-4 hover:text-foreground hover:underline"
                  >
                    linkedin.com/in/ryanzhxu
                  </a>
                </p>
              </>
            ) : null}

            {dict.resume.languageNote ? (
              <p className="mt-4 text-xs text-muted-dim">
                {dict.resume.languageNote}
              </p>
            ) : null}

            {resumeProfile ? (
              <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-muted" lang="en">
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
                    className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm text-accent-ink transition-opacity hover:opacity-90"
                  >
                    {dict.resume.downloadPdf}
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
                      <SectionHeading>{dict.resume.skills}</SectionHeading>
                      <dl className="flex flex-col gap-3" lang="en">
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
                    <SectionHeading>{dict.resume.experience}</SectionHeading>

                    <div className="flex flex-col gap-8" lang="en">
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
                  </div>
                </ScrollReveal>

                {resumeEducation.length > 0 ? (
                  <ScrollReveal index={2}>
                    <div className="flex flex-col gap-4">
                      <SectionHeading>{dict.resume.education}</SectionHeading>
                      <div lang="en">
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
                    </div>
                  </ScrollReveal>
                ) : null}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-accent/40 p-6">
                <p className="font-mono text-sm text-accent">
                  Resume content not yet transcribed.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
