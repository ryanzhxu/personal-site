"use client";

import type { LabApp } from "@/content/lab";
import { useMotionPreference } from "@/components/motion/use-motion-preference";

/**
 * One full-viewport panel of the lab showcase: a looping video or a
 * Ken-Burns-panned screenshot behind the app's name, one-liner, and an
 * "Explore →" link out to the live site.
 *
 * `snap-start` is what turns a stack of these into the scroll-snapped
 * showcase — the parent page just needs `snap-y snap-mandatory`.
 *
 * The pan only runs once `useMotionPreference()` has confirmed the visitor
 * did not ask for reduced motion. It renders the plain, unanimated image
 * while that check is still in flight (`preference === null`), the same
 * "static until proven otherwise" rule `ScrollReveal` follows.
 */
export function AppSection({ app }: { app: LabApp }) {
  const preference = useMotionPreference();
  const animate = preference !== null && !preference.reduceMotion;

  return (
    <section id={`lab-${app.slug}`} className="relative h-screen snap-start overflow-hidden">
      {app.background.type === "video" ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={app.background.src}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        // Screenshots are full-viewport captures; some have real content only
        // in the upper portion, so `object-top` keeps the pan from drifting
        // into empty canvas below.
        <img
          className={`absolute inset-0 h-full w-full object-cover object-top ${
            animate ? "ken-burns" : ""
          }`}
          src={app.background.src}
          alt=""
        />
      )}

      {/* Scrim: transparent at the top so the art reads, fading to the lab
          page's own background so this section's bottom edge disappears into
          whatever sits below it rather than showing a seam. */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[var(--lab-bg)]" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:gap-3 sm:p-10">
        <h2 className="text-2xl font-medium text-white sm:text-4xl">
          {app.name}
        </h2>
        <p className="max-w-xl text-sm text-white/80 sm:text-base">
          {app.oneLiner}
        </p>
        <a
          href={app.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center text-sm font-medium sm:text-base"
          style={{ color: "var(--lab-accent)" }}
        >
          Explore →
        </a>
      </div>
    </section>
  );
}
