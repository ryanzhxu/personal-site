import { Noto_Serif_SC, Noto_Sans_SC } from "next/font/google";

/**
 * Mainland Simplified faces — GB glyph forms.
 *
 * Deliberately not the Hong Kong pair: HK and mainland draw some of the same
 * characters differently, so setting Simplified in a HK face is the same
 * category of error as setting Hong Kong copy in a Taiwan face.
 *
 * Separate module from the HK pair so each locale downloads only its own.
 */
const serif = Noto_Serif_SC({
  variable: "--font-cjk-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const sans = Noto_Sans_SC({
  variable: "--font-cjk-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const scFontClass = `${serif.variable} ${sans.variable}`;
