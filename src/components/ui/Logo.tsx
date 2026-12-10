import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

export function Logo({
  variant = "light",
  className,
}: LogoProps) {
  return (
    <Link
      href="/#inicio"
      aria-label={`${siteConfig.name} - Inicio`}
      className={cn(
        "inline-flex flex-col items-center",
        variant === "dark"
          ? "text-ivory"
          : "text-espresso",
        className
      )}
    >
      <span className="font-heading text-5xl font-medium leading-none">
        {siteConfig.shortName}
      </span>

      <span className="mt-1 font-body text-[9px] font-medium uppercase tracking-[0.35em]">
        Beauty Studio
      </span>
    </Link>
  );
}
