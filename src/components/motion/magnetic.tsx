"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MAGNETIC } from "@/lib/motion-constants";
import { useMotionPreference } from "./use-motion-preference";

/**
 * Pulls its child toward the pointer once the pointer is inside a proximity
 * radius, easing back to rest outside it.
 *
 * Wraps rather than replaces the CTA, so the child stays whatever element it
 * already was — an anchor stays an anchor, keeping its semantics and focus
 * behaviour intact.
 *
 * No-ops entirely under reduced motion or on a coarse pointer, where a
 * proximity effect has no meaning and would only add jitter.
 */
export function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const preference = useMotionPreference();
  const enabled = preference !== null && preference.finePointer && !preference.reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    const element = ref.current;
    if (!element) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const distance = Math.hypot(dx, dy);
      const radius = Math.max(rect.width, rect.height) * MAGNETIC.radiusFactor;

      if (distance < radius) {
        const pull = 1 - distance / radius;
        rawX.set(dx * MAGNETIC.pullFactor * pull);
        rawY.set(dy * MAGNETIC.pullFactor * pull);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      rawX.set(0);
      rawY.set(0);
    };
  }, [enabled, rawX, rawY]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { x, y, display: "inline-flex" } : { display: "inline-flex" }}
    >
      {children}
    </motion.div>
  );
}
