import { projects } from "@/content/projects";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ProjectCard } from "./project-card";

export function ProjectsGrid() {
  return (
    <section id="work" className="scroll-mt-20 border-b border-hairline">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <header className="max-w-2xl">
          <h2 className="text-3xl tracking-tight sm:text-4xl">Work</h2>
          <p className="mt-3 font-mono text-sm leading-relaxed text-muted">
            Seven projects. One is embedded here and runs in place; the rest link
            out or show a preview, depending on what each one touches.
          </p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} index={index} className="h-full">
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
