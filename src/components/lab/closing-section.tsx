import { labSite } from "@/content/lab";

/**
 * Full-viewport closer for the lab showcase: closing call-to-action to follow
 * @heyrxlab on social, and a link back to the engineering behind the work.
 *
 * `snap-start` continues the scroll-snapped stack (parent needs
 * `snap-y snap-mandatory`), the same convention `Hero` and `AppSection` follow.
 */
export function ClosingSection() {
  return (
    <section
      id="lab-closing"
      className="relative flex h-screen snap-start flex-col items-center justify-center gap-8 px-5 text-center"
      style={{ background: "var(--lab-bg)" }}
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-medium text-white sm:text-4xl">
          Follow @heyrxlab
        </h2>
        <div className="flex gap-4 justify-center">
          <a
            href={labSite.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium sm:text-base hover:opacity-80 transition-opacity"
            style={{ color: "var(--lab-accent)" }}
          >
            Instagram
          </a>
          <a
            href={labSite.social.threads}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium sm:text-base hover:opacity-80 transition-opacity"
            style={{ color: "var(--lab-accent)" }}
          >
            Threads
          </a>
        </div>
      </div>

      <a
        href={labSite.resumeSiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center text-sm font-medium sm:text-base hover:opacity-80 transition-opacity"
        style={{ color: "var(--lab-accent)" }}
      >
        Built by Ryan Xu — see the engineering behind it →
      </a>
    </section>
  );
}
