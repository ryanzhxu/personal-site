/**
 * Resume content, held in the repo rather than read from disk at build time.
 *
 * The canonical source is the North America General → Cloud/Backend/Production
 * AI Hybrid variant of Ryan's resume package. That path sits outside this repo
 * and outside any build machine, so a deploy cannot read it — content has to be
 * copied in here, and re-copied whenever the resume changes.
 *
 * DELIBERATE OMISSION: the source resume carries a phone number. It is left out
 * of this file on purpose — Ryan chose to keep it off the public page, where it
 * would be scraped. Do not add it back. (The downloadable PDF still contains
 * it; that was a separate, explicit decision.)
 *
 * ─────────────────────────────────────────────────────────────────────────
 * NOT YET TRANSCRIBED — waiting on the source file.
 * The shape below is final; only the values are missing. `/resume` renders a
 * visible placeholder while `resumeExperience` is empty, so the page can never
 * look finished before the content is really there.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type ResumeHeader = {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
};

export type SkillGroup = {
  category: string;
  items: string;
};

/** One position. An organization can hold several, as a promotion track. */
export type ResumeRole = {
  role: string;
  period: string;
  bullets: string[];
};

export type ResumeOrg = {
  organization: string;
  location: string;
  roles: ResumeRole[];
};

export type ResumeEducation = {
  institution: string;
  credential: string;
  year: string;
};

export const resumeHeader: ResumeHeader | null = null;

export const resumeProfile: string | null = null;

export const resumeSkills: SkillGroup[] = [];

export const resumeExperience: ResumeOrg[] = [];

export const resumeEducation: ResumeEducation[] = [];

/** Flip to true once the PDF actually exists in public/resume/. */
export const resumePdfAvailable = false;
