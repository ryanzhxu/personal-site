import { Chiron_Sung_HK, Chiron_Hei_HK } from "next/font/google";

/**
 * Hong Kong Traditional faces — HK glyph forms and HKSCS coverage, which is
 * what makes type read as Hong Kong rather than as Taiwan.
 *
 * Kept in its own module, separate from the Simplified pair. next/font emits
 * a large unicode-range stylesheet per family, and anything sharing a module
 * ends up in the same chunk — so combining the two pairs made each Chinese
 * page download both.
 */
const sung = Chiron_Sung_HK({
  variable: "--font-cjk-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const hei = Chiron_Hei_HK({
  variable: "--font-cjk-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const hkFontClass = `${sung.variable} ${hei.variable}`;
