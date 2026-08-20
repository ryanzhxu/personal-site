"use client";

import { useEffect, useRef } from "react";
import { CURSOR } from "@/lib/motion-constants";
import { useMotionPreference } from "./use-motion-preference";

/**
 * Two-part cursor: a dot that tracks the pointer exactly, and a larger ring
 * that trails it with eased motion. Both use `mix-blend-mode: difference` so
 * they stay visible over any background.
 *
 * Renders nothing at all on touch devices or under reduced motion, leaving the
 * native cursor alone. That decision is made before the first paint rather
 * than by hiding something after mount, so there's no flash.
 *
 * Positions are written straight to the DOM via transforms. Routing pointer
 * movement through React state would re-render the tree on every frame.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const preference = useMotionPreference();
  const enabled = preference !== null && preference.finePointer && !preference.reduceMotion;

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.dataset.customCursor = "true";

    let pointerX = 0;
    let pointerY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;
    let seen = false;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!seen) {
        // Start the ring at the pointer instead of letting it fly in from the
        // top-left corner on the first movement.
        seen = true;
        ringX = pointerX;
        ringY = pointerY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    };

    // Opt in per element via data-cursor-hover, rather than blanket-matching
    // every anchor and button on the page.
    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.("[data-cursor-hover]")) {
        ring.style.width = `${CURSOR.ringHoverSize}px`;
        ring.style.height = `${CURSOR.ringHoverSize}px`;
        ring.style.background = "rgba(255,255,255,.12)";
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.("[data-cursor-hover]")) {
        ring.style.width = `${CURSOR.ringSize}px`;
        ring.style.height = `${CURSOR.ringSize}px`;
        ring.style.background = "transparent";
      }
    };

    const loop = () => {
      ringX += (pointerX - ringX) * CURSOR.ringLerp;
      ringY += (pointerY - ringY) * CURSOR.ringLerp;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      delete document.body.dataset.customCursor;
    };
  }, [enabled]);

  if (!enabled) return null;

  const shared: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    borderRadius: "9999px",
    pointerEvents: "none",
    zIndex: 200,
    mixBlendMode: "difference",
    willChange: "transform",
    // Hidden until the pointer first reports a position.
    opacity: 0,
  };

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          ...shared,
          width: CURSOR.dotSize,
          height: CURSOR.dotSize,
          background: "#fff",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          ...shared,
          width: CURSOR.ringSize,
          height: CURSOR.ringSize,
          border: "1px solid #fff",
          background: "transparent",
          transition:
            "width .25s cubic-bezier(.16,1,.3,1), height .25s cubic-bezier(.16,1,.3,1), opacity .25s ease, background .25s ease",
        }}
      />
    </>
  );
}
