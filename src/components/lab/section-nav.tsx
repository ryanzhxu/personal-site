"use client";

import { useEffect, useRef, useState } from "react";
import { labSections } from "@/content/lab";
import { useMotionPreference } from "@/components/motion/use-motion-preference";

const HINT_SEEN_KEY = "rxlab-nav-hint-seen";

/**
 * Right-edge numbered ticks for the lab showcase, plus the keyboard and
 * URL-hash wiring that makes them more than decoration:
 *
 * - Up/Down/Home/End move between sections (`scrollIntoView` on the native
 *   scroller — this page opts out of Lenis via `data-lenis-prevent`, so
 *   there is no smooth-scroll library to fight).
 * - A single `IntersectionObserver` is the one source of "which section is
 *   active," shared by the tick highlight, the keyboard's next/prev target,
 *   and the URL hash.
 * - The hash updates via `replaceState` (never `pushState`) so arrowing
 *   through six sections doesn't six-deep the back button, and a direct
 *   link like `/lab#courtly` scrolls there instantly (no smooth animation)
 *   on load.
 * - A one-time "↑↓ to navigate" hint shows until the first arrow press or
 *   a short timeout, then never again (`localStorage`).
 *
 * Ticks render regardless of pointer type — unlike a cursor effect, this is a
 * real control, and doubling as a tap target on touch is a feature, not a
 * motion effect to gate.
 */
export function SectionNav() {
  const preference = useMotionPreference();
  const reduceMotion = preference?.reduceMotion ?? false;
  // Reads any incoming `#slug` synchronously, before first paint — so the
  // hash-reflect effect below never has a stale `0` to echo back out and
  // clobber a deep link before the scroll-to-it effect gets a turn.
  const [activeIndex, setActiveIndex] = useState(() => {
    if (typeof window === "undefined") return 0;
    const i = labSections.findIndex(
      (s) => s.slug === window.location.hash.slice(1),
    );
    return i === -1 ? 0 : i;
  });
  const [showHint, setShowHint] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !localStorage.getItem(HINT_SEEN_KEY);
    } catch {
      return false;
    }
  });
  const activeIndexRef = useRef(0);
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(labSections.length - 1, index));
    const el = document.getElementById(labSections[clamped].id);
    el?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  // Active-section tracking, shared by the ticks and the keyboard handler.
  useEffect(() => {
    const elements = labSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) =>
          a.intersectionRatio >= b.intersectionRatio ? a : b,
        );
        const index = elements.indexOf(topMost.target as HTMLElement);
        if (index !== -1) setActiveIndex(index);
      },
      { threshold: 0.6 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Hash sync: reflect the active section out, and jump to a linked one on load.
  useEffect(() => {
    const section = labSections[activeIndex];
    const hash = section.slug === "hero" ? "" : `#${section.slug}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", window.location.pathname + hash);
    }
  }, [activeIndex]);

  // Scrolls to match the initial state above — state alone doesn't move the
  // scroller. Instant, not smooth: a deep link should land, not animate through
  // every section on the way there.
  useEffect(() => {
    if (activeIndexRef.current === 0) return;
    const target = labSections[activeIndexRef.current];
    document.getElementById(target.id)?.scrollIntoView({ behavior: "auto" });
  }, []);

  // Keyboard navigation + dismissing the first-visit hint.
  useEffect(() => {
    const dismissHint = () => {
      setShowHint(false);
      try {
        localStorage.setItem(HINT_SEEN_KEY, "true");
      } catch {
        // Nothing to persist to; the hint just reappears next visit.
      }
    };
    const hintTimeout = window.setTimeout(dismissHint, 5000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        dismissHint();
        goTo(activeIndexRef.current + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        dismissHint();
        goTo(activeIndexRef.current - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        dismissHint();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        dismissHint();
        goTo(labSections.length - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(hintTimeout);
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      aria-label="Lab sections"
      className="fixed right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col items-end gap-3"
    >
      {showHint && (
        <div
          className="mb-1 whitespace-nowrap font-mono text-[11px]"
          style={{ color: "var(--lab-accent)" }}
        >
          ↑↓ to navigate
        </div>
      )}
      {labSections.map((section, i) => (
        <button
          key={section.slug}
          type="button"
          aria-label={`Go to ${section.name}`}
          aria-current={i === activeIndex ? "true" : undefined}
          onClick={() => goTo(i)}
          className="flex min-h-11 min-w-11 items-center justify-end gap-2 px-1"
        >
          <span
            className="font-mono text-[10px] transition-colors"
            style={{ color: i === activeIndex ? "var(--lab-accent)" : "#4a5068" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            className="h-px transition-all"
            style={{
              width: i === activeIndex ? 18 : 10,
              background: i === activeIndex ? "var(--lab-accent)" : "#2a2f44",
            }}
          />
        </button>
      ))}
    </nav>
  );
}
