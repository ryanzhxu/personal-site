import fs from "node:fs";
import path from "node:path";

/**
 * Colophon: how this site is built, and what it cost.
 *
 * Server-only. It reads the built font files off disk, so the shipped weight
 * on the page is measured at build time rather than typed in by hand. That is
 * deliberate — a hand-typed number is exactly how the Quirky card ended up
 * claiming "eight games" months after there were eighteen. A figure that
 * cannot rot is worth a little machinery.
 *
 * Only import this from server components.
 */

/** Entry ids. Prose lives in the locale dictionaries. */
export const colophonEntries = [
  "stack",
  "fonts",
  "prefetch",
  "languages",
  "privacy",
  "motion",
] as const;

export type ColophonEntry = (typeof colophonEntries)[number];

/**
 * Combined size of the upstream variable fonts the subsets are cut from.
 * Hardcoded because the sources are not in the repo — they are ~125MB of
 * OFL TTFs pulled from google/fonts only when subsets are regenerated.
 */
export const FONT_SOURCE_MB = 124.7;

/** Measured, not asserted: the actual bytes of the four shipped subsets. */
export function shippedFontKb(): number {
  const dir = path.join(process.cwd(), "src", "fonts");
  let total = 0;
  for (const file of fs.readdirSync(dir)) {
    if (file.endsWith(".woff2")) total += fs.statSync(path.join(dir, file)).size;
  }
  return Math.round(total / 1024);
}

/**
 * Figures that describe a past event or an external measurement, so they
 * cannot be derived at build time. Each carries the date it was taken.
 */
export const measured = {
  /** Lighthouse against the live site. */
  lighthouse: { scores: "99 / 100 / 100 / 100", on: "2026-08-27" },
  /** Before and after the locale-prefetch fix. */
  prefetch: { before: 1716, after: 700 },
} as const;
