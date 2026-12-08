import { Quote, Star } from "lucide-react";

import type { Testimonial } from "@/types/testimonial";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

export function TestimonialCard({
  testimonial,
  className,
}: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "flex h-full min-w-0 flex-col",
        "border border-espresso/10 bg-background",
        "p-6 sm:p-8",
        "transition-shadow duration-300",
        "hover:shadow-md",
        className
      )}
    >
      {/* Quote icon and demo label */}
      <div className="flex items-start justify-between gap-3">
        <Quote
          size={38}
          className="text-accent"
          aria-hidden="true"
        />

        {testimonial.isIllustrative && (
          <span className="border border-espresso/15 px-3 py-1 font-body text-[10px] font-medium uppercase tracking-wider text-muted">
            Ejemplo
          </span>
        )}
      </div>

      {/* Rating */}
      <div
        role="img"
        aria-label={`${testimonial.rating} de 5 estrellas`}
        className="mt-5 flex items-center gap-1"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={16}
            aria-hidden="true"
            className={cn(
              index < testimonial.rating
                ? "fill-taupe text-taupe"
                : "fill-transparent text-taupe"
            )}
          />
        ))}
      </div>

      {/* Testimonial content */}
      <blockquote className="mt-5 flex-1">
        <p className="font-heading text-2xl font-medium italic leading-relaxed text-foreground">
          &ldquo;{testimonial.comment}&rdquo;
        </p>
      </blockquote>

      {/* Customer information */}
      <div className="mt-7 flex items-center gap-3 border-t border-espresso/10 pt-6">

        {/* Avatar */}
        <div
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush font-heading text-xl font-semibold text-espresso"
        >
          {testimonial.initials}
        </div>

        {/* Customer name and service */}
        <div className="min-w-0">
          <p className="break-words font-body text-sm font-semibold text-foreground">
            {testimonial.name}
          </p>

          <p className="mt-1 font-body text-xs text-muted">
            {testimonial.service}
          </p>
        </div>
      </div>
    </article>
  );
}
