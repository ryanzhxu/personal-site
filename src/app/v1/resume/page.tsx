import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { V1ThemeToggle } from "../../_previews/theme-toggle";
import {
  resumeEducation,
  resumeExperience,
  resumeHeader,
  resumePdfAvailable,
  resumeProfile,
  resumeSkills,
} from "@/content/resume";

export const metadata: Metadata = {
  title: "v1 — resume (draft)",
  description: "Software engineer working on cloud infrastructure, production AI systems, and regulated-grade backend tooling.",
  robots: { index: false, follow: false },
};

// Values live in ../theme.css, keyed off [data-v1-root] + data-theme.
const INK = "var(--v1-ink)";
const BG = "var(--v1-bg)";
const ACCENT = "var(--v1-accent)";
const MUTED = "var(--v1-muted)";
const DISPLAY = "'Arial Black', Arial, sans-serif";
const MONO = "Menlo, 'SF Mono', ui-monospace, monospace";

const gridBg = {
  backgroundImage: `linear-gradient(to right, var(--v1-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--v1-grid-line) 1px, transparent 1px)`,
  backgroundSize: "120px 120px",
};

function Badge({ n }: { n: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 text-[12.5px] font-bold" style={{ background: INK, color: ACCENT, fontFamily: MONO, borderRadius: 3 }}>
      {n}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h2 className="text-[13px] font-bold tracking-wide" style={{ fontFamily: MONO, color: ACCENT, letterSpacing: "1.2px" }}>
        {children}
      </h2>
      <div style={{ borderTop: `2px solid ${INK}` }} />
    </div>
  );
}

export default function V1ResumePage() {
  if (!resumeHeader) return null;

  return (
    <div data-v1-root style={{ background: BG, color: INK, minHeight: "100vh", ...gridBg }} className="pb-24">
      <div className="mx-auto max-w-6xl px-6 pt-10 sm:px-10">
        {/* Nav */}
        <nav className="flex flex-wrap items-center justify-between gap-4 pb-6" style={{ borderBottom: `2px solid ${INK}` }}>
          <Link href="/v1" data-cursor-hover className="text-base font-bold tracking-tight" style={{ fontFamily: DISPLAY }}>
            RYANXU.DEV
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-wide sm:gap-6" style={{ fontFamily: MONO }}>
            <a href="/v1#work" data-cursor-hover className="hover:underline">WORK</a>
            <a href="/v1#experience" data-cursor-hover className="hover:underline">EXPERIENCE</a>
            <a href="/v1#beyond" data-cursor-hover className="hover:underline">BEYOND</a>
            <Link href="/v1/resume" data-cursor-hover className="hover:underline" style={{ color: ACCENT }}>RESUME</Link>
            <a href="/v1#contact" data-cursor-hover className="hover:underline">CONTACT</a>
            <V1ThemeToggle label="Switch between light and dark" />
          </div>
        </nav>

        {/* Header */}
        <header className="flex flex-col gap-4 py-12">
          <Badge n="RESUME" />
          <h1 className="text-[46px] leading-[1.05] font-black tracking-tight" style={{ fontFamily: DISPLAY }}>
            {resumeHeader.name.toUpperCase()}
          </h1>
          <p className="text-[14px] font-bold" style={{ fontFamily: MONO, color: ACCENT }}>
            {resumeHeader.title.toUpperCase()}
          </p>
          <p className="text-[12px]" style={{ fontFamily: MONO, color: MUTED }}>
            {resumeHeader.location.toUpperCase()}
          </p>
          <div className="flex flex-wrap gap-4 text-[12px] font-bold" style={{ fontFamily: MONO }}>
            <a href={`mailto:${resumeHeader.email}`} data-cursor-hover className="hover:underline" style={{ color: ACCENT }}>
              {resumeHeader.email.toUpperCase()}
            </a>
            <a href={site.contact.github} target="_blank" rel="noopener noreferrer" data-cursor-hover className="hover:underline">
              {resumeHeader.github.toUpperCase()}
            </a>
            <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" data-cursor-hover className="hover:underline">
              LINKEDIN.COM/IN/RYANZHXU
            </a>
          </div>
          {resumeProfile ? (
            <p className="max-w-3xl text-[13.5px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
              {resumeProfile}
            </p>
          ) : null}
          {resumePdfAvailable ? (
            <a
              href={site.resume.pdfPath}
              download
              data-cursor-hover
              className="mt-2 w-fit px-6 py-3 text-[12.5px] font-bold transition-all duration-500 ease-out hover:duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5"
              style={{ background: INK, color: BG, borderRadius: 3, boxShadow: `4px 4px 0 0 ${INK}`, fontFamily: MONO }}
            >
              DOWNLOAD PDF -&gt;
            </a>
          ) : null}
        </header>

        <div className="h-4" />

        {/* Skills */}
        {resumeSkills.length > 0 ? (
          <section className="py-10">
            <SectionHeading>SKILLS</SectionHeading>
            <div className="mt-6 flex flex-col gap-3.5">
              {resumeSkills.map((group) => (
                <div key={group.category} className="grid gap-1 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <span className="text-[12px] font-bold" style={{ fontFamily: MONO }}>
                    {group.category.toUpperCase()}
                  </span>
                  <span className="text-[12.5px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
                    {group.items}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Experience */}
        <section className="py-10">
          <SectionHeading>EXPERIENCE</SectionHeading>
          <div className="mt-7 flex flex-col gap-12">
            {resumeExperience.map((org) => (
              <div key={org.organization} className="flex flex-col gap-6">
                <h3 className="text-[18px] font-black" style={{ fontFamily: DISPLAY }}>
                  {org.organization.toUpperCase()} — {org.location.toUpperCase()}
                </h3>
                {org.roles.map((role) => (
                  <div
                    key={role.role + role.period}
                    className="flex flex-col gap-2.5 py-0.5 pl-5"
                    style={{ borderLeft: `3px solid ${ACCENT}` }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="text-[15px] font-bold" style={{ fontFamily: MONO }}>
                        {role.role.toUpperCase()}
                      </h4>
                      <p className="text-[11.5px] font-bold" style={{ fontFamily: MONO, color: ACCENT }}>
                        {role.period.toUpperCase()}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-[12px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
                          <span style={{ color: ACCENT }}>▪</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        {resumeEducation.length > 0 ? (
          <section className="py-10">
            <SectionHeading>EDUCATION</SectionHeading>
            <div className="mt-6 flex flex-col gap-2">
              {resumeEducation.map((entry) => (
                <div key={entry.institution} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-[14px] font-bold" style={{ fontFamily: MONO }}>
                    {entry.institution.toUpperCase()} — {entry.credential.toUpperCase()}
                  </p>
                  <p className="text-[12px] font-bold" style={{ fontFamily: MONO, color: ACCENT }}>
                    {entry.year}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
