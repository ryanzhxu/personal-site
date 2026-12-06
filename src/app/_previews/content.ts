/**
 * Shared content for the /v1, /v2, /v3 redesign preview routes.
 *
 * Deliberately NOT sourced from `@/content/projects` or `@/content/i18n`:
 * these previews carry the trimmed, business-oriented one-liners and the
 * de-introduced Experience/Beyond sections that haven't been decided on for
 * the real site yet. Keeping this local avoids touching production content
 * while the direction is still being picked.
 *
 * Delete this whole `_previews` directory (ignored by the router, so it's
 * not a live route) once the comparison is done, win or lose.
 */

export type PreviewCategory = "Games & Fun" | "Civic & Utility" | "Finance & Trading" | "AI & Automation";

export type PreviewProject = {
  slug: string;
  name: string;
  kind: "product" | "repo";
  category: PreviewCategory;
  blurb: string;
  liveUrl?: string;
  repoUrl?: string;
};

const GITHUB = "https://github.com/ryanzhxu";

export const previewProjects: PreviewProject[] = [
  { slug: "quirky", name: "Quirky", kind: "product", category: "Games & Fun", blurb: "A free hub of daily puzzles and browser games that opens and plays instantly, with no account needed.", liveUrl: "https://quirky.gg/" },
  { slug: "vancouver-bus-map", name: "Vancouver Bus Map", kind: "product", category: "Civic & Utility", blurb: "Shows exactly where every bus in Metro Vancouver is, in real time.", liveUrl: "https://vanbus.ryanxu.dev/", repoUrl: `${GITHUB}/vancouver-bus-map` },
  { slug: "courtly", name: "Courtly", kind: "product", category: "Civic & Utility", blurb: "Builds a fair, ready-to-share playing schedule for a group sport in a couple of taps.", liveUrl: "https://courtly.ryanxu.dev/", repoUrl: `${GITHUB}/badminton-scheduler` },
  { slug: "maplebenefits", name: "MapleBenefits", kind: "product", category: "Civic & Utility", blurb: "Tells Canadians which government benefits they actually qualify for, and what each one is worth.", liveUrl: "https://maplebenefits.pages.dev" },
  { slug: "neon-keep", name: "Neon Keep", kind: "product", category: "Games & Fun", blurb: "A small neon-lit arcade with two original games, built for a quiet evening.", liveUrl: "https://neon-keep.ryanxu.dev/", repoUrl: `${GITHUB}/neon-keep` },
  { slug: "personality", name: "Personality", kind: "product", category: "Games & Fun", blurb: "A short quiz that reveals the secondary personality type hiding in your result.", liveUrl: "https://personality.ryanxu.dev/", repoUrl: `${GITHUB}/typetest` },
  { slug: "finance-monorepo", name: "finance-monorepo", kind: "repo", category: "Finance & Trading", blurb: "A research console for screening and evaluating stocks, with a public dashboard to explore.", liveUrl: "https://finance-web-ui.pages.dev", repoUrl: `${GITHUB}/finance-monorepo` },
  { slug: "ai-learning-inbox", name: "ai-learning-inbox", kind: "repo", category: "AI & Automation", blurb: "Turns the daily flood of AI news into a short, reviewable reading list.", repoUrl: `${GITHUB}/ai-learning-inbox` },
  { slug: "career-intel", name: "career-intel", kind: "repo", category: "AI & Automation", blurb: "Checks whether you actually qualify for a job before ranking how relevant it is." },
  { slug: "personal-finance-hub", name: "personal-finance-hub", kind: "repo", category: "Finance & Trading", blurb: "A personal finance app that starts from what you own and owe, not a transaction feed." },
  { slug: "position-lens", name: "position-lens", kind: "repo", category: "Finance & Trading", blurb: "A read-only portfolio reviewer that reports on real holdings without being able to trade." },
  { slug: "threads-autoposter", name: "threads-autoposter", kind: "repo", category: "AI & Automation", blurb: "Drafts, schedules, and publishes Threads posts, with AI-generated copy suggestions." },
  { slug: "robofolio", name: "robofolio", kind: "repo", category: "Finance & Trading", blurb: "Two small, self-funded trading experiments, run on their own money and isolated from any real portfolio.", repoUrl: `${GITHUB}/robofolio` },
];

