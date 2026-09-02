import { projects } from "@/content/projects";
import type { Dictionary } from "@/content/i18n";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ProjectCard } from "./project-card";

export function ProjectsGrid({ dict }: { dict: Dictionary }) {
  return (
    <section id="work" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">{dict.work.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{dict.work.intro(projects.length)}</p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} index={index} className="h-full">
              <ProjectCard project={project} dict={dict} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
