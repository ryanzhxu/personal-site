import Link from "next/link";
import { site } from "@/content/site";
import { Magnetic } from "@/components/motion/magnetic";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="text-3xl tracking-tight sm:text-4xl">Contact</h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${site.contact.email}`}
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-mono text-sm text-[#0b0b0c] transition-opacity hover:opacity-90"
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
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 font-mono text-sm transition-colors hover:border-accent hover:text-accent"
            >
              GitHub ↗
            </a>
          </Magnetic>

          <Magnetic>
            <Link
              href="/resume"
              data-cursor-hover
              className="inline-flex min-h-11 items-center rounded-full border border-hairline px-6 font-mono text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Resume
            </Link>
          </Magnetic>
        </div>

        <p className="mt-12 font-mono text-xs text-muted-dim">
          © {new Date().getFullYear()} {site.name} · {site.domain}
        </p>
      </div>
    </section>
  );
}
