import {
  Chiron_Sung_HK,
  Chiron_Hei_HK,
  Noto_Serif_SC,
  Noto_Sans_SC,
} from "next/font/google";

/**
 * CJK faces, treatment A: a Sung/serif for headings, a Hei/sans for body.
 *
 * Two font pairs, not one, because glyph standards differ by region. Hong Kong
 * and mainland China draw some of the same characters differently, so setting
 * Simplified Chinese in a Hong Kong face is as wrong as setting Hong Kong
 * copy in a Taiwan face — the very mistake this project set out to avoid.
 *
 *   zh-Hant-HK → Chiron Sung/Hei HK  (HK glyph forms, HKSCS coverage)
 *   zh-Hans    → Noto Serif/Sans SC  (mainland GB glyph forms)
 *
 * Imported ONLY from the localised route layouts. next/font emits a stylesheet
 * of unicode-range slices for CJK coverage — roughly 500KB per pair — so
 * declaring these in the root layout would put that on the English pages too.
 */
const chironSung = Chiron_Sung_HK({
  variable: "--font-cjk-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const chironHei = Chiron_Hei_HK({
  variable: "--font-cjk-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-cjk-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-cjk-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/** Hong Kong Traditional. */
export const hkFontClass = `${chironSung.variable} ${chironHei.variable}`;

/** Mainland Simplified. */
export const scFontClass = `${notoSerifSC.variable} ${notoSansSC.variable}`;
