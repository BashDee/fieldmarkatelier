import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <div
      className={cn("logo-mark relative grid size-8 shrink-0 grid-cols-2 grid-rows-2 gap-0.5", className)}
      aria-hidden="true"
    >
      <div className="quad bg-signal" />
      <div className="quad bg-signal" />
      <div className="quad bg-signal" />
      <div className="quad bg-signal" />
      <div className="center absolute top-1/2 left-1/2 grid size-4 -translate-x-1/2 -translate-y-1/2 grid-cols-2 grid-rows-2 gap-px bg-pane p-px">
        <span className="bg-ember" />
        <span className="bg-pane" />
        <span className="bg-pane" />
        <span className="bg-ember" />
      </div>
    </div>
  );
}

export function Logo({
  to = "/",
  compact = false,
}: {
  to?: string;
  compact?: boolean;
}) {
  return (
    <Link to={to} className="flex items-center gap-3" aria-label="Fieldmark Atelier, home">
      <LogoMark />
      <div className="leading-none">
        <div className="font-display text-[16.5px] font-extrabold tracking-wide">
          <span className="text-signal">FIELD</span>
          <span className="text-ember">MARK</span>
        </div>
        {!compact && (
          <div className="mt-0.5 font-sans text-[10.5px] font-bold tracking-[0.28em] text-fog">
            ATELIER
          </div>
        )}
      </div>
    </Link>
  );
}
