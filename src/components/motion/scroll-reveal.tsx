"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { REVEAL } from "@/lib/motion-constants";
import { useMotionPreference } from "./use-motion-preference";

/**
 * Fades and lifts its child into place the first time it scrolls into view.
 * `index` staggers siblings so a grid arrives in sequence rather than at once.
 *
 * Under reduced motion the content is rendered plainly — present immediately,
 * never animated, and never dependent on an observer firing to become visible.
 */
export function ScrollReveal({
  children,
  index = 0,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const preference = useMotionPreference();

  // Render static content until the preference is known, so nothing is stuck
  // invisible if scripting or the observer never gets there.
  if (preference === null || preference.reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: REVEAL.offsetY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: REVEAL.viewportAmount }}
      transition={{
        duration: REVEAL.duration,
        delay: index * REVEAL.staggerStep,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
