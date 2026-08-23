export const site = {
  name: "Ryan Xu",
  domain: "ryanxu.dev",
  url: "https://ryanxu.dev",
  title: "Ryan Xu — Backend & Applied AI Engineer",
  description:
    "Software engineer working on cloud infrastructure, production AI systems, and regulated-grade backend tooling.",

  hero: {
    headline: "Backend. Applied AI. Fintech-grade reliability.",
    subtext:
      "Cloud infrastructure, production AI systems, and regulated-grade backend tooling, written to be read and to be trusted.",
    /** The monospace readout beside the headline in the Signal hero. */
    readout: [
      { label: "Role", value: "Software engineer" },
      { label: "Focus", value: "Backend / platform" },
      { label: "Also", value: "Applied AI, fintech" },
    ],
  },

  nav: [
    { label: "Work", href: "/#work" },
    { label: "Beyond", href: "/#beyond" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/#contact" },
  ],

  contact: {
    // Confirmed by Ryan as the address to publish (2026-08-19).
    email: "ryanxu.dev@gmail.com",
    github: "https://github.com/ryanzhxu",
    linkedin: "https://www.linkedin.com/in/ryanzhxu/",
  },

  resume: {
    /** Static asset copied into public/resume/ at scaffold time. */
    pdfPath: "/resume/Ryan_Xu_Resume.pdf",
  },
} as const;
