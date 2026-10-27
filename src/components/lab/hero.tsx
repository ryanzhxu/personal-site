import { labSite } from "@/content/lab";

/**
 * Full-viewport opener for the lab showcase: the rxlab mark, name, and
 * tagline, centered, with a small scroll cue below.
 *
 * `id="lab-hero"` is load-bearing — `LabNav` observes this element via
 * `IntersectionObserver` to know when to appear. `snap-start` is what makes
 * this the first stop in the page's scroll-snapped stack (parent needs
 * `snap-y snap-mandatory`), the same convention `AppSection` follows.
 */
export function Hero() {
  return (
    <section
      id="lab-hero"
      className="relative flex h-screen snap-start flex-col items-center justify-center gap-4 px-5 text-center"
      style={{ background: "var(--lab-bg)" }}
    >
      <img
        src="/lab/logo-mark.png"
        alt={labSite.name}
        className="h-20 w-20 sm:h-24 sm:w-24"
      />
      <h1 className="text-3xl font-medium text-white sm:text-5xl">
        {labSite.name}
      </h1>
      <p className="max-w-md text-sm text-white/70 sm:text-base">
        {labSite.tagline}
      </p>
      <p
        className="absolute bottom-8 text-xs sm:text-sm"
        style={{ color: "var(--lab-accent)" }}
      >
        ↓ scroll
      </p>
    </section>
  );
}
