import type { ReactNode } from "react";
import { scFontClass } from "@/components/site/cjk-fonts";

/** Scopes the mainland Simplified faces to this locale, keeping them off /. */
export default function SimplifiedLayout({ children }: { children: ReactNode }) {
  return <div className={scFontClass}>{children}</div>;
}
