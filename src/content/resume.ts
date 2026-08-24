/**
 * Resume content, held in the repo rather than read from disk at build time.
 *
 * Source: the North America General → Cloud/Backend/Production AI Hybrid
 * variant of Ryan's resume package, transcribed 2026-08-19. (That variant is
 * byte-identical to the Bay Area one of the same name — verified with diff —
 * so the regional distinction makes no difference for this file.)
 *
 * The source path sits outside this repo and outside any build machine, so a
 * deploy cannot read it. Content is copied in here and must be re-copied by
 * hand whenever the resume changes.
 *
 * DELIBERATE OMISSION: the source resume carries a phone number. It is left
 * out here on purpose — Ryan chose to keep it off the public page, where it
 * would be scraped. Do not add it back. The downloadable PDF still contains
 * it; that was a separate, explicit decision.
 *
 * Bullets are transcribed verbatim. They are claims about real work — do not
 * reword, sharpen, or add numbers to them.
 *
 * UNRESOLVED: the PSPC database. This line was briefly changed to "MySQL" on
 * Ryan's recollection of using MySQL Workbench, then reverted. Two independent
 * 2021 documents contradict that recollection: the PSPC job posting lists
 * "Microsoft SQL Server" among the development tools, and his own work-term
 * presentation describes Entity Framework code-first migrations without
 * naming MySQL. The original wording is restored because it is the
 * corroborated one. Do not change it again without a source.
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

export const resumeHeader: ResumeHeader | null = {
  name: "Ryan Xu",
  title: "Software Engineer II — Cloud, Distributed Systems & Production AI",
  location: "Vancouver, Canada · Open to relocate to the United States",
  email: "ryanxu.dev@gmail.com",
  github: "github.com/ryanzhxu",
};

export const resumeProfile: string | null =
  "Software Engineer II with 3+ years of experience building production cloud services, distributed workflows, identity platforms, and generative AI systems. Strong in C#/.NET, AWS serverless and event-driven architecture, REST APIs, asynchronous processing, data integration, reliability, deterministic AI testing, observability, and cross-system delivery.";

export const resumeSkills: SkillGroup[] = [
  {
    category: "Cloud & Distributed",
    items:
      "AWS Lambda, SQS, EventBridge, S3, DynamoDB, serverless and event-driven architecture, asynchronous workflows, local cloud emulation",
  },
  {
    category: "Backend & Data",
    items:
      "C#, .NET, ASP.NET Core, REST APIs, TypeScript, SQL, MySQL, Entity Framework, shared contracts, database migrations",
  },
  {
    category: "AI & Reliability",
    items:
      "Generative AI APIs, grounded search, provider abstraction, deterministic LLM mocks, evaluation/regression, structured logs, dashboards",
  },
  {
    category: "Testing & Frontend",
    items:
      "xUnit, .NET mocking, Cypress, integration testing, GitLab CI, React, microfrontends",
  },
];

export const resumeExperience: ResumeOrg[] = [
  {
    organization: "Trulioo",
    location: "Vancouver, Canada",
    roles: [
      {
        role: "Software Engineer II",
        period: "Feb 2025 – Present",
        bullets: [
          "Built and hardened a production C#/.NET backend for internal AI-assisted business-entity and beneficial-ownership discovery, delivering provider-backed APIs, grounded search, persistence, execution metadata, and stable service contracts.",
          "Designed deterministic API regression coverage for core provider-backed AI workflows, made it a blocking merge gate, and restored 56/56 tests in under two hours after an upstream break.",
          "Strengthened AI-service security and reliability through service authentication, caller-specific access controls, provider abstraction, validation, health behavior, retries, fallbacks, and explicit error semantics.",
          "Authored repository guidance and reusable AI-engineering workflows for provider integration, API testing, and scenario alignment; peers later maintained the shared artifacts as service behavior evolved.",
          "Reduced full CI job runtime by 13% and its two heaviest retry specs by 48% through application-level timeout tuning, validated across 57 executions with zero failures.",
        ],
      },
      {
        role: "Junior Software Engineer",
        period: "Apr 2023 – Jan 2025",
        bullets: [
          "Built and stabilized a React/TypeScript verification microfrontend for customers, covering configurable inputs, asynchronous status, results, historical reconstruction, provider views, reports, permissions, and privacy behavior.",
          "Implemented event-driven transaction persistence and searchable projections across AWS Lambda, SQS, EventBridge, S3, DynamoDB, and MySQL; debugged retries, sequencing, duplicate events, eventual consistency, and local cloud emulation.",
          "Delivered C#/.NET identity and screening integrations across provider clients, validation, exact/fuzzy and historical-field matching, normalization, response mapping, error handling, and automated tests.",
          "Co-delivered an early-result distributed workflow across state, storage, analytics, and UI; documented local setup and debugging paths to improve reproducibility and unblock investigations.",
        ],
      },
      {
        role: "Junior Software Engineer (Co-op)",
        period: "May 2022 – Dec 2022",
        bullets: [
          "Implemented KYB and business verification features across C#/.NET services and React/TypeScript microfrontends, translating product designs and user stories into tested deliverables spanning backend and frontend.",
          "Contributed to migration, validation, and shared configuration work across business verification workflows.",
          "Integrated changes with product, QA, and engineers, resolving defects spanning services and microfrontends and strengthening tested delivery.",
        ],
      },
    ],
  },
  {
    organization: "Public Services and Procurement Canada",
    location: "Canada",
    roles: [
      {
        role: "Web Application Developer (Co-op)",
        period: "Sep 2021 – Apr 2022",
        bullets: [
          "Developed and maintained government ASP.NET MVC applications in C#, translating client requirements into production features and fixes.",
          "Maintained Entity Framework and SQL Server data workflows while investigating defects across UI, application, and data layers in .NET services backed by relational databases.",
          "Supported production websites and contributed to requirements and solution reviews with client and development teams.",
        ],
      },
    ],
  },
];

export const resumeEducation: ResumeEducation[] = [
  {
    institution: "The University of British Columbia",
    credential: "B.Sc., Computer Science",
    year: "2023",
  },
];

/** True once the PDF actually exists in public/resume/. */
export const resumePdfAvailable = true;
