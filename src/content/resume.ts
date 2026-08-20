/**
 * Resume content, held in the repo rather than read from disk at build time.
 *
 * The canonical source is the North America General → Cloud/Backend/Production
 * AI Hybrid variant in Ryan's local resume package. That path is outside this
 * repo and outside any build machine, so a deploy cannot read it — the content
 * has to be copied in and re-copied whenever the resume changes.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * NOT YET TRANSCRIBED — BLOCKED.
 *
 * Reading the canonical file failed with EPERM: macOS withholds access to
 * ~/Documents from this process, so the text could not be copied in. The
 * structure below is real and the page renders from it; the content is
 * missing and must be filled in before launch. `/resume` renders an explicit
 * placeholder while `sections` is empty rather than pretending to be complete.
 *
 * The matching PDF could not be copied into public/resume/ for the same
 * reason, so `site.resume.pdfPath` currently points at a file that is not
 * there. The download link is hidden until it exists.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type ResumeEntry = {
  role: string;
  organization: string;
  period: string;
  location?: string;
  bullets: string[];
};

export type ResumeSection = {
  id: string;
  title: string;
  entries: ResumeEntry[];
};

export const resumeSummary: string | null = null;

export const resumeSections: ResumeSection[] = [];

/** True once the PDF has actually been copied into public/resume/. */
export const resumePdfAvailable = false;
