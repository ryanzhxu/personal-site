import localFont from "next/font/local";

/**
 * Hong Kong Traditional faces — HK glyph forms and HKSCS coverage, which is
 * what makes type read as Hong Kong rather than as Taiwan.
 *
 * Self-hosted subsets, not next/font/google. Google's CJK delivery slices the
 * full ~20,000-character font across ~240 files (~42MB in the build) plus
 * ~500KB of @font-face CSS per pair. These subsets carry only the characters
 * the dictionaries actually use.
 *
 * Regenerate with `npm run fonts:subset` after changing any Chinese copy, or
 * new characters will render as blank boxes. `npm run fonts:check` verifies
 * coverage.
 */
const chironSungHK = localFont({
  src: "../../fonts/chiron-sung-hk-subset.woff2",
  variable: "--font-cjk-serif",
  weight: "400 700",
  display: "swap",
});

const chironHeiHK = localFont({
  src: "../../fonts/chiron-hei-hk-subset.woff2",
  variable: "--font-cjk-sans",
  weight: "400 700",
  display: "swap",
});

export const hkFontClass = `${chironSungHK.variable} ${chironHeiHK.variable}`;
