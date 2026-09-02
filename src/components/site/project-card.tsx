import type { Project } from "@/content/projects";
import type { Dictionary } from "@/content/i18n";
import { ProjectPreview } from "./project-preview";
import { ProjectDiagram } from "./project-diagram";
import { projectDiagrams } from "@/content/project-diagrams";

/** Short label saying what clicking this card will (or won't) do. */
function availability(project: Project, dict: Dictionary): string {
  if (project.liveUrl) return dict.work.liveLabel;
  return project.private ? dict.work.privateLabel : dict.work.internalLabel;
}

export function ProjectCard({
  project,
  dict,
}: {
  project: Project;
  dict: Dictionary;
}) {
  const isLive = Boolean(project.liveUrl);
  // Falls back to English if a locale is missing a blurb, so a gap shows as
  // untranslated copy rather than an empty card.
  const blurb = dict.projects[project.slug];
  const diagram = projectDiagrams[project.slug];

  return (
    <article
      className={`relative flex h-full flex-col gap-4 rounded-xl border border-hairline bg-surface p-5 transition-colors ${
        isLive ? "hover:border-accent/60" : ""
      }`}
    >
      {/* Stretched link: the whole card is the click target for a live project.
          An overlay anchor is used rather than wrapping the card, because the
          footer already contains a "Source" link and an anchor cannot nest
          inside another anchor. The footer sits above this overlay. */}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          aria-label={dict.work.openInNewTab(project.name)}
          className="absolute inset-0 z-10 rounded-xl"
        />
      ) : null}

      <header className="flex flex-wrap items-baseline justify-between gap-2">
        {/* Never translated in any locale — a product name and a repository
            name are both proper nouns.
            Monospace only for repos, where lowercase-hyphenated is literally
            the identifier. Products carry a real brand and get the
            proportional face, so the grid shows at a glance which cards are
            things with names and which are repositories. */}
        <h3
          className={`text-base tracking-tight text-foreground ${
            project.kind === "repo" ? "font-mono" : "font-medium"
          }`}
        >
          {project.name}
        </h3>
        <span className="text-[0.7rem] uppercase tracking-wider text-muted-dim">
          {availability(project, dict)}
        </span>
      </header>

      {/* A real screenshot always wins. The diagram is the fallback for the
          tools that are private or headless, so every card carries the same
          16:9 block instead of the grid mixing two card anatomies. */}
      {project.image ? (
        <ProjectPreview
          name={project.name}
          image={project.image}
          clip={project.clip}
        />
      ) : diagram ? (
        <ProjectDiagram diagram={diagram} />
      ) : null}

      <p className="text-sm leading-relaxed text-muted">{blurb}</p>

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
            className="inline-flex min-h-11 items-center text-xs text-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            {dict.work.source}
          </a>
        ) : null}
      </footer>
    </article>
  );
}
