import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { nav, site } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-parchment/10 pt-20 pb-10" id="site-footer">
      <img
        src="/images/night.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-dusk/55" />
      <div className="relative mx-auto grid max-w-site gap-12 px-6 md:grid-cols-3 md:px-12">
        <div className="glass glass-e3 p-8">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-fog">
            Fieldmark Atelier is conceived and built on the foundation of excellence, trust,
            integrity, professionalism and best practice. A reliable property development
            company with a proven track record — envelope first, always.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
              className="flex size-9 items-center justify-center rounded-full bg-pane text-dusk transition-colors duration-150 hover:bg-signal hover:text-signal-fg"
            >
              <Facebook className="size-4" />
            </a>
            <Link
              to="/contact"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-full bg-pane text-dusk transition-colors duration-150 hover:bg-signal hover:text-signal-fg"
            >
              <Instagram className="size-4" />
            </Link>
            <Link
              to="/contact"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center rounded-full bg-pane text-dusk transition-colors duration-150 hover:bg-signal hover:text-signal-fg"
            >
              <Linkedin className="size-4" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-pane">Site Map</h4>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-signal transition-colors duration-150 hover:text-ember"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-pane">Contact Us</h4>
          <ul className="mt-5 space-y-5">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" />
              <span className="text-sm text-pane/80">{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-signal" />
              <a href={`mailto:${site.email}`} className="text-sm text-pane/80 hover:text-signal">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-signal" />
              <a href={site.phoneHref} className="text-sm text-pane/80 hover:text-signal">
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="relative mx-auto mt-14 max-w-site border-t border-pane/15 px-6 pt-6 text-center text-xs text-pane/60 md:px-12">
        © {site.year} Fieldmark Atelier. All rights reserved. {site.motto}
      </p>
    </footer>
  );
}
