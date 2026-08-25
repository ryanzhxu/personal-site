/**
 * The 8 confirmed projects.
 *
 * How each one is allowed to be presented was decided deliberately, per
 * project, on privacy grounds — see `presentation` below. Do not "upgrade" a
 * project from `demo` to `link` for visual consistency; the four private
 * tools touch real personal data, real billing, or a real third-party OAuth
 * account, and that is the whole reason they are demo-only.
 */

export type Presentation =
  /** Public and safe to send a visitor to. The card opens it in a new tab. */
  | "link"
  /** Never live. Screenshot or clip only, no link anywhere on the card. */
  | "demo";

/**
 * Note on a decision this type used to encode: `finance-monorepo` was
 * originally embedded live in an iframe, and `badminton-scheduler` was
 * explicitly barred from that because its deployment holds a real group's real
 * schedule — an embedded "try it" would have let a stranger edit live data.
 *
 * Nothing is embedded any more (cards open in a new tab instead), so the
 * distinction no longer needs a separate value. The safety reasoning still
 * stands and is why the four private tools remain `demo` with no URL at all.
 */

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
  /**
   * Path under public/ to a short muted clip played on hover. Optional: a
   * project without one simply keeps its still. Should be landscape to match
   * the card, and a few seconds of the app actually being used — a title card
   * or promo shot adds weight without showing anything.
   */
  clip?: string;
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
    presentation: "link",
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
    // The employer-branding concern on this destination was raised with Ryan
    // and he confirmed this URL, so the live link stays as-is. The card
    // thumbnail remains cropped.
    liveUrl: "https://trulioo-badminton.onrender.com/",
    repoUrl: `${GITHUB}/badminton-scheduler`,
    image: "/projects/badminton-scheduler-homepage.png",
    private: false,
  },
  {
    slug: "quirky",
    name: "quirky",
    blurb: "",
    stack: ["Vanilla JS", "PWA", "Cloudflare Pages"],
    presentation: "link",
    // Pure client-side: no build step, no backend, no API keys, and verified to
    // make no outbound network calls at all. That is what makes it the one
    // project safe to embed live, if an embed is ever reintroduced.
    //
    // Renamed from "orbit" (playorbit.pages.dev) in the Quirky rebrand. The old
    // host still 301s here, but the card points at the canonical domain.
    liveUrl: "https://quirky.gg/",
    // No repoUrl: the repo is still local-only with no remote configured, so
    // ryanzhxu/quirky does not exist. Pointing at it produced a 404 behind the
    // card's "Source" link. Restore this line once the repo is pushed.
    image: "/projects/quirky-homepage.png",
    clip: "/projects/quirky.mp4",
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
  // Blurbs live in the locale dictionaries, not here. They were rewritten in a
  // deliberate pass against each repo's own README, so they describe what the
  // code actually does. Two accuracy notes worth preserving:
  //   - threads-autoposter publishes in DRY-RUN by default and its Threads
  //     OAuth is wiring points, not a live posting integration. An earlier
  //     blurb claimed it posts to a real account. It does not, by default.
  //   - position-lens has no order endpoint at all. That is a design decision
  //     worth stating, not a limitation to hide.
  // Do not embellish these. They are claims about real systems.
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
