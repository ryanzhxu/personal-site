/**
 * The 7 confirmed projects.
 *
 * How each one is allowed to be presented was decided deliberately, per
 * project, on privacy grounds — see `presentation` below. Do not "upgrade" a
 * project from `demo` to `embed` for visual consistency; the four private
 * tools touch real personal data, real billing, or a real third-party OAuth
 * account, and that is the whole reason they are demo-only.
 */

export type Presentation =
  /** Safe to iframe on click. Public, no personal data behind it. */
  | "embed"
  /** Public and linkable, but must not be embedded as "try it". */
  | "link"
  /** Never live. Screenshot or clip only. */
  | "demo";

export type Project = {
  slug: string;
  name: string;
  blurb: string;
  stack: string[];
  presentation: Presentation;
  /** Public URL, when there is one that is safe to surface. */
  liveUrl?: string;
  repoUrl?: string;
  /** Path under public/ to a captured still. */
  image?: string;
  private: boolean;
};

const GITHUB = "https://github.com/ryanzhxu";

export const projects: Project[] = [
  {
    slug: "finance-monorepo",
    name: "finance-monorepo",
    blurb:
      "Market analysis console: an analyst and screener service behind a Cloudflare Worker API, with a deployed React frontend for research and service health.",
    stack: ["Python", "React", "Cloudflare Workers"],
    presentation: "embed",
    liveUrl: "https://finance-web-ui.pages.dev",
    repoUrl: `${GITHUB}/finance-monorepo`,
    image: "/projects/finance-monorepo-homepage.png",
    private: false,
  },
  {
    slug: "badminton-scheduler",
    name: "badminton-scheduler",
    blurb:
      "Rotation scheduler for a recurring badminton group: balances courts, players, and team-conflict rules, then generates and tracks each week's matches.",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "link",
    // Link-out only, never embedded: this deployment holds a real group's real
    // schedule, so an embedded "try it" would let a stranger edit live data.
    //
    // OPEN QUESTION, flagged 2026-08-19 and not yet resolved: this URL lands
    // on a page carrying an employer wordmark and an "INTERNAL TOOLS" label.
    // The card thumbnail was cropped to remove that branding, but the link
    // itself still leads there. Decide before launch whether to keep the link,
    // rebrand the deployment, or move it to a neutral URL.
    liveUrl: "https://trulioo-badminton.onrender.com",
    repoUrl: `${GITHUB}/badminton-scheduler`,
    image: "/projects/badminton-scheduler-homepage.png",
    private: false,
  },
  {
    slug: "ai-learning-inbox",
    name: "ai-learning-inbox",
    blurb:
      "Captures AI-related posts as they appear and turns each one into a short summary plus a why-it-matters note, so a feed becomes a reviewable reading queue.",
    stack: ["TypeScript", "Cloudflare Workers"],
    // Demo only: its own README labels it a private internal tool.
    presentation: "demo",
    repoUrl: `${GITHUB}/ai-learning-inbox`,
    private: false,
  },

  // --- Private repos -------------------------------------------------------
  // FIRST-DRAFT COPY. These blurbs were written fresh for a public audience
  // rather than lifted from internal READMEs, which carry framing not meant
  // for outside readers. They still want a deliberate writing pass before
  // launch — do not silently embellish them in the meantime.
  {
    slug: "career-intel",
    name: "career-intel",
    blurb:
      "Career intelligence platform that searches authorized job sources and applies hard eligibility gates before any similarity ranking, so results are filtered by what you actually qualify for rather than by keyword overlap.",
    stack: ["TypeScript", "Next.js", "Prisma"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "personal-finance-hub",
    name: "personal-finance-hub",
    blurb:
      "Balance-sheet-first personal finance app: models what is owned and owed as the primary view, instead of treating transaction history as the center of gravity.",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "position-lens",
    name: "position-lens",
    blurb:
      "Read-only portfolio review worker. Produces a deterministic after-close review from a point-in-time snapshot — deliberately not a trading system, and it cannot place an order.",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "threads-autoposter",
    name: "threads-autoposter",
    blurb:
      "Drafting, scheduling, and publishing pipeline for Threads, with generated copy suggestions and the full OAuth wiring needed to post on a real account.",
    stack: ["TypeScript", "Gemini API", "Meta OAuth"],
    presentation: "demo",
    private: true,
  },
];
