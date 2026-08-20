import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectEmbed } from "./project-embed";

/** Small label explaining why a project can or can't be tried in place. */
function availability(project: Project): string {
  if (project.presentation === "embed") return "Live · embeddable";
  if (project.presentation === "link") return "Live · opens in a new tab";
  return project.private ? "Private · preview only" : "Internal · preview only";
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-accent/40">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-base tracking-tight text-foreground">
          {project.name}
        </h3>
        <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-dim">
          {availability(project)}
        </span>
      </header>

      {project.presentation === "embed" && project.liveUrl ? (
        <ProjectEmbed
          name={project.name}
          url={project.liveUrl}
          image={project.image}
        />
      ) : project.image ? (
        <div className="overflow-hidden rounded-lg border border-hairline bg-black/20">
          <Image
            src={project.image}
            alt={`${project.name} interface`}
            width={1456}
            height={750}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : null}

      <p className="font-mono text-sm leading-relaxed text-muted">{project.blurb}</p>

      <ul className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.7rem] text-muted-dim"
          >
            {tech}
          </li>
        ))}
      </ul>

      <footer className="mt-auto flex flex-wrap gap-4 pt-2">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="inline-flex min-h-11 items-center font-mono text-xs text-accent underline-offset-4 hover:underline"
          >
            Open live ↗
          </a>
        ) : null}

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="inline-flex min-h-11 items-center font-mono text-xs text-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            Source ↗
          </a>
        ) : null}
      </footer>
    </article>
  );
}
