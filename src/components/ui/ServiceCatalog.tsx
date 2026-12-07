"use client";

import { useState } from "react";

import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServiceFilters } from "@/components/ui/ServiceFilters";
import { Button } from "@/components/ui/Button";

import type {
  Service,
  ServiceCategoryInfo,
  ServiceFilter,
} from "@/types/service";

type ServiceCatalogProps = {
  services: Service[];
  categories: ServiceCategoryInfo[];
};

export function ServiceCatalog({
  services,
  categories,
}: ServiceCatalogProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceFilter>("all");

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter(
          (service) =>
            service.category === selectedCategory
        );

  const serviceCount = filteredServices.length;

  return (
    <div className="mt-12 min-w-0">
      {/* Category filters */}
      <ServiceFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Results count */}
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-8 font-body text-xs text-muted sm:text-sm"
      >
        {serviceCount}{" "}
        {serviceCount === 1
          ? "servicio disponible"
          : "servicios disponibles"}
      </p>

      {/* Service results */}
      {serviceCount > 0 ? (
        <div className="mt-5 grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 border border-espresso/10 bg-background px-6 py-16 text-center">
          <h3 className="font-heading text-3xl font-medium">
            No hay servicios disponibles
          </h3>

          <p className="mx-auto mt-4 max-w-md font-body text-sm text-muted">
            Por el momento no contamos con servicios
            disponibles en esta categoría. Explora
            nuestras otras opciones.
          </p>

          <Button
            variant="outline"
            className="mt-6"
            onClick={() =>
              setSelectedCategory("all")
            }
          >
            Ver todos los servicios
          </Button>
        </div>
      )}
    </div>
  );
}
