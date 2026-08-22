import { useEffect } from "react";
import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { Building2, Hammer, Layers, LineChart, PencilRuler } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { useBooking } from "@/components/booking-context";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  component: Services,
  head: () => ({
    meta: [
      { title: "Our Services — Fieldmark Atelier" },
      {
        name: "description",
        content:
          "Real estate development, construction, investment, remodelling, and infrastructure — envelope first, from land to handover.",
      },
    ],
  }),
});

const icons = {
  building: Building2,
  hammer: Hammer,
  chart: LineChart,
  pencil: PencilRuler,
  layers: Layers,
} as const;

const serviceImages = [
  "/images/architecture.jpg",
  "/images/concrete.jpg",
  "/images/luxury-home.jpg",
  "/images/kitchen-forest.jpg",
  "/images/dusk-volume.jpg",
] as const;

function Services() {
  const { setOpen } = useBooking();
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <PageHero eyebrow="Our offer" title="What can we do" image="/images/architecture.jpg">
        <p className="text-sm leading-relaxed">
          Five registers of work. Each one treated with the same care as the
          glazing bar on the drawing.
        </p>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="mx-auto flex max-w-site flex-col gap-16 px-6 md:px-12">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const reverse = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2"
              >
                <Reveal className={reverse ? "lg:order-2" : undefined}>
                  <div className="overflow-hidden rounded-e2">
                    <img
                      src={serviceImages[i]}
                      alt=""
                      className="photo h-64 w-full object-cover md:h-80"
                    />
                  </div>
                </Reveal>
                <Reveal delay={1} className={reverse ? "lg:order-1" : undefined}>
                  <div className="glass glass-e2 p-8 md:p-11">
                    <Icon className="size-7 text-signal-dark" strokeWidth={1.5} />
                    <p className="mono-label mt-5 text-signal">{s.code}</p>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-parchment md:text-3xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-fog">{s.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-fog">{s.body}</p>
                    <button type="button" className="btn-brand mt-8" onClick={() => setOpen(true)}>
                      Book Appointment
                    </button>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative min-h-64 overflow-hidden">
        <img
          src="/images/night-glass.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/25" />
        <div className="relative mx-auto flex min-h-64 max-w-site items-center px-6 py-16 md:px-12">
          <Reveal>
            <div className="glass glass-e2 max-w-lg p-10">
              <p className="font-mono text-2xl font-medium tracking-wide text-parchment">
                …performance with style
              </p>
              <Link to="/portfolio" className="btn-ghost mt-8 inline-flex">
                See the work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
