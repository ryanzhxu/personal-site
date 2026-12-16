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

  nav: { work: "Work", experience: "Experience", beyond: "Beyond", resume: "Resume", contact: "Contact", lab: "rxlab" },

  hero: {
    headline: "Software engineer, backend and applied AI.",
    subtext:
      "Cloud infrastructure, production AI systems, and identity tooling for regulated environments.",
    readout: [
      { label: "Role", value: "Software engineer" },
      { label: "Focus", value: "Backend / platform" },
      { label: "Also", value: "Applied AI, fintech" },
    ],
    origin:
      "Born in Toronto, part of a childhood in Guangzhou, grew up in Vancouver. Native Cantonese speaker — which is why this site reads in three languages.",
    viewProjects: "View projects",
    resume: "Resume",
  },

  work: {
    heading: "Work",
    intro: (count) =>
      `${count} projects. The live ones open in a new tab; the rest show a preview, depending on what each one touches.`,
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
          "Built reproducible regression scenarios for non-deterministic AI behaviour: retries, malformed and empty responses, missing grounding, and provider-specific protocol differences.",
          "Influenced technical decisions through dependency mapping, explicit tradeoffs, reproducible investigation, and code review — including correcting course when the evidence changed.",
        ],
      },
    },
  },

  experience: {
    heading: "Experience",
    intro:
      "Three years at an identity-verification company, from co-op to Software Engineer II, plus a term teaching the systems course that explains why any of it works.",
    locations: {
      trulioo: "Vancouver, Canada",
      ubc: "Vancouver, Canada",
      pspc: "Vancouver, Canada",
    },
    roles: {
      "trulioo-swe2": {
        title: "Software Engineer II",
        period: "Feb 2025 – Present",
        description:
          "Backend for AI-assisted business-entity and beneficial-ownership discovery: provider-backed APIs, grounded search, and the deterministic regression coverage that now gates every merge.",
      },
      "trulioo-junior": {
        title: "Junior Software Engineer",
        period: "Apr 2023 – Jan 2025",
        description:
          "A customer-facing verification microfrontend, and the event-driven persistence behind it — retries, sequencing, duplicate events, and eventual consistency.",
      },
      "trulioo-coop": {
        title: "Junior Software Engineer, Co-op",
        period: "May – Dec 2022",
        description:
          "Full-stack business-verification work across 88 tickets. Owned one feature end to end — web UI, microfrontend, SDK, and configuration — then filed the follow-on refactor unprompted. Closed the term prototyping a graph database that mapped company-ownership relationships from public registry data.",
      },
      "ubc-ta": {
        title: "Teaching Assistant, CPSC 213",
        period: "Jan – Apr 2023",
        description:
          "Introduction to Computer Systems: the course that takes students from high-level code down to assembly, memory layout, I/O devices, virtual processors, and concurrency. Supported roughly 470 students across three lecture sections — ran labs, held office hours, answered the course forum, graded, and invigilated.",
      },
      "pspc-coop": {
        title: "Web Application Developer, Co-op",
        period: "Sep 2021 – Apr 2022",
        description:
          "Internal web applications for regional government clients, backend and frontend. Reviewed teammates' pull requests, supported client requests directly, and shipped a full-stack feature spanning a jQuery form and a code-first migration that moved a foreign key between tables.",
      },
    },
  },

  curiosity: {
    heading: "Curiosity",
    intro:
      "Not work. I like understanding why a place ended up the way it did, and I hold it to the same standard as everything else here: causes in order, dates attached, and a clear line between what I have established and what I have not. American, because that is where I have been travelling. The cities that are mine are below.",
    items: {
      "first-freeway": {
        title: "America's first freeway still runs on 1940 rules",
        body: "The Arroyo Seco Parkway opened on 30 December 1940, between downtown Los Angeles and Pasadena. It is a National Historic Landmark, which means it was never modernised — stop signs at the on-ramps, no acceleration lanes. I spent a day driving Los Angeles in January 2026 and almost certainly never touched it.",
      },
      "cars-first": {
        title: "Why Los Angeles spreads and New York stacks",
        body: "New York's shape was set in the 19th century, before the car, on an island with nowhere to go but up — so it built density and rail. Los Angeles boomed exactly as mass car ownership arrived, in an open basin with no such constraint, so it built freeways instead. New York: density first, cars adapted to it. Los Angeles: cars first, the city adapted to them.",
      },
      "alaska": {
        title: "What separates Alaska is the reason it was sold",
        body: "Russia sold Alaska in 1867 for $7.2 million, partly against Crimean War debt and partly to keep it out of British hands. Britain held what is now British Columbia — and that same territory is what still separates Alaska from the rest of the country today.",
      },
    },
  },

  colophon: {
    heading: "Colophon",
    intro:
      "How this site is built, and what it cost. Numbers below are measured rather than claimed — the font weight is read off the built files each time the page is generated, so it cannot drift out of date.",
    measuredLabel: "Measured",
    link: "Colophon",
    footnote:
      "Everything here is a static file. There is no server, no database, and no account system, because a personal site needs none of those and each one would be something else to keep patched.",
    entries: {
      stack: {
        title: "Static, on purpose",
        body: "Next.js exported to plain files and served from Cloudflare's edge. No server runs my code when you load this page — the HTML was written once, at build time, and handed to you. It is the cheapest thing to host and the least there is to break.",
      },
      fonts: {
        title: "Chinese fonts, cut to size",
        body: "Serving Chinese means serving thousands of glyphs. The upstream families are around 125MB. A build script reads every Chinese character this site actually uses, subsets the fonts to exactly those, and a checker fails the build if new copy introduces a glyph the subsets do not carry. It has caught that four times.",
      },
      prefetch: {
        title: "A megabyte I shipped by accident",
        body: "The language switcher sits in the sticky header, so it is on screen at all times. Next prefetches links by default, which meant every English visitor quietly downloaded both Chinese routes and their fonts — a megabyte of glyphs for a page with no Chinese on it. Source inspection could never have found it; the requests only appear in a real browser after hydration. One property fixed it.",
      },
      languages: {
        title: "Three languages that disagree on purpose",
        body: "The Hong Kong and mainland versions are not the same text in different characters. Hong Kong writing code-switches — job listings there print 前端（Frontend）— so the Traditional version keeps English technical words inline. Mainland technical writing translates them, so the Simplified version says 后端, 微前端, 事件驱动. Identical wording would have read as foreign in one of the two.",
      },
      privacy: {
        title: "What this page knows about you",
        body: "No cookies, no fingerprinting, no third-party embeds, and no advertising or social scripts. A strict content-security policy names every origin allowed to run anything, which is short: this one, plus Cloudflare's privacy-preserving visitor counter. That policy blocked the counter itself for the first weeks, silently, until it was measured.",
      },
      motion: {
        title: "Motion you can turn off",
        body: "The cursor, the dot grid, the radar sweep and the section reveals all check whether your system asks for reduced motion, and render statically when it does. That is not a toggle buried in a menu — it follows the setting your operating system already has.",
      },
    },
  },

  cities: {
    heading: "Four cities",
    intro:
      "Four places I keep coming back to. Each has a reason it looks the way it does, and a reason it is mine — and they are not the same reason.",
    items: {
      toronto: {
        name: "Toronto",
        fact: "The Spadina Expressway was planned from the 1940s and cancelled on 3 June 1971, its northern stub already built. Toronto had the argument Vancouver had and landed somewhere else: it stopped one expressway, but the Gardiner and the Don Valley Parkway already existed, so the city lives with half the decision. Allen Road still ends where the fight did.",
        mine: "I was born here and left within a month. I did not come back for twenty-five years, and it still felt like somewhere I was from.",
      },
      guangzhou: {
        name: "Guangzhou",
        fact: "From 1757 to 1842 a Qing decree made it the only port where Westerners could legally trade. Foreign merchants were confined to the Thirteen Factories on the Pearl River and barred from the rest of the country. It had been a world port for centuries before Shenzhen existed.",
        mine: "Ten years of my childhood — kindergarten and part of primary school. I did not go back for eight years after leaving, and the first thing I recognised when I did was the food.",
      },
      vancouver: {
        name: "Vancouver",
        fact: "The only major North American city with no downtown freeway. In 1967 council approved an elevated eight-lane road along Carrall Street that would have levelled around 600 houses in Strathcona and carried a ten-metre overpass through Chinatown. Residents organised against it, the chair of the planning commission resigned in protest, and in 1968 it was voted down.",
        mine: "Elementary school through university, and every friend I have. Most of my life, and most of the decisions in it.",
      },
      "hong-kong": {
        name: "Hong Kong",
        fact: "Roughly three-quarters of the territory is mountain or protected country park — about 40% is parkland, protected by law since the 1970s — and only about 7% of the land is zoned for housing. The towers are not what happens when a lot of people arrive. They are what happens when a city keeps most of its land and stacks the rest.",
        mine: "It reached me across the border in Guangzhou, through news and drama and film, and taught me most of what I know about Cantonese culture before I ever set foot in it.",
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
    "maplebenefits":
      "A free, private tool for finding Canadian government benefits you might be missing. Answer a short questionnaire once, then see every federal and provincial benefit you may qualify for — ranked by estimated dollar value, each with plain-language reasons and how to apply. Trilingual in English, Traditional Chinese, and Simplified Chinese, with no signup and no tracking: your answers stay in the browser.",
    "finance-monorepo":
      "Market analysis console: an analyst and screener service behind a Cloudflare Worker API, with a deployed React frontend for research and service health.",
    "courtly":
      "A free rotation generator for racquet sports — badminton, pickleball, tennis, padel, table tennis. Paste a player list and it builds fair rounds: everyone plays, partners change, and the pairings you want kept apart stay apart. Every player opens the schedule on their own phone from one link, rather than crowding round the organiser's. It began as a tool for my own group.",
    "vancouver-bus-map":
      "A live map of every bus in Metro Vancouver, shaped by one constraint: TransLink allows 1,000 API requests per day per key. No browser ever calls TransLink — a single Durable Object owns every request, and a test fails the build if a change would overspend the cap. Between polls each bus is projected forward along its real route at its own measured speed, and its marker fades as that prediction ages, so the map never presents a guess as a fact.",
    "quirky":
      "A hub of browser games and tools — eleven daily puzzles plus quizzes and calculators. No build step, no backend, no account, no downloads: open it and it runs.",
    "neon-keep":
      "A neon-themed browser arcade with two minigames. A snarky gargoyle guards a vault in a riddle game where you may only ask oblique yes/no questions, never for the password itself. A one-hit-point survival game has you dodge or parry attacks that telegraph their direction, with the timing window shrinking every wave. No build step, no backend, no account.",
    "personality":
      "A four-letter test that tells you which second type is living in your result. Thirty-six questions, a seven-point scale, and no running tally on screen while you answer. No account, nothing saved, nothing sent anywhere.",
    "farewatch":
      "Watches flight prices and emails you when a route drops below its price cap. Watches are created through a password-gated admin page, with a public form for requesting new ones — requests need approval before going live. A daily search budget is split across every active watch so no single route can drain it.",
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
    "robofolio":
      "Two isolated, no-human-in-the-loop paper-trading strategies against the IBKR API — a systematic approach and a signal-reactive one fed by finance-monorepo — each on its own fixed starting allocation with an automatic drawdown kill switch, fully separate from any real portfolio.",
  },

  switcher: { label: "Language" },
  themeToggle: "Switch between light and dark",
};
