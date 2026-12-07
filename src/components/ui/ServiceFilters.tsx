import { cn } from "@/lib/utils";
import type {
  ServiceCategoryInfo,
  ServiceFilter,
} from "@/types/service";

type ServiceFiltersProps = {
  categories: ServiceCategoryInfo[];
  selectedCategory: ServiceFilter;
  onCategoryChange: (category: ServiceFilter) => void;
};

export function ServiceFilters({
  categories,
  selectedCategory,
  onCategoryChange,
}: ServiceFiltersProps) {
  const filters = [
    {
      id: "all" as const,
      label: "Todos",
    },
    ...categories,
  ];

  return (
    <div
      role="group"
      aria-label="Filtrar servicios por categoría"
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
    >
      {filters.map((filter) => {
        const isActive =
          selectedCategory === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() =>
              onCategoryChange(filter.id)
            }
            className={cn(
              "min-h-11 border px-4 py-3",
              "font-body text-xs font-semibold",
              "transition-colors duration-200",
              "sm:px-6 sm:text-sm",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-espresso/20 bg-transparent text-foreground hover:border-primary hover:bg-blush/40"
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
