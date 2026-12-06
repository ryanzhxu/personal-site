"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/components/site/theme-toggle";

/**
 * A compact, bordered version of the real ThemeToggle for the /v1 previews —
 * the real one is sized for the live site's nav (h-11 w-9) and looks
 * oversized against v1's tighter 11px mono nav row. Same underlying
 * mechanism (data-theme on <html>, same localStorage key), just drawn small
 * and boxed to match the brutalist chip language used elsewhere on v1.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const media = window.matchMedia("(prefers-color-scheme: light)");
  media.addEventListener("change", onChange);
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
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getServerSnapshot(): Theme | null {
  return null;
}

export function V1ThemeToggle({ label }: { label: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Private browsing can refuse storage.
    }
  };

  if (theme === null) {
    return <span aria-hidden="true" className="inline-block h-6 w-6" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor-hover
      aria-label={label}
      aria-pressed={theme === "light"}
      title={label}
      className="inline-flex h-6 w-6 items-center justify-center transition-colors"
      style={{ border: "1.5px solid var(--v1-ink)", borderRadius: 3, color: "var(--v1-ink)" }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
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
