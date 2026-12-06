import type { Metadata } from "next";
import Link from "next/link";
import { V1ThemeToggle } from "../_previews/theme-toggle";
import { previewProjectsByCategory, previewExperience, previewBeyond, previewContactSite } from "../_previews/content";

export const metadata: Metadata = {
  title: "v1 — refined brutalist (draft)",
  description: "Software engineer working on cloud infrastructure, production AI systems, and regulated-grade backend tooling.",
  robots: { index: false, follow: false },
};

// Values live in ./theme.css, keyed off [data-v1-root] + the real site's
// data-theme attribute. These are just the var() handles used throughout —
// swap the CSS, not these strings, to retune a palette.
const INK = "var(--v1-ink)";
const BG = "var(--v1-bg)";
const ACCENT = "var(--v1-accent)";
const MUTED = "var(--v1-muted)";
const HAIRLINE = "var(--v1-hairline)";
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

function HardCard({
  children,
  className = "",
  liveUrl,
  liveLabel,
}: {
  children: React.ReactNode;
  className?: string;
  /** When set, the whole card opens this in a new tab — not just the Source/Visit line. */
  liveUrl?: string;
  liveLabel?: string;
}) {
  return (
    // Fast lift on the way in, slow settle on the way out: `hover:duration-150`
    // only applies while entering hover, so leaving hover falls back to the
    // base `duration-500` — an asymmetric transition, not a typo. The bg tint
    // reads as "selected" alongside the lift, not just "moved."
    <div
      className={`relative bg-[var(--v1-card)] shadow-[4px_4px_0_0_var(--v1-shadow)] transition-all duration-500 ease-out hover:bg-[var(--v1-card-hover)] hover:duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--v1-shadow)] ${className}`}
      style={{ border: `2.5px solid ${INK}`, borderRadius: 3 }}
    >
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          aria-label={liveLabel}
          className="absolute inset-0 z-10"
        />
      ) : null}
      <div className="relative z-20 flex h-full flex-col gap-3.5 p-5">{children}</div>
    </div>
  );
}

