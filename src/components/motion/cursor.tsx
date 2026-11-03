"use client";

import { useEffect, useRef } from "react";
import { CURSOR } from "@/lib/motion-constants";
import { useMotionPreference } from "./use-motion-preference";

/**
 * Snap-to-target cursor: a dot that tracks the pointer exactly, plus a ring
 * that trails it and then locks onto whatever is clickable, taking that
 * element's exact size and corner radius.
 *
 * Renders nothing at all on touch devices or under reduced motion, leaving the
 * native cursor alone. That is decided before first paint rather than by
 * hiding something afterwards, so there is no flash.
 *
 * Also renders nothing on the lab showcase, which intentionally gets the
 * plain native pointer instead — checking the hostname as well as the path
 * matters here: `lab.ryanxu.dev` serves that route with no `/lab` prefix in
 * the URL at all (the Worker rewrite in `src/worker.ts` is invisible to the
 * browser), so a path-only check would miss it on the one domain visitors
 * actually use.
 *
 * Positions are written straight to the DOM. Routing pointer movement through
 * React state would re-render the tree every frame.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const preference = useMotionPreference();
  const isLab =
    typeof window !== "undefined" &&
    (window.location.hostname === "lab.ryanxu.dev" ||
      window.location.pathname.startsWith("/lab"));
  const enabled =
    preference !== null &&
    preference.finePointer &&
    !preference.reduceMotion &&
    !isLab;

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
    let seen = false;
    let locked: Element | null = null;
    let raf = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!seen) {
        // Start the ring at the pointer rather than letting it fly in from the
        // top-left corner on first movement.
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
      const target = (e.target as Element | null)?.closest?.("[data-cursor-hover]");
      if (target) locked = target;
    };

    const onPointerOut = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.("[data-cursor-hover]");
      if (target && target === locked) locked = null;
    };

    const loop = () => {
      if (locked) {
        // Re-read the rect every frame: the element moves under smooth scroll,
        // and magnetic CTAs physically shift toward the pointer.
        const rect = locked.getBoundingClientRect();

        if (rect.width === 0 && rect.height === 0) {
          // Element was removed or hidden while locked; fall back to free.
          locked = null;
        } else {
          const pad = CURSOR.snapPadding;
          ringX += (rect.left + rect.width / 2 - ringX) * CURSOR.snapLerp;
          ringY += (rect.top + rect.height / 2 - ringY) * CURSOR.snapLerp;
          ring.style.width = `${rect.width + pad}px`;
          ring.style.height = `${rect.height + pad}px`;
          ring.style.borderRadius = getComputedStyle(locked).borderRadius;
        }
      }

      if (!locked) {
        ringX += (pointerX - ringX) * CURSOR.ringLerp;
        ringY += (pointerY - ringY) * CURSOR.ringLerp;
        ring.style.width = `${CURSOR.ringSize}px`;
        ring.style.height = `${CURSOR.ringSize}px`;
        ring.style.borderRadius = "9999px";
      }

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

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: CURSOR.dotSize,
          height: CURSOR.dotSize,
          borderRadius: "9999px",
          background: "#fff",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 200,
          willChange: "transform",
          opacity: 0,
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: CURSOR.ringSize,
          height: CURSOR.ringSize,
          borderRadius: "9999px",
          // Accent rather than blend-difference: the snap reads as an
          // instrument locking on, and the outline needs to stay one colour as
          // it stretches across a card.
          border: "1px solid var(--accent)",
          pointerEvents: "none",
          zIndex: 200,
          willChange: "transform, width, height",
          opacity: 0,
          // Size and radius ease; position is driven per-frame by the loop, so
          // it must not be transitioned or it lags behind scrolling elements.
          transition:
            "width .2s cubic-bezier(.16,1,.3,1), height .2s cubic-bezier(.16,1,.3,1), border-radius .2s ease, opacity .25s ease",
        }}
      />
    </>
  );
}
