import localFont from "next/font/local";

/**
 * Mainland Simplified faces — GB glyph forms.
 *
 * Deliberately not the Hong Kong pair: HK and mainland draw some of the same
 * characters differently, so setting Simplified in a HK face is the same
 * category of error as setting Hong Kong copy in a Taiwan face.
 *
 * Self-hosted subsets — see hk-fonts.ts for why, and regenerate with
 * `npm run fonts:subset` after changing Chinese copy.
 *
 * The const names matter: next/font/local names the CSS font-family after the
 * variable it is assigned to. Naming these `serif` and `sans` produced families
 * literally called "serif" and "sans", which collide with the CSS generic
 * keywords and made the declaration ambiguous.
 */
const notoSerifSC = localFont({
  src: "../../fonts/noto-serif-sc-subset.woff2",
  variable: "--font-cjk-serif",
  weight: "400 700",
  display: "swap",
});

const notoSansSC = localFont({
  src: "../../fonts/noto-sans-sc-subset.woff2",
  variable: "--font-cjk-sans",
  weight: "400 700",
  display: "swap",
});

export const scFontClass = `${notoSerifSC.variable} ${notoSansSC.variable}`;
