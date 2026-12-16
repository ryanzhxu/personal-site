/**
 * The 13 confirmed projects.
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
 * originally embedded live in an iframe, and the badminton scheduler was
 * explicitly barred from that because its deployment holds a real group's real
 * schedule — an embedded "try it" would have let a stranger edit live data.
 *
 * Nothing is embedded any more (cards open in a new tab instead), so the
 * distinction no longer needs a separate value. The safety reasoning still
 * stands and is why the four private tools remain `demo` with no URL at all.
 */

/**
 * Two different kinds of thing share this grid, and they are named by
 * different rules.
 *
 * "product" — a real product with a brand. Quirky, Courtly and MapleBenefits
 * each capitalise their own name in their <title> and og:site_name, so writing
 * them lowercase here was not a style choice, it was getting their names
 * wrong. Chicago initial-caps all-lowercase brand names for readability and
 * keeps internal capitals, which is why MapleBenefits keeps its B.
 *
 * "repo" — a repository identifier. Lowercase-hyphenated IS the name; there is
 * no brand to capitalise. "Personal-Finance-Hub" would be inventing one.
 *
 * The card sets products in the proportional face and repos in monospace, so
 * the typography encodes the distinction instead of flattening it.
 */
export type ProjectKind = "product" | "repo";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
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

/**
 * Card order is deliberate, not chronological. Farewatch leads by request.
 * After that, the two a visitor can click and understand immediately follow:
 * quirky is live and playable in one tap, courtly is live and explains itself
 * in a sentence. The private tools come last, because a card nobody can open
 * is a weaker opening than one they can.
 */
