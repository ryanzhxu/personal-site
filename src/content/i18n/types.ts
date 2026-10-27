export const locales = ["en", "zh-hk", "zh-cn"] as const;
export type Locale = (typeof locales)[number];

export type Dictionary = {
  locale: Locale;
  /** BCP-47 tag for the lang attribute. */
  htmlLang: string;
  /** How this locale names itself in the switcher. */
  nativeName: string;
  /** Root-relative prefix: "" for English, "/zh-hk" etc. */
  prefix: string;
  /** Displayed name. The Latin name is used in every locale. */
  displayName: string;

  meta: { title: string; description: string };

  nav: {
    work: string;
    experience: string;
    beyond: string;
    resume: string;
    contact: string;
    lab: string;
  };

  hero: {
    headline: string;
    subtext: string;
    readout: { label: string; value: string }[];
    /** One line on where he is from, which is also why the site is trilingual. */
    origin: string;
    viewProjects: string;
    resume: string;
  };

  work: {
    heading: string;
    /**
     * Takes the real number of projects. It used to be the literal "Eight",
     * and adding a ninth card made it wrong the same day I warned another
     * session that hardcoded counts on this site go stale — the quirky card
     * claimed "eight games" long after there were eighteen. A count nobody
     * types cannot drift.
     */
    intro: (count: number) => string;
    liveLabel: string;
    privateLabel: string;
    internalLabel: string;
    source: string;
    /** Accessible name for the whole-card link. */
    openInNewTab: (name: string) => string;
  };

  beyond: {
    heading: string;
    intro: string;
    /** Keyed by cluster id from beyond-resume.ts. */
    clusters: Record<string, { title: string; items: string[] }>;
  };

  experience: {
    heading: string;
    intro: string;
    /** Keyed by company id from experience.ts. */
    locations: Record<string, string>;
    /** Keyed by role id from experience.ts. */
    roles: Record<string, { title: string; period: string; description: string }>;
  };

  curiosity: {
    heading: string;
    intro: string;
    /** Keyed by id from curiosity.ts. */
    items: Record<string, { title: string; body: string }>;
  };

  colophon: {
    heading: string;
    intro: string;
    /** Keyed by the ids in colophon.ts. */
    entries: Record<string, { title: string; body: string }>;
    /** Label preceding each measured figure. */
    measuredLabel: string;
    /** Link text from the contact section. */
    link: string;
    footnote: string;
  };

  cities: {
    heading: string;
    intro: string;
    /** Keyed by id from four-cities.ts. `fact` is the city, `mine` is his. */
    items: Record<string, { name: string; fact: string; mine: string }>;
  };

  contact: { heading: string; github: string; linkedin: string; resume: string };

  resume: {
    heading: string;
    downloadPdf: string;
    skills: string;
    experience: string;
    education: string;
    /** Shown on non-English locales: the resume body stays in English. */
    languageNote: string | null;
  };

  /** Project prose, keyed by slug. Structure stays in projects.ts. */
  projects: Record<string, string>;

  switcher: { label: string };
  /** Accessible label for the light/dark toggle. */
  themeToggle: string;
};
