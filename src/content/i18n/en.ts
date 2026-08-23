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

  contact: { heading: "Contact", github: "GitHub ↗", linkedin: "LinkedIn ↗", resume: "Resume" },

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
      "Job search that checks eligibility before relevance — hard gates run before any similarity scoring. Every result carries its evidence, gaps, and provenance, plus an honest note on what the run did not cover.",
    "personal-finance-hub":
      "Balance-sheet-first personal finance, built around one question: what should I do now? It leads with what is owned and owed rather than a scrolling transaction feed.",
    "position-lens":
      "Read-only portfolio review. It turns a point-in-time snapshot into a deterministic after-close report, requesting outside research only when a position warrants it. There is no order endpoint, by design.",
    "threads-autoposter":
      "Drafting, scheduling, and publishing for Threads. Built to be exercisable before real credentials exist: publishing runs dry by default, and copy generation falls back to deterministic placeholders when no API key is set.",
  },

  switcher: { label: "Language" },
  themeToggle: "Switch between light and dark",
};
