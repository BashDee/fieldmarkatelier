import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useBooking } from "@/components/booking-context";
import { site } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Fieldmark Atelier" },
      {
        name: "description",
        content: `Write to Fieldmark Atelier at ${site.address}. ${site.email} · ${site.phone}.`,
      },
    ],
  }),
});

const STORAGE_KEY = "fieldmark-inquiries";

function Contact() {
  const { setOpen } = useBooking();
  const [ref, setRef] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const id = `INQ-${Date.now().toString(36).toUpperCase()}`;
    const inquiry = {
      id,
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      createdAt: new Date().toISOString(),
    };
    if (!inquiry.name || !inquiry.email || !inquiry.message) return;
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as unknown[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([inquiry, ...existing].slice(0, 40)));
    } catch {
      /* ignore quota */
    }
    setRef(id);
    form.reset();
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Write to the atelier." image="/images/workspace.jpg">
        <p className="text-sm leading-relaxed">
          A plot, a problem, a date. We answer within one working day.
        </p>
      </PageHero>

      <section className="relative overflow-hidden py-20 md:py-28">
        <img
          src="/images/garden.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk/45" />
        <div className="relative mx-auto grid max-w-site gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] md:px-12">
          <Reveal>
            <div className="glass glass-e2 p-8 md:p-11">
              {ref ? (
                <div>
                  <div className="mb-5 flex size-12 items-center justify-center rounded-full border border-signal text-signal">
                    <Check className="size-5" strokeWidth={2} />
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-parchment">Message received</h2>
                  <p className="mt-3 text-sm text-fog">
                    Keep the reference. A principal will reply by email.
                  </p>
                  <p className="mono-label mt-6 text-signal">{ref}</p>
                  <button type="button" className="btn-ghost mt-8" onClick={() => setRef(null)}>
                    Send another
                  </button>
                </div>
              ) : (
                <>
                  <p className="mono-label text-ember">Inquiry</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-parchment">
                    The plot, briefly
                  </h2>
                  <form className="mt-8 flex flex-col gap-4" onSubmit={onSubmit}>
                    <div>
                      <Label htmlFor="c-name">Full name</Label>
                      <Input id="c-name" name="name" required autoComplete="name" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="c-email">Email</Label>
                        <Input id="c-email" name="email" type="email" required autoComplete="email" />
                      </div>
                      <div>
                        <Label htmlFor="c-phone">Phone</Label>
                        <Input id="c-phone" name="phone" type="tel" autoComplete="tel" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="c-message">Message</Label>
                      <Textarea
                        id="c-message"
                        name="message"
                        rows={6}
                        required
                        placeholder="District, size, and what you want the building to do."
                      />
                    </div>
                    <Button type="submit" className="mt-2 self-start">
                      Send message
                    </Button>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            <Reveal delay={1}>
              <div className="glass glass-e1 p-8">
                <h2 className="font-display text-xl font-semibold text-parchment">Studio</h2>
                <ul className="mt-6 space-y-5">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span className="text-sm text-fog">{site.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-signal" />
                    <a href={`mailto:${site.email}`} className="text-sm text-fog hover:text-signal">
                      {site.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-signal" />
                    <a href={site.phoneHref} className="text-sm text-fog hover:text-signal">
                      {site.phone}
                    </a>
                  </li>
                </ul>
                <p className="mono-label mt-8">Monday–Friday · By appointment</p>
                <button type="button" className="btn-brand mt-6" onClick={() => setOpen(true)}>
                  Book Appointment
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
