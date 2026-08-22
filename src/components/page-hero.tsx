import type { ReactNode } from "react";
import { site } from "@/lib/site-data";

export function PageHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  image: string;
}) {
  return (
    <section className="relative min-h-[52vh] overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-dusk/45 via-dusk/15 to-transparent" />
      <div className="relative mx-auto flex min-h-[52vh] max-w-site items-end px-6 py-20 md:px-12">
        <div className="glass glass-e2 max-w-xl p-8 md:p-11">
          <p className="mono-label text-ember">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-parchment md:text-5xl">
            {title}
          </h1>
          {children && <div className="mt-4 text-fog">{children}</div>}
          <p className="mono-label mt-6 text-signal">{site.motto}</p>
        </div>
      </div>
    </section>
  );
}
