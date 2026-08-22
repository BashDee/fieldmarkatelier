import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { projects, type ProjectStatus } from "@/lib/site-data";

export const Route = createFileRoute("/projects/")({
  component: ProjectsIndex,
  head: () => ({
    meta: [
      { title: "Projects — Fieldmark Atelier" },
      {
        name: "description",
        content:
          "The Fieldmark ledger — completed, on site, and upcoming work across Abuja. Codes, locations, years.",
      },
    ],
  }),
});

const filters: { id: "all" | ProjectStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "completed", label: "Completed" },
  { id: "in-progress", label: "On site" },
  { id: "upcoming", label: "Upcoming" },
];

function ProjectsIndex() {
  const [filter, setFilter] = useState<"all" | ProjectStatus>("all");
  const list = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <>
      <PageHero eyebrow="Projects" title="The ledger." image="/images/garden.jpg">
        <p className="text-sm leading-relaxed">
          Every job has a code, a district, and a year. Filter by status, or
          go straight to work that has not yet been handed over.
        </p>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "min-h-11 rounded-e1 px-4 text-sm font-medium transition-[background-color,color] duration-150",
                    filter === f.id
                      ? "bg-signal text-signal-fg"
                      : "glass glass-e1 glass-interactive text-parchment",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <Link to="/projects/new" className="btn-ghost">
              New projects
            </Link>
          </div>
          <p className="mono-label mt-8">
            {list.length.toString().padStart(2, "0")} · {filter === "all" ? "all work" : filter}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) as 0 | 1 | 2}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
