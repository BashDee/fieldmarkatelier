import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { useBooking } from "@/components/booking-context";
import { getProject, projects, site, statusLabel } from "@/lib/site-data";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectDetail,
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — Fieldmark Atelier` },
      {
        name: "description",
        content: loaderData?.summary ?? site.tagline,
      },
    ],
  }),
});

function ProjectDetail() {
  const project = Route.useLoaderData();
  const { setOpen } = useBooking();
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const specs = [
    { k: "Code", v: project.code },
    { k: "Location", v: project.location },
    { k: "Year", v: project.year },
    { k: "Status", v: statusLabel[project.status] },
    { k: "Typology", v: project.typology },
    { k: "Area", v: project.area },
    { k: "Service", v: project.service },
  ];

  return (
    <>
      <section className="relative min-h-[62vh] overflow-hidden">
        <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-dusk/45 via-dusk/15 to-transparent" />
        <div className="relative mx-auto flex min-h-[62vh] max-w-site items-end px-6 py-20 md:px-12">
          <div className="glass glass-e2 max-w-2xl p-8 md:p-11">
            <p className="mono-label text-ember">
              {project.code} · {project.location} · {project.year}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-parchment md:text-5xl">
              {project.title}
            </h1>
            <p className="mono-label mt-6 text-signal">{statusLabel[project.status]}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-site gap-12 px-6 lg:grid-cols-[1fr_20rem] md:px-12">
          <div>
            <Reveal>
              <Link
                to="/projects"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-fog hover:text-signal"
              >
                <ArrowLeft className="size-4" /> All projects
              </Link>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-fog">{project.body}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fog">{project.summary}</p>
              <button type="button" className="btn-brand mt-8" onClick={() => setOpen(true)}>
                Enquire about this plot
              </button>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <dl className="glass glass-e1 p-7">
              {specs.map((s) => (
                <div key={s.k} className="flex flex-col gap-1 border-b border-parchment/10 py-3 last:border-b-0">
                  <dt className="mono-label">{s.k}</dt>
                  <dd className="font-mono text-sm tracking-wide text-parchment">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Gallery</p>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.gallery.map((src, i) => (
              <Reveal key={src} delay={(i % 3) as 0 | 1 | 2}>
                <div className="overflow-hidden rounded-e1">
                  <img src={src} alt="" className="photo h-64 w-full object-cover md:h-80" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Also in the ledger</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-parchment">Other work</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i as 0 | 1 | 2}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
