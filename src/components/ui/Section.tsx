import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type SectionVariant = "default" | "white" | "blush" | "dark";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  variant?: SectionVariant;
};

const variants: Record<SectionVariant, string> = {
  default: "bg-background text-foreground",
  white: "bg-white text-foreground",
  blush: "bg-blush text-foreground",
  dark: "bg-espresso text-white",
};

export function Section({
  children,
  className,
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={cn(
        "py-16 md:py-24 lg:py-28",
        variants[variant],
        className
      )}
    >
      {children}
    </section>
  );
}
