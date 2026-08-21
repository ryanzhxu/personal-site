"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/** Must match the key used by the pre-paint script in layout.tsx. */
export const THEME_KEY = "ryanxu-theme";

/**
 * The theme is external state — it lives on the root element, is seeded by a
 * pre-paint script, and can change from the OS. `useSyncExternalStore` is the
 * right primitive for that: reading it in an effect and calling setState would
 * mean an extra render on every mount, which React 19 now flags.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const media = window.matchMedia("(prefers-color-scheme: light)");
  media.addEventListener("change", onChange);
  // Another tab may have changed the stored preference.
  window.addEventListener("storage", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): Theme {
  const stamped = document.documentElement.getAttribute("data-theme");
  if (stamped === "light" || stamped === "dark") return stamped;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

/**
 * `null` on the server: a static export cannot know the visitor's theme, and
 * guessing would render the wrong icon and then swap it. The button reserves
 * its space until the real value is known.
 */
function getServerSnapshot(): Theme | null {
  return null;
}

export function ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    // Setting the attribute is what actually changes the theme; the store
    // subscription picks the change back up and re-renders this button.
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing can refuse storage. The theme still applies to this
      // page view, it just will not be remembered.
    }
  };

  if (theme === null) {
    return <span aria-hidden="true" className="inline-block h-11 w-9" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor-hover
      aria-label={label}
      aria-pressed={theme === "light"}
      title={label}
      className="inline-flex h-11 w-9 items-center justify-center text-muted-dim transition-colors hover:text-foreground"
    >
      {/* Sun while dark (click gives light), moon while light. */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
          </>
        ) : (
          <path d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2z" />
        )}
      </svg>
    </button>
  );
}
