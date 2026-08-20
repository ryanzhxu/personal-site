"use client";

import { useEffect, useState } from "react";

export type MotionPreference = {
  /** The user asked the OS to reduce motion. */
  reduceMotion: boolean;
  /** A precise pointer (mouse/trackpad) — false on touch. */
  finePointer: boolean;
};

/**
 * Reads the two media queries every motion component must respect.
 *
 * Returns `null` until it has run on the client. Callers render nothing while
 * it is null, which both avoids a hydration mismatch (the server cannot know
 * either answer) and prevents a frame of motion appearing before we've
 * checked whether it was wanted.
 *
 * This is a shared reader, deliberately not a global on/off switch: each
 * motion component still has to call it and decide what to do, so a component
 * added later cannot silently inherit someone else's opt-out.
 */
export function useMotionPreference(): MotionPreference | null {
  const [preference, setPreference] = useState<MotionPreference | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");

    const sync = () =>
      setPreference({ reduceMotion: reduce.matches, finePointer: fine.matches });

    sync();
    reduce.addEventListener("change", sync);
    fine.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
    };
  }, []);

  return preference;
}
