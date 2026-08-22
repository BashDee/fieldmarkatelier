import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap min-h-11 transition-[background-color,transform,color,border-color] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]",
  {
    variants: {
      variant: {
        brand:
          "rounded-e0 bg-signal px-5 py-2.5 text-sm tracking-wide text-signal-fg hover:bg-[#3cf2ab] hover:active:not-disabled:translate-y-0 hover:-translate-y-px",
        glass:
          "glass glass-e1 glass-interactive px-5 py-2.5 text-sm text-parchment",
        ghost:
          "min-h-11 rounded-none border-b-2 border-signal px-0 text-sm text-signal hover:border-parchment hover:text-parchment",
        outline:
          "rounded-e1 border border-fog/30 px-5 py-2.5 text-sm text-parchment hover:border-signal hover:text-signal",
      },
    },
    defaultVariants: { variant: "brand" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({
  className,
  variant,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}
