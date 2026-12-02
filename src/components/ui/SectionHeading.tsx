import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center"
          ? "mx-auto text-center"
          : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "font-body text-xs font-semibold uppercase tracking-[0.3em]",
            isDark ? "text-blush" : "text-muted"
          )}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={cn(
          "mt-4 font-heading text-4xl font-medium md:text-5xl lg:text-6xl",
          isDark ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 font-body text-sm leading-relaxed md:text-base",
            isDark ? "text-blush" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
