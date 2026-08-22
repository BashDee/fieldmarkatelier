import * as React from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full rounded-e1 border border-parchment/15 bg-obsidian/50 px-4 py-3 text-sm text-parchment",
        "placeholder:text-fog/70",
        "transition-[border-color] duration-150 ease-out",
        "hover:border-parchment/30",
        "focus-visible:border-signal focus-visible:outline-none",
        className,
      )}
      {...props}
    />
  );
}