export default function V1Page() {
  return (
    <div data-v1-root style={{ background: BG, color: INK, minHeight: "100vh", ...gridBg }} className="pb-24">
      <div className="mx-auto max-w-6xl px-6 pt-10 sm:px-10">
        {/* Nav */}
        <nav className="flex flex-wrap items-center justify-between gap-4 pb-6" style={{ borderBottom: `2px solid ${INK}` }}>
          <Link href="/v1" data-cursor-hover className="text-base font-bold tracking-tight" style={{ fontFamily: DISPLAY }}>
            RYANXU.DEV
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-wide sm:gap-6" style={{ fontFamily: MONO }}>
            {["WORK", "EXPERIENCE", "BEYOND"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} data-cursor-hover className="hover:underline">
                {l}
              </a>
            ))}
            <Link href="/v1/resume" data-cursor-hover className="hover:underline">RESUME</Link>
            <a href="#contact" data-cursor-hover className="hover:underline">CONTACT</a>
            <V1ThemeToggle label="Switch between light and dark" />
          </div>
        </nav>

        {/* Hero */}
        <header className="flex flex-col gap-5 py-12">
          <span
            className="inline-flex w-fit items-center px-3 py-1.5 text-[11px] font-bold tracking-wide"
            style={{ background: ACCENT, color: BG, border: `1.5px solid ${INK}`, borderRadius: 3, fontFamily: MONO }}
          >
            SOFTWARE ENGINEER
          </span>
          <h1 className="text-[34px] leading-[1.08] font-black tracking-tight sm:text-[44px] lg:text-[54px]" style={{ fontFamily: DISPLAY }}>
            SOFTWARE ENGINEER,
            <br />
            BACKEND AND APPLIED AI.
          </h1>
          <p className="max-w-xl text-[13.5px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
            Cloud infrastructure, production AI systems, and identity tooling for regulated environments.
          </p>
          <div className="flex flex-wrap gap-5 pt-1">
            <a
              href="#work"
              data-cursor-hover
              className="px-6 py-3 text-[12.5px] font-bold"
              style={{ background: INK, color: BG, borderRadius: 3, boxShadow: `4px 4px 0 0 ${INK}`, fontFamily: MONO }}
            >
              VIEW PROJECTS -&gt;
            </a>
            <Link
              href="/v1/resume"
              data-cursor-hover
              className="px-6 py-3 text-[12.5px] font-bold"
              style={{ background: BG, color: INK, border: `2.5px solid ${INK}`, borderRadius: 3, boxShadow: `4px 4px 0 0 ${INK}`, fontFamily: MONO }}
            >
              RESUME
            </Link>
          </div>
        </header>

        <div style={{ borderTop: `2px solid ${INK}` }} />

        {/* Work */}
        <section id="work" className="py-12">
          <div className="mb-7 flex items-center gap-3.5">
            <Badge n="02" />
            <h2 className="text-[30px] font-black" style={{ fontFamily: DISPLAY }}>
              WORK
            </h2>
          </div>
          <div className="flex flex-col gap-10">
            {previewProjectsByCategory.map(({ category, projects }) => (
              <div key={category}>
                <h3
                  className="mb-4 w-fit border-b-2 pb-1 text-[13px] font-bold tracking-wide"
                  style={{ fontFamily: MONO, color: ACCENT, borderColor: ACCENT }}
                >
                  {category.toUpperCase()}
                </h3>
                <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((p) => (
                    <HardCard key={p.slug} liveUrl={p.liveUrl} liveLabel={`Open ${p.name} in a new tab`}>
                      <h4
                        className={p.kind === "repo" ? "text-[15px] font-bold" : "text-[17px] font-black"}
                        style={{ fontFamily: p.kind === "repo" ? MONO : DISPLAY, color: INK }}
                      >
                        {p.name}
                      </h4>
                      <p className="text-[12px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
                        {p.blurb}
                      </p>
                      {p.repoUrl ? (
                        // The content wrapper (z-20) already sits above the card's stretched
                        // live-link overlay (z-10), so this stays independently clickable to
                        // the repo even when the whole card already opens the live site.
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-hover
                          className="mt-auto w-fit self-start text-[11px] font-bold hover:underline"
                          style={{ fontFamily: MONO, color: ACCENT }}
                        >
                          SOURCE -&gt;
                        </a>
                      ) : p.liveUrl ? (
                        // Decorative only: the whole card is already the link in this case.
                        <span className="mt-auto w-fit text-[11px] font-bold" style={{ fontFamily: MONO, color: ACCENT }}>
                          VISIT -&gt;
                        </span>
                      ) : null}
                    </HardCard>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div style={{ borderTop: `2px solid ${INK}` }} />

        {/* Experience */}
        <section id="experience" className="py-12">
          <div className="mb-5 flex items-center gap-3.5">
            <Badge n="03" />
            <h2 className="text-[30px] font-black" style={{ fontFamily: DISPLAY }}>
              EXPERIENCE
            </h2>
          </div>
          <div className="flex flex-col gap-14">
            {previewExperience.map((company) => (
              <article key={company.id} className="grid gap-5 md:grid-cols-[minmax(0,13rem)_1fr] md:gap-10">
                {/* Sticky while this company's roles scroll past — same pattern as
                    the live site's ExperienceSection, reskinned for this theme. */}
                <div className="flex flex-col gap-2.5 md:sticky md:top-20 md:self-start">
                  <span
                    aria-hidden="true"
                    className="block"
                    style={{
                      height: "1.5rem",
                      width: `calc(1.5rem * ${company.logoAspect})`,
                      background: INK,
                      WebkitMaskImage: `url(${company.logo})`,
                      maskImage: `url(${company.logo})`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskSize: "100% 100%",
                      maskSize: "100% 100%",
                    }}
                  />
                  <span className="text-[13px] font-bold" style={{ fontFamily: MONO }}>
                    {company.name.toUpperCase()}
                  </span>
                </div>

                <div className="flex flex-col">
                  {company.roles.map((r, i) => (
                    <div key={r.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-3.5">
                        <span className="text-[14px] font-bold" style={{ fontFamily: MONO }}>
                          {r.title.toUpperCase()}
                        </span>
                        <span className="text-[11px] font-bold" style={{ fontFamily: MONO, color: ACCENT }}>
                          {r.period.toUpperCase()}
                        </span>
                      </div>
                      {i < company.roles.length - 1 ? <div style={{ borderTop: `1px solid ${HAIRLINE}` }} /> : null}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div style={{ borderTop: `2px solid ${INK}` }} />

        {/* Beyond */}
        <section id="beyond" className="py-12">
          <div className="mb-7 flex items-center gap-3.5">
            <Badge n="04" />
            <h2 className="text-[30px] font-black" style={{ fontFamily: DISPLAY }}>
              BEYOND THE RESUME
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {previewBeyond.map((cluster) => (
              <div key={cluster.title}>
                <h3
                  className="mb-3 inline-block cursor-default bg-[var(--v1-bg)] px-2.5 py-1 text-[12px] font-bold transition-all duration-500 ease-out hover:bg-[var(--v1-ink)] hover:text-[var(--v1-bg)] hover:duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5"
                  style={{ fontFamily: MONO, border: `1.5px solid ${INK}`, borderRadius: 3 }}
                >
                  {cluster.title.toUpperCase()}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {cluster.items.map((item, idx) => (
                    <li key={idx} className="text-[12px] leading-relaxed" style={{ fontFamily: MONO, color: MUTED }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div style={{ borderTop: `2px solid ${INK}` }} />

        {/* Contact */}
        <footer id="contact" className="flex flex-wrap items-center gap-6 py-10 text-[12px] font-bold" style={{ fontFamily: MONO }}>
          <a href={`mailto:${previewContactSite.contact.email}`} data-cursor-hover style={{ color: ACCENT }}>
            {previewContactSite.contact.email}
          </a>
          <a href={previewContactSite.contact.github} target="_blank" rel="noopener noreferrer" data-cursor-hover>
            GITHUB -&gt;
          </a>
          <a href={previewContactSite.contact.linkedin} target="_blank" rel="noopener noreferrer" data-cursor-hover>
            LINKEDIN -&gt;
          </a>
        </footer>
      </div>
    </div>
  );
}
