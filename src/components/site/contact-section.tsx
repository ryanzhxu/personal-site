import Link from "next/link";
import { site } from "@/content/site";
import { localePath, type Dictionary } from "@/content/i18n";
import { Magnetic } from "@/components/motion/magnetic";

export function ContactSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.contact.heading}</h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${site.contact.email}`}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-mono text-sm text-accent-ink transition-opacity hover:opacity-90"
            >
              {site.contact.email}
            </a>
          </Magnetic>

          <Magnetic>
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {dict.contact.github}
            </a>
          </Magnetic>

          <Magnetic>
            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {dict.contact.linkedin}
            </a>
          </Magnetic>

          <Magnetic>
            <Link
              href={localePath(dict.locale, "/resume/")}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {dict.contact.resume}
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href={localePath(dict.locale, "/colophon/")}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {dict.colophon.link}
            </Link>
          </Magnetic>
        </div>

        <p className="mt-12 font-mono text-xs text-muted-dim">
          © {new Date().getFullYear()} {dict.displayName} · {site.domain}
        </p>
      </div>
    </section>
  );
}
