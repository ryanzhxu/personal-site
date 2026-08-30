import type { Dictionary } from "@/content/i18n";
import { Header } from "./header";
import { Hero } from "./hero";
import { ProjectsGrid } from "./projects-grid";
import { ExperienceSection } from "./experience-section";
import { BeyondResumeSection } from "./beyond-resume-section";
import { ContactSection } from "./contact-section";

/**
 * The home page for any locale.
 *
 * `lang` is set here rather than on <html>: the root layout owns the html
 * element and cannot vary per route under static export, so the language of
 * the content is declared on the subtree that actually holds it. Assistive
 * tech honours the nearest lang, and the hreflang alternates in each page's
 * metadata carry the signal for search engines.
 */
export function HomeView({ dict }: { dict: Dictionary }) {
  return (
    <div lang={dict.htmlLang}>
      <Header dict={dict} path="/" />
      <main>
        <Hero dict={dict} />
        <ProjectsGrid dict={dict} />
        <ExperienceSection dict={dict} />
        <BeyondResumeSection dict={dict} />
        {/* Curiosity and Four cities are hidden, not deleted. Ryan asked for
            them off the page; the components, the content files and all three
            locales' copy are untouched, so restoring either is uncommenting
            one line. The imports stay for the same reason. */}
        {/* <CuriositySection dict={dict} /> */}
        {/* <FourCitiesSection dict={dict} /> */}
        <ContactSection dict={dict} />
      </main>
    </div>
  );
}
