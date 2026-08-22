import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects, statusLabel } from "@/lib/site-data";

export const Route = createFileRoute("/portfolio")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Portfolio — Fieldmark Atelier" },
      {
        name: "description",
        content:
          "Completed work by Fieldmark Atelier in Abuja — residences, mixed-use, envelopes, and civil works.",
      },
    ],
  }),
});

function Portfolio() {
  const completed = projects.filter((p) => p.status === "completed");
  const featured = completed[0];
  const rest = completed.slice(1);

  return (
    <>
      <PageHero eyebrow="Portfolio" title="Work that is already in the city." image="/images/dusk-house.jpg">
        <p className="text-sm leading-relaxed">
          Completed envelopes, photographed as they sit — not as they were
          rendered. The rest of the ledger is on Projects.
        </p>
      </PageHero>

      {featured && (
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-site px-6 md:px-12">
            <Reveal>
              <Link
                to="/projects/$slug"
                params={{ slug: featured.slug }}
                className="group grid items-stretch gap-8 lg:grid-cols-2"
              >
                <div className="overflow-hidden rounded-e2">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="photo h-72 w-full object-cover transition-[opacity] duration-300 group-hover:opacity-90 md:h-full md:min-h-96"
                  />
                </div>
                <div className="glass glass-e2 flex flex-col justify-center p-8 md:p-12">
                  <p className="mono-label">
                    {featured.code} · {featured.location} · {featured.year}
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-semibold text-parchment">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-fog">{featured.summary}</p>
                  <p className="mono-label mt-6 text-signal">{statusLabel[featured.status]}</p>
                  <span className="btn-ghost mt-8 self-start">Read the project</span>
                </div>
              </Link>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) as 0 | 1 | 2}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-fog">On site and upcoming work lives with the live ledger.</p>
                <Link to="/projects" className="btn-ghost">
                  All projects
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
