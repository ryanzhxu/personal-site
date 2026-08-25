/**
 * Employment history — structure only. All prose lives in the locale
 * dictionaries, keyed by the role ids below.
 *
 * Every claim here traces to a source: the canonical resume, the 2021 PSPC job
 * posting, Ryan's own work-term presentations, a sanitised co-op evidence
 * report drawn from the internal tracker, or UBCGrades for the enrolment
 * figure. Do not add a role or a technology without one.
 */

export type Role = {
  /** Dictionary key for title, period, and description. */
  id: string;
  /** Latin technology names. Never translated — they are proper nouns. */
  stack: string[];
};

export type Company = {
  id: string;
  /** Company names are proper nouns and stay Latin in every locale. */
  name: string;
  /**
   * Path under public/logos/ to the company's wordmark.
   *
   * Rendered as a CSS mask filled with currentColor, not as an <img>: the marks
   * ship monochrome so they sit in the site palette and work on both the dark
   * and light grounds. A mask uses the SVG's alpha channel, so the source
   * fills are irrelevant and were left untouched.
   *
   * All three are public-domain files from Wikimedia Commons, minified with
   * svgo. PSPC uses the Canada wordmark, the mark that actually appears on
   * federal properties — the department's own bilingual FIP signature is
   * ~11:1 and will not sit in this column.
   */
  logo: string;
  /** Width divided by height, from the source viewBox. Sets the rendered box. */
  logoAspect: number;
  /** Roles newest first. */
  roles: Role[];
};

export const experience: Company[] = [
  {
    id: "trulioo",
    name: "Trulioo",
    logo: "/logos/trulioo.svg",
    logoAspect: 137 / 35,
    roles: [
      {
        id: "trulioo-swe2",
        stack: ["C#", ".NET", "AWS", "Generative AI APIs", "xUnit", "GitLab CI"],
      },
      {
        id: "trulioo-junior",
        stack: [
          "React",
          "TypeScript",
          "C#",
          ".NET",
          "AWS Lambda",
          "SQS",
          "EventBridge",
          "DynamoDB",
          "MySQL",
        ],
      },
      {
        id: "trulioo-coop",
        // The graph-database work was a prototype, not production
        // architecture, so the managed graph database is described generically.
        stack: ["C#", ".NET", "React", "SQL migrations", "Managed graph database"],
      },
    ],
  },
  {
    id: "ubc",
    name: "The University of British Columbia",
    logo: "/logos/ubc.svg",
    logoAspect: 495.65732 / 110,
    roles: [
      {
        id: "ubc-ta",
        stack: ["C", "Assembly (SM213)", "Concurrency", "Memory layout"],
      },
    ],
  },
  {
    id: "pspc",
    name: "Public Services and Procurement Canada",
    logo: "/logos/canada.svg",
    logoAspect: 144 / 34,
    roles: [
      {
        id: "pspc-coop",
        stack: [
          "C#",
          "ASP.NET MVC",
          "Entity Framework",
          "SQL Server",
          "JavaScript",
          "jQuery",
          "Git",
        ],
      },
    ],
  },
];
