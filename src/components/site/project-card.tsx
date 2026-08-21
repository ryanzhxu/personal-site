import Image from "next/image";
import type { Project } from "@/content/projects";

/** Short label saying what clicking this card will (or won't) do. */
function availability(project: Project): string {
  if (project.liveUrl) return "Live · opens in a new tab";
  return project.private ? "Private · preview only" : "Internal · preview only";
}

export function ProjectCard({ project }: { project: Project }) {
  const isLive = Boolean(project.liveUrl);

  return (
    <article
      className={`relative flex h-full flex-col gap-4 rounded-xl border border-hairline bg-surface p-5 transition-colors ${
        isLive ? "hover:border-accent/60" : ""
      }`}
    >
      {/* Stretched link: the whole card is the click target for a live project.
          An overlay anchor is used rather than wrapping the card in one, because
          the footer already contains a "Source" link and an anchor cannot be
          nested inside another anchor. The footer sits above this overlay. */}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          aria-label={`Open ${project.name} in a new tab`}
          className="absolute inset-0 z-10 rounded-xl"
        />
      ) : null}

      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-base tracking-tight text-foreground">
          {project.name}
        </h3>
        <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-dim">
          {availability(project)}
        </span>
      </header>

      {project.image ? (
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

      {/* z-20 keeps Source clickable above the stretched overlay link. */}
      <footer className="relative z-20 mt-auto flex flex-wrap gap-4 pt-2">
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
