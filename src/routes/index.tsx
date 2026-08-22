import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Hammer, Layers, LineChart, PencilRuler } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { useBooking } from "@/components/booking-context";
import { featuredSlugs, getProject, services, site, values } from "@/lib/site-data";

export const Route = createFileRoute("/")({ component: Home });

const serviceIcons = {
  building: Building2,
  hammer: Hammer,
  chart: LineChart,
  pencil: PencilRuler,
  layers: Layers,
} as const;

function Home() {
  const { setOpen } = useBooking();
  const featured = featuredSlugs.map((slug) => getProject(slug)).filter(Boolean);

  return (
    <>
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="A contemporary residence with a glass garden elevation and still pool"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dusk/40 via-dusk/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-site px-6 py-28 md:px-12">
          <div className="glass glass-e2 max-w-xl p-8 md:p-11">
            <p className="mono-label text-signal">Fieldmark Atelier · Abuja</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-parchment md:text-6xl">
              We design and build modern <span className="text-signal">structures</span>
            </h1>
            <p className="mono-label mt-5 text-fog">{site.motto}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/portfolio" className="btn-ghost">
                See our Projects
              </Link>
              <button type="button" className="btn-brand" onClick={() => setOpen(true)}>
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="mx-auto grid max-w-site items-center gap-14 px-6 md:grid-cols-2 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Who we are</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl">
              We build modern, environmentally <span className="text-signal-dark">conscious homes.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-fog">
              We specify the envelope the way others specify paint — as structure, not finish.
              Glass, stone, and shade, jointly designed. Living spaces that stay cool in Abuja’s
              dry season and dry in the rains. An incredible experience, delivered without the
              brochure language.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-signal hover:text-parchment"
            >
              The atelier <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
          <Reveal delay={1}>
            <div className="glass glass-e1 p-2.5">
              <div className="grid grid-cols-[1.3fr_1fr] items-end gap-2.5">
                <img
                  src="/images/bedroom-linen.jpg"
                  alt="A quiet bedroom with pale timber and linen"
                  className="photo h-80 w-full object-cover md:h-[440px]"
                />
                <img
                  src="/images/kitchen.jpg"
                  alt="A modern kitchen opening to a garden"
                  className="photo h-64 w-full object-cover md:h-96"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <img
          src="/images/dusk-house.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/25" />
        <div className="relative mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <div className="ml-auto max-w-lg">
              <ul className="flex flex-col gap-3">
                {values.map((v) => (
                  <li key={v.title} className="glass glass-e1 glass-interactive px-6 py-5">
                    <p className="font-display text-lg font-semibold text-parchment">{v.title}</p>
                    <p className="mt-1 text-sm text-fog">{v.copy}</p>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn-brand mt-6" onClick={() => setOpen(true)}>
                Book Appointment
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative" id="services">
        <img
          src="/images/architecture.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/35" />
        <div className="relative grid lg:grid-cols-[320px_1fr]">
          <div className="flex flex-col justify-center bg-dusk px-8 py-16 md:px-12 md:py-24">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-11 bg-pane/40" />
              <span className="mono-label text-pane/70">Our offer</span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-pane">What can we do</h2>
            <p className="mono-label mt-6 text-signal">{site.motto}</p>
          </div>
          <div className="px-6 py-16 md:px-12 md:py-24">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((s) => {
                const Icon = serviceIcons[s.icon];
                return (
                  <Reveal key={s.slug}>
                    <Link
                      to="/services"
                      hash={s.slug}
                      className="glass glass-e2 glass-interactive block h-full p-9"
                    >
                      <Icon className="mb-5 size-7 text-signal-dark" strokeWidth={1.5} />
                      <p className="mono-label mb-2">{s.code}</p>
                      <h3 className="font-display text-lg font-semibold text-parchment">{s.title}</h3>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mono-label text-ember">Selected work</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-parchment">
                  Projects in the city
                </h2>
              </div>
              <Link to="/projects" className="btn-ghost">
                All projects
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p, i) =>
              p ? (
                <Reveal key={p.slug} delay={i as 0 | 1 | 2}>
                  <ProjectCard project={p} />
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="relative min-h-72 overflow-hidden">
        <img
          src="/images/villa-pool.jpg"
          alt="A hillside villa envelope at dusk"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/20" />
        <div className="relative mx-auto flex min-h-72 max-w-site items-center px-6 py-16 md:px-12">
          <Reveal>
            <div className="glass glass-e2 max-w-lg p-10 md:p-14">
              <p className="font-mono text-2xl font-medium tracking-wide text-parchment md:text-3xl">
                {site.motto}
              </p>
              <Link to="/contact" className="btn-ghost mt-8 inline-flex">
                Start a conversation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
