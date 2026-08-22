import type { ErrorComponentProps } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-obsidian px-6 py-24 text-center text-parchment">
      <div className="glass glass-e2 max-w-md p-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-ember text-ember" aria-hidden="true">
          <TriangleAlert className="size-5" strokeWidth={1.75} />
        </span>
        <h1 className="mt-5 font-display text-2xl font-semibold text-parchment">
          Something went wrong
        </h1>
        <p className="mt-3 max-w-md text-sm break-words text-fog">
          {error.message || "An unexpected error occurred. Try reloading the page."}
        </p>
        <Link to="/" className="btn-brand mt-8 inline-flex">
          Return home
        </Link>
      </div>
    </main>
  );
}
