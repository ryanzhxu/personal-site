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
  // Every card shows the same number of tags, so cards stay the same height
  // regardless of how many technologies a project's stack actually lists.
  const maxTags = 3;
  const visibleStack = project.stack.slice(0, maxTags);
  const hiddenStackCount = project.stack.length - visibleStack.length;

  return (
    <article
      className={`relative flex h-full flex-col gap-3 rounded-xl border border-hairline bg-surface p-4 transition-colors ${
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

      {/* flex-nowrap + shrink-0 on the label: the label must never wrap onto
          its own line (that doubled the header's height for longer repo
          names paired with the longer "private/internal" labels) — the
          title truncates into whatever space is left instead. */}
      <header className="flex flex-nowrap items-baseline justify-between gap-2">
        {/* Never translated in any locale — a product name and a repository
            name are both proper nouns.
            Monospace only for repos, where lowercase-hyphenated is literally
            the identifier. Products carry a real brand and get the
            proportional face, so the grid shows at a glance which cards are
            things with names and which are repositories. */}
        <h3
          className={`min-w-0 truncate text-base tracking-tight text-foreground ${
            project.kind === "repo" ? "font-mono" : "font-medium"
          }`}
        >
          {project.name}
        </h3>
        <span className="shrink-0 whitespace-nowrap text-[0.7rem] uppercase tracking-wider text-muted-dim">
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

      {/* min-h reserves the full 2 lines even when a blurb is short enough to
          only need one — line-clamp only caps a maximum, it doesn't reserve a
          minimum, so without this a short blurb still makes a shorter card. */}
      <p className="line-clamp-2 min-h-[2.85rem] text-sm leading-relaxed text-muted">{blurb}</p>

      {/* Fixed to one row's height and clips an overflowing wrap: a 4th chip
          (3 visible + the "+N" badge) doesn't always fit one row for longer
          tech names, and a wrapped 2nd row would make this card taller than
          the rest. The full stack is one click away on the repo itself. */}
      <ul className="flex h-8 flex-wrap gap-2 overflow-hidden">
        {visibleStack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.7rem] text-muted-dim"
          >
            {tech}
          </li>
        ))}
        {hiddenStackCount > 0 ? (
          <li className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[0.7rem] text-muted-dim">
            +{hiddenStackCount}
          </li>
        ) : null}
      </ul>

      {/* z-20 keeps Source clickable above the stretched overlay link.
          min-h reserves the Source link's own height even when a project has
          no repoUrl, so a card without a Source link isn't shorter than one
          with it. */}
      <footer className="relative z-20 mt-auto flex min-h-[3.25rem] flex-wrap gap-4 pt-2">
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
