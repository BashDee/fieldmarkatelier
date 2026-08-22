import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { useBooking } from "@/components/booking-context";
import { process, site, values } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About Us — Fieldmark Atelier" },
      {
        name: "description",
        content:
          "Fieldmark Atelier is a property development practice in Kado Estate, Abuja. Envelope first — glass, stone, and shade, jointly designed.",
      },
    ],
  }),
});

const facts = [
  { k: "Studio", v: "Kado Estate, Abuja" },
  { k: "Practice", v: "Development & glazing" },
  { k: "Visit", v: "By appointment" },
  { k: "Motto", v: site.motto },
] as const;

function About() {
  const { setOpen } = useBooking();

  return (
    <>
      <PageHero eyebrow="About the atelier" title="The envelope is the building." image="/images/facade.jpg">
        <p className="text-sm leading-relaxed">
          We talk about buildings the way a glazier talks about a pane — plainly,
          by the joint, with pride in the craft.
        </p>
      </PageHero>

      <section className="py-24 md:py-28">
        <div className="mx-auto grid max-w-site items-center gap-14 px-6 md:grid-cols-2 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Who we are</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl">
              A development practice that specifies glass as structure.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-fog">
              Fieldmark Atelier is conceived and built on excellence, trust, integrity,
              professionalism and best practice. We have grown in size and portfolio to
              become a reliable property development company — residences, small mixed-use,
              and the civil work that lets them sit dry.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-fog">
              The studio is on Kolo Street in Kado Estate. Work is in Abuja’s established
              districts: Kado, Maitama, Asokoro, Jabi, Guzape, Katampe. We do not sell air.
              A named plot, a named envelope, a named programme.
            </p>
          </Reveal>
          <Reveal delay={1}>
            <div className="glass glass-e1 p-2.5">
              <div className="grid grid-cols-[1.3fr_1fr] items-end gap-2.5">
                <img
                  src="/images/living-pool.jpg"
                  alt="A living room opening onto a still pool"
                  className="photo h-72 w-full object-cover md:h-96"
                />
                <img
                  src="/images/workspace.jpg"
                  alt="The atelier drawing table"
                  className="photo h-56 w-full object-cover md:h-80"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto grid max-w-site gap-3 px-6 sm:grid-cols-2 lg:grid-cols-4 md:px-12">
          {facts.map((f, i) => (
            <Reveal key={f.k} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div className="glass glass-e1 px-6 py-6">
                <p className="mono-label">{f.k}</p>
                <p className="mt-2 font-display text-lg font-semibold text-parchment">{f.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Held to a line</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-parchment">
              Integrity, partnership, excellence.
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i as 0 | 1 | 2}>
                <li className="glass glass-e1 h-full px-7 py-8">
                  <p className="mono-label text-signal">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-parchment">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{v.copy}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <img
          src="/images/concrete.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/40" />
        <div className="relative mx-auto max-w-site px-6 md:px-12">
          <Reveal>
            <p className="mono-label text-ember">How a house is made</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-parchment">
              Brief, site, envelope, build, handover.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={Math.min(i, 3) as 0 | 1 | 2 | 3}>
                <li className="glass glass-e1 h-full px-5 py-6">
                  <p className="mono-label text-signal">{p.step}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-parchment">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{p.copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto flex max-w-site flex-col items-start gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-12">
          <Reveal>
            <p className="mono-label text-ember">Visit</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold text-parchment">
              The studio is on Kolo Street. Come with a plot, not a mood board.
            </h2>
            <p className="mt-4 max-w-md text-sm text-fog">{site.address}</p>
          </Reveal>
          <Reveal delay={1}>
            <div className="flex flex-wrap gap-4">
              <button type="button" className="btn-brand" onClick={() => setOpen(true)}>
                Book Appointment
              </button>
              <Link to="/contact" className="btn-ghost">
                Write to us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
