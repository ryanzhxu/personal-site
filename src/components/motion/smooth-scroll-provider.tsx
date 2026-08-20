"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useMotionPreference } from "./use-motion-preference";

/**
 * Page-wide smooth scrolling. Mounted once in the root layout.
 *
 * Skipped entirely under reduced motion, which leaves the browser's native
 * scrolling in place — the correct behaviour, since easing the page is exactly
 * the kind of motion that setting asks us to stop doing.
 */
export function SmoothScrollProvider() {
  const preference = useMotionPreference();
  const reduceMotion = preference?.reduceMotion ?? true;

  useEffect(() => {
    if (preference === null || reduceMotion) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Same-page hash links have to be handled by hand.
    //
    // Lenis takes scrolling away from the browser, so the native jump to an
    // anchor stops happening. Lenis's own `anchors` option doesn't cover this
    // either: it only matches bare `#hash` hrefs, and the nav uses `/#work`
    // style links so they also resolve from the /resume page. On top of that,
    // next/link intercepts the click first and routes instead of scrolling.
    //
    // Listening in the capture phase gets us ahead of next/link, so we can
    // take same-page hash clicks and hand them to Lenis. Without this every
    // nav item and the hero CTA silently does nothing.
    const onClickCapture = (event: MouseEvent) => {
      // Deliberately not skipping on `event.defaultPrevented`: next/link has
      // already called preventDefault by this point to run its own routing,
      // and bailing out on that is exactly what leaves the link doing nothing.
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a[href]") as
        | HTMLAnchorElement
        | null;
      if (!anchor || anchor.target === "_blank") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.querySelector(url.hash);
      if (!target) return;

      event.preventDefault();
      // No `offset` here: each section already carries a scroll-margin-top
      // (`scroll-mt-20`) to clear the sticky header, and Lenis honours it.
      // Passing an offset as well double-counts the gap.
      lenis.scrollTo(target as HTMLElement);
      history.pushState(null, "", url.hash);
    };

    document.addEventListener("click", onClickCapture, { capture: true });

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClickCapture, { capture: true });
      lenis.destroy();
    };
  }, [preference, reduceMotion]);

  return null;
}
