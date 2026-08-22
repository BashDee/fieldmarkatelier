import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { useBooking } from "@/components/booking-context";
import { projects, statusLabel } from "@/lib/site-data";

export const Route = createFileRoute("/projects/new")({
  component: NewProjects,
  head: () => ({
    meta: [
      { title: "New Projects — Fieldmark Atelier" },
      {
        name: "description",
        content:
          "Work on site and upcoming at Fieldmark Atelier — courtyard houses, lakeside townhouses, hillside villas.",
      },
    ],
  }),
});

function NewProjects() {
  const { setOpen } = useBooking();
  const live = projects.filter((p) => p.status === "in-progress");
  const upcoming = projects.filter((p) => p.status === "upcoming");

  return (
    <>
      <PageHero eyebrow="New projects" title="Still on the drawings — or already on site." image="/images/townhouses-dusk.jpg">
        <p className="text-sm leading-relaxed">
          Work that has not been handed over. Positions for clients who prefer
          a building they understand to a brochure they don’t.
        </p>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">On site</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-parchment">The house being built</h2>
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {live.map((p) => (
              <Reveal key={p.slug}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group grid gap-6 sm:grid-cols-2"
                >
                  <div className="overflow-hidden rounded-e2">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="photo h-64 w-full object-cover transition-[opacity] duration-300 group-hover:opacity-90 sm:h-full"
                    />
                  </div>
                  <div className="glass glass-e2 flex flex-col justify-center p-8">
                    <p className="mono-label">
                      {p.code} · {p.location} · {p.year}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-parchment">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{p.summary}</p>
                    <p className="mono-label mt-5 text-signal">{statusLabel[p.status]}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mono-label mt-20 text-ember">Upcoming</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-parchment">After the rains</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {upcoming.map((p, i) => (
              <Reveal key={p.slug} delay={i as 0 | 1 | 2}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 glass glass-e2 flex flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <p className="mono-label text-signal">Interest</p>
                <p className="mt-2 font-display text-2xl font-semibold text-parchment">
                  A plot on one of these sites.
                </p>
              </div>
              <button type="button" className="btn-brand" onClick={() => setOpen(true)}>
                Book Appointment
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
