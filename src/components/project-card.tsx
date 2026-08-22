import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/site-data";
import { statusLabel } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className={cn("group block", className)}
    >
      <article className="glass glass-e1 glass-interactive overflow-hidden">
        <div className="relative aspect-[16/11] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="photo h-full w-full object-cover transition-[opacity] duration-300 group-hover:opacity-90"
          />
        </div>
        <div className="p-6">
          <p className="mono-label">
            {project.code} · {project.location} · {project.year}
          </p>
          <h3 className="mt-3 font-display text-xl font-semibold text-parchment">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-fog">{project.summary}</p>
          <p className="mono-label mt-4 text-signal">{statusLabel[project.status]}</p>
        </div>
      </article>
    </Link>
  );
}