/** Anything with a live site or a public repo first; demo-only private tools last. Stable within each group. */
function sourceFirst(projects: PreviewProject[]): PreviewProject[] {
  return [...projects.filter((p) => p.liveUrl || p.repoUrl), ...projects.filter((p) => !p.liveUrl && !p.repoUrl)];
}

const CATEGORY_ORDER: PreviewCategory[] = ["Games & Fun", "Civic & Utility", "Finance & Trading", "AI & Automation"];

/** Same source-first rule, applied within each category rather than across the whole grid. */
export const previewProjectsByCategory: { category: PreviewCategory; projects: PreviewProject[] }[] = CATEGORY_ORDER.map(
  (category) => ({ category, projects: sourceFirst(previewProjects.filter((p) => p.category === category)) }),
);

/**
 * Grouped by company, reusing the real `logo`/`logoAspect` already sourced
 * and documented in `@/content/experience` (public-domain Wikimedia marks,
 * minified, rendered as a currentColor CSS mask — see that file's comments
 * for why PSPC uses the Canada wordmark rather than its own FIP signature).
 * Only title/period text is local to these previews.
 */
export type PreviewRole = { title: string; period: string };
export type PreviewCompany = { id: string; name: string; logo: string; logoAspect: number; roles: PreviewRole[] };

export const previewExperience: PreviewCompany[] = [
  {
    id: "trulioo",
    name: "Trulioo",
    logo: "/logos/trulioo.svg",
    logoAspect: 137 / 35,
    roles: [
      { title: "Software Engineer II", period: "Feb 2025 – Present" },
      { title: "Junior Software Engineer", period: "Apr 2023 – Jan 2025" },
      { title: "Junior Software Engineer, Co-op", period: "May – Dec 2022" },
    ],
  },
  {
    id: "ubc",
    name: "The University of British Columbia",
    logo: "/logos/ubc.svg",
    logoAspect: 495.65732 / 110,
    roles: [{ title: "Teaching Assistant, CPSC 213", period: "Jan – Apr 2023" }],
  },
  {
    id: "pspc",
    name: "Public Services and Procurement Canada",
    logo: "/logos/canada.svg",
    logoAspect: 144 / 34,
    roles: [{ title: "Web Application Developer, Co-op", period: "Sep 2021 – Apr 2022" }],
  },
];

export const previewBeyond = [
  {
    title: "Engineering judgment",
    items: [
      "Predicted a per-test timing effect before implementing it, then confirmed the measured result matched the prediction.",
      "Ran a related performance experiment that produced no timing benefit, and reported that honestly rather than quietly dropping it.",
      "Retracted an AI-sourced bug report after verifying the agent had analyzed a stale branch.",
      "Diagnosed an intermittent cancellation-test failure by measuring both code paths directly, then fixed the underlying race instead of adding retries.",
    ],
  },
  {
    title: "Signal and noise",
    items: [
      "Changed error-log severity defaults so future error codes stay quiet unless deliberately classified as alert-worthy.",
      "Corrected timeout test scenarios to exercise the real client-timeout path rather than only mocked delay behavior.",
    ],
  },
  {
    title: "Systems and influence",
    items: [
      "Built a reusable scenario-alignment audit workflow spanning canonical docs, mock routing, end-to-end calls, and assertions.",
      "Built reproducible regression scenarios for non-deterministic AI behaviour: retries, malformed and empty responses, missing grounding, and provider-specific protocol differences.",
      "Influenced technical decisions through dependency mapping, explicit tradeoffs, reproducible investigation, and code review — including correcting course when the evidence changed.",
    ],
  },
];

export { site as previewContactSite } from "@/content/site";
