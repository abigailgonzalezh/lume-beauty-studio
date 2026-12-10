import Image from "next/image";
import {
  ArrowUpRight,
  Clock3,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { serviceCategories } from "@/data/services";
import {
  formatCurrency,
  formatDuration,
} from "@/lib/formatters";
import { getServiceBookingUrl } from "@/lib/booking";
import type { Service } from "@/types/service";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
};

export function ServiceCard({
  service,
  className,
}: ServiceCardProps) {
  const category = serviceCategories.find(
    (item) => item.id === service.category
  );

  return (
    <article
      className={cn(
        "group flex h-full min-w-0 flex-col",
        "border border-espresso/10 bg-white",
        "transition-shadow duration-300",
        "hover:shadow-lg",
        className
      )}
    >
      {/* Service image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-blush">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          loading="lazy"
          className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
        />

        {/* Featured label */}
        {service.featured && (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-background px-3 py-2">
            <Sparkles
              size={12}
              aria-hidden="true"
            />

            <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-foreground">
              Destacado
            </span>
          </div>
        )}
      </div>

      {/* Service information */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Category */}
        <span className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
          {category?.label ?? "Belleza"}
        </span>

        {/* Service name */}
        <h3 className="mt-3 break-words font-heading text-3xl font-medium text-foreground">
          {service.name}
        </h3>

        {/* Description */}
        <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        {/* Price and duration */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-espresso/10 pt-5">

          <div className="flex items-center gap-2 text-muted">
            <Clock3
              size={16}
              aria-hidden="true"
            />

            <span className="font-body text-xs">
              {formatDuration(service.duration)}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="font-heading text-3xl font-semibold text-foreground">
              {formatCurrency(service.price)}
            </span>

            <span className="font-body text-[10px] text-muted">
              MXN
            </span>
          </div>
        </div>

        {/* Booking button */}
        <Button
          href={getServiceBookingUrl(service)}
          aria-label={`Reservar servicio: ${service.name}`}
          className="mt-5 w-full"
        >
          Reservar servicio

          <ArrowUpRight
            size={15}
            aria-hidden="true"
          />
        </Button>
      </div>
    </article>
  );
}
