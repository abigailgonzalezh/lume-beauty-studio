import type { Service } from "@/types/service";

export function getServiceBookingUrl(
  service: Service
): string {
  const params = new URLSearchParams({
    service: service.id,
  });

  return `/?${params.toString()}#contacto`;
}
