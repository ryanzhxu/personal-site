import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  htmlLang: "en",
  nativeName: "EN",
  prefix: "",
  displayName: "Ryan Xu",

  meta: {
    title: "Ryan Xu — Backend & Applied AI Engineer",
    description:
      "Software engineer working on cloud infrastructure, production AI systems, and regulated-grade backend tooling.",
  },

  nav: { work: "Work", beyond: "Beyond", resume: "Resume", contact: "Contact" },

  hero: {
    headline: "Backend. Applied AI. Fintech-grade reliability.",
    subtext:
      "Cloud infrastructure, production AI systems, and regulated-grade backend tooling, written to be read and to be trusted.",
    readout: [
      { label: "Role", value: "Software engineer" },
      { label: "Focus", value: "Backend / platform" },
      { label: "Also", value: "Applied AI, fintech" },
    ],
    viewProjects: "View projects",
    resume: "Resume",
  },

  work: {
    heading: "Work",
    intro:
      "Eight projects. The live ones open in a new tab; the rest show a preview, depending on what each one touches.",
    liveLabel: "Live · opens in a new tab",
    privateLabel: "Private · preview only",
    internalLabel: "Internal · preview only",
    source: "Source ↗",
    openInNewTab: (name) => `Open ${name} in a new tab`,
  },

  beyond: {
    heading: "Beyond the resume",
    intro:
      "The parts of the job a bullet list tends to flatten: what got measured before it got built, what got reported when it didn't work, and what got left quieter for everyone after.",
    clusters: {
      "engineering-judgment": {
        title: "Engineering judgment",
        items: [
          "Predicted a per-test timing effect before implementing it, then confirmed the measured result matched the prediction.",
          "Ran a related performance experiment that produced no timing benefit, and reported that honestly rather than quietly dropping it.",
          "Retracted an AI-sourced bug report after verifying the agent had analyzed a stale branch.",
          "Diagnosed an intermittent cancellation-test failure by measuring both code paths directly, then fixed the underlying race instead of adding retries.",
        ],
      },
      "signal-and-noise": {
        title: "Signal and noise",
        items: [
          "Changed error-log severity defaults so future error codes stay quiet unless deliberately classified as alert-worthy.",
          "Corrected timeout test scenarios to exercise the real client-timeout path rather than only mocked delay behavior.",
        ],
      },
      "systems-and-influence": {
        title: "Systems and influence",
        items: [
          "Built a reusable scenario-alignment audit workflow spanning canonical docs, mock routing, end-to-end calls, and assertions.",
          "Authored the initial agent guidance and AI-engineering workflows; peers later maintained those artifacts as provider, timeout, recovery, summary, and source-collection behavior evolved.",
          "Influenced technical decisions through dependency mapping, explicit tradeoffs, reproducible investigation, and code review — including correcting course when the evidence changed.",
        ],
      },
    },
  },

  contact: { heading: "Contact", github: "GitHub ↗", resume: "Resume" },

  resume: {
    heading: "Resume",
    downloadPdf: "Download PDF",
    skills: "Technical skills",
    experience: "Experience",
    education: "Education",
    languageNote: null,
  },

  projects: {
    "finance-monorepo":
      "Market analysis console: an analyst and screener service behind a Cloudflare Worker API, with a deployed React frontend for research and service health.",
    "badminton-scheduler":
      "Rotation scheduler for a recurring badminton group: balances courts, players, and team-conflict rules, then generates and tracks each week's matches.",
    "orbit":
      "A hub of eight browser games and tools — daily puzzles, quizzes, and calculators. No build step, no backend, no account, no downloads: open it and it runs.",
    "ai-learning-inbox":
      "Captures AI-related posts as they appear and turns each one into a short summary plus a why-it-matters note, so a feed becomes a reviewable reading queue.",
    "career-intel":
      "Career intelligence platform that searches authorized job sources and applies hard eligibility gates before any similarity ranking, so results are filtered by what you actually qualify for rather than by keyword overlap.",
    "personal-finance-hub":
      "Balance-sheet-first personal finance app: models what is owned and owed as the primary view, instead of treating transaction history as the center of gravity.",
    "position-lens":
      "Read-only portfolio review worker. Produces a deterministic after-close review from a point-in-time snapshot — deliberately not a trading system, and it cannot place an order.",
    "threads-autoposter":
      "Drafting, scheduling, and publishing pipeline for Threads, with generated copy suggestions and the full OAuth wiring needed to post on a real account.",
  },

  switcher: { label: "Language" },
  themeToggle: "Switch between light and dark",
};
