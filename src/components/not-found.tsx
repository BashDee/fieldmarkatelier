import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      <img
        src="/images/night.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-dusk/35" />
      <div className="relative glass glass-e3 max-w-lg p-10 text-center md:p-14">
        <p className="mono-label text-ember">404 · Plot not found</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-parchment">
          This plot is empty.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-fog">
          The page isn’t on the drawings. Return to the atelier, or write to us
          if you were sent a link that should exist.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <Link to="/" className="btn-brand">
            Home
          </Link>
          <Link to="/contact" className="btn-ghost">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
