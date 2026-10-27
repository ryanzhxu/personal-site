"use client";

import { useEffect, useState } from "react";
import { labSite } from "@/content/lab";
import { useMotionPreference } from "@/components/motion/use-motion-preference";

/**
 * Sticky top nav showing only the rxlab mark. Stays hidden while the hero
 * (`#lab-hero`, rendered by `Hero`) is in view, then fades in once the
 * visitor scrolls past it — so the nav never competes with the hero's own
 * mark for attention.
 *
 * Under reduced motion we skip the observer and the fade entirely: the nav
 * just shows at full opacity immediately, the same "no animated transition"
 * exception `AppSection` makes for its Ken Burns pan.
 */
export function LabNav() {
  const preference = useMotionPreference();
  const reduceMotion = preference?.reduceMotion ?? false;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const hero = document.getElementById("lab-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });
    observer.observe(hero);

    return () => observer.disconnect();
  }, [reduceMotion]);

  const shown = reduceMotion || visible;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-10 flex justify-center p-4 transition-opacity ${
        shown ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <img src="/lab/logo-mark.png" alt={labSite.name} className="h-8 w-8" />
    </nav>
  );
}