export const projects: Project[] = [
  {
    slug: "farewatch",
    name: "Farewatch",
    kind: "product",
    blurb: "",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "link",
    liveUrl: "https://farewatch.ryanxu.dev/",
    repoUrl: `${GITHUB}/farewatch`,
    // A designed card, not a screenshot: the subscribe page itself is mostly a
    // plain form, so this states the product's promise and shows a sample
    // deal instead, using the project's own two-tone wordmark and palette.
    image: "/projects/farewatch.png",
    private: false,
  },
  {
    slug: "quirky",
    name: "Quirky",
    kind: "product",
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
    slug: "vancouver-bus-map",
    name: "Vancouver Bus Map",
    kind: "product",
    blurb: "",
    stack: ["TypeScript", "Cloudflare Workers", "Durable Objects", "MapLibre"],
    presentation: "link",
    // A product, not a repo, by this file's own test: the deployed page titles
    // itself "Vancouver Bus Map" in initial caps and it owns a subdomain. The
    // repository keeps the lowercase-hyphenated name, which is why the Source
    // link and the card title disagree — that is correct, they are different
    // things.
    liveUrl: "https://vanbus.ryanxu.dev/",
    repoUrl: `${GITHUB}/vancouver-bus-map`,
    // A live screenshot rather than a designed card, which is the exception
    // here and earns it: the subject IS the picture. 490-odd bus markers over
    // a recognisable Vancouver reads at 346x195 where a wordmark would say
    // less. Captured zoomed to downtown on purpose — the full-region view puts
    // every marker below two pixels and the fleet turns to noise.
    //
    // It carries the usual screenshot cost: a live bus count and a "24s ago"
    // are baked into the PNG where no script can catch them drifting. Both are
    // illegible at card size, and neither is a claim the blurb repeats.
    image: "/projects/vancouver-bus-map.png",
    private: false,
  },
  {
    slug: "courtly",
    name: "Courtly",
    kind: "product",
    blurb: "",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "link",
    // Renamed from badminton-scheduler in August 2026. The repository kept its
    // old name; only the product was renamed.
    //
    // The previous entry here carried two comments that the rename made false,
    // and both are deleted rather than reworded: one warned about employer
    // branding on the destination, which no longer applies now that it is
    // Ryan's own domain, and one said the deployment holds a real group's real
    // schedule, which describes the internal build rather than this public one.
    // Courtly requires no signup and stores no group's data.
    liveUrl: "https://courtly.ryanxu.dev/",
    repoUrl: `${GITHUB}/badminton-scheduler`,
    // The product's own OG card, cropped 1512x794 to 1412x794 so the 16:9 card
    // box crops nothing. Deliberately not a screenshot: this image is designed,
    // states what the tool does, and stays legible at thumbnail size.
    image: "/projects/courtly.png",
    private: false,
  },
  {
    slug: "maplebenefits",
    name: "MapleBenefits",
    kind: "product",
    blurb: "",
    stack: ["Next.js", "TypeScript", "Cloudflare Pages"],
    presentation: "link",
    // A homepage screenshot, 1120x630 — unlike courtly, which uses its own
    // designed OG card. Checked at the size it actually renders (346x195)
    // rather than judged full-size: this hero is large-type and mostly
    // whitespace, so the wordmark and headline survive the downscale where a
    // denser screenshot would turn to mush. The general preference here is
    // still a designed card; this page just happens to reduce well.
    //
    // Two known costs. A screenshot of a live homepage goes stale at the next
    // redesign. And this one shows a "75 benefits covered" pill — the same
    // hardcoded count deliberately removed from the blurb — now baked into a
    // PNG, where no script can catch it drifting. It is illegible at card
    // size so no visitor reads it, but text inside an image is the one place
    // this site cannot check its own claims.
    liveUrl: "https://getmaplebenefits.ca",
    // No repoUrl: the repo is local-only with no remote configured (as quirky).
    image: "/projects/maplebenefits.png",
    private: false,
  },
  {
    slug: "neon-keep",
    name: "Neon Keep",
    kind: "product",
    blurb: "",
    stack: ["Vanilla JS", "GitHub Pages"],
    presentation: "link",
    liveUrl: "https://neon-keep.ryanxu.dev/",
    repoUrl: `${GITHUB}/neon-keep`,
    image: "/projects/neon-keep.png",
    private: false,
  },
  {
    slug: "personality",
    name: "Personality",
    kind: "product",
    blurb: "",
    stack: ["Vanilla JS", "Cloudflare Pages"],
    presentation: "link",
    liveUrl: "https://personality.ryanxu.dev/",
    repoUrl: `${GITHUB}/typetest`,
    // The site's own root social card: dark, on-brand, and states the promise
    // in one line, so it stays legible at thumbnail size the way a homepage
    // screenshot of this page's mostly-whitespace intro would not.
    image: "/projects/personality.png",
    private: false,
  },
  {
    slug: "finance-monorepo",
    name: "finance-monorepo",
    kind: "repo",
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
    slug: "ai-learning-inbox",
    name: "ai-learning-inbox",
    kind: "repo",
    blurb:
      "Captures AI-related posts as they appear and turns each one into a short summary plus a why-it-matters note, so a feed becomes a reviewable reading queue.",
    stack: ["TypeScript", "Cloudflare Workers"],
    // Demo only: its own README labels it a private internal tool.
    presentation: "demo",
    repoUrl: `${GITHUB}/ai-learning-inbox`,
    private: false,
  },
  {
    slug: "career-intel",
    name: "career-intel",
    kind: "repo",
    blurb:
      "Career intelligence platform that searches authorized job sources and applies hard eligibility gates before any similarity ranking, so results are filtered by what you actually qualify for rather than by keyword overlap.",
    stack: ["TypeScript", "Next.js", "Prisma"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "personal-finance-hub",
    name: "personal-finance-hub",
    kind: "repo",
    blurb:
      "Balance-sheet-first personal finance app: models what is owned and owed as the primary view, instead of treating transaction history as the center of gravity.",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "position-lens",
    name: "position-lens",
    kind: "repo",
    blurb:
      "Read-only portfolio review worker. Produces a deterministic after-close review from a point-in-time snapshot — deliberately not a trading system, and it cannot place an order.",
    stack: ["TypeScript", "Cloudflare Workers"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "threads-autoposter",
    name: "threads-autoposter",
    kind: "repo",
    blurb:
      "Drafting, scheduling, and publishing pipeline for Threads, with generated copy suggestions and the full OAuth wiring needed to post on a real account.",
    stack: ["TypeScript", "Gemini API", "Meta OAuth"],
    presentation: "demo",
    private: true,
  },
  {
    slug: "robofolio",
    name: "robofolio",
    kind: "repo",
    blurb:
      "Two isolated, no-human-in-the-loop paper-trading strategies against the IBKR API — a systematic approach and a signal-reactive one fed by finance-monorepo — each on its own fixed starting allocation with an automatic drawdown kill switch, fully separate from any real portfolio.",
    stack: ["Python", "IBKR API"],
    // Demo only, deliberately: an autonomous trading system is not something
    // to link out to live, even on paper money. The repo itself is public.
    presentation: "demo",
    repoUrl: `${GITHUB}/robofolio`,
    private: false,
  },
];
