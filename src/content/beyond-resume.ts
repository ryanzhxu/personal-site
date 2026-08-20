/**
 * "Beyond the resume" — engineering behaviour that the resume bullets don't
 * capture.
 *
 * Sourced from the Notion career-evidence record, filtered to externally-safe
 * entries only, then cross-checked against the published resume variant so
 * nothing here simply restates a bullet already on it. Transcribed as agreed;
 * these are claims about real work, so treat the wording as fixed and do not
 * embellish, sharpen, or add numbers to them.
 */

export type BeyondResumeCluster = {
  id: string;
  title: string;
  items: string[];
};

export const beyondResume: BeyondResumeCluster[] = [
  {
    id: "engineering-judgment",
    title: "Engineering judgment",
    items: [
      "Predicted a per-test timing effect before implementing it, then confirmed the measured result matched the prediction.",
      "Ran a related performance experiment that produced no timing benefit, and reported that honestly rather than quietly dropping it.",
      "Retracted an AI-sourced bug report after verifying the agent had analyzed a stale branch.",
      "Diagnosed an intermittent cancellation-test failure by measuring both code paths directly, then fixed the underlying race instead of adding retries.",
    ],
  },
  {
    id: "signal-and-noise",
    title: "Signal and noise",
    items: [
      "Changed error-log severity defaults so future error codes stay quiet unless deliberately classified as alert-worthy.",
      "Corrected timeout test scenarios to exercise the real client-timeout path rather than only mocked delay behavior.",
    ],
  },
  {
    id: "systems-and-influence",
    title: "Systems and influence",
    items: [
      "Built a reusable scenario-alignment audit workflow spanning canonical docs, mock routing, end-to-end calls, and assertions.",
      "Authored the initial agent guidance and AI-engineering workflows; peers later maintained those artifacts as provider, timeout, recovery, summary, and source-collection behavior evolved.",
      "Influenced technical decisions through dependency mapping, explicit tradeoffs, reproducible investigation, and code review — including correcting course when the evidence changed.",
    ],
  },
];
