import type { ReactNode } from "react";
import { hkFontClass } from "@/components/site/cjk-fonts";

/** Scopes the Hong Kong CJK faces to this locale, keeping them off /. */
export default function HongKongLayout({ children }: { children: ReactNode }) {
  return <div className={hkFontClass}>{children}</div>;
}
