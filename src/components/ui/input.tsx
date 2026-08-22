import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-e1 border border-parchment/15 bg-obsidian/50 px-4 text-sm text-parchment",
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
