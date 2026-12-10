import { siteConfig } from "../config/site";
import type { Service } from "@/types/service";

import type {
  BookingRequest,
  BookingErrors,
} from "@/types/booking";

export function getServiceBookingUrl(
  service: Service
): string {
  const params = new URLSearchParams({
    service: service.id,
  });

  return `/?${params.toString()}#contacto`;
}

const businessDateFormatter = new Intl.DateTimeFormat("en", {
  calendar: "iso8601",
  numberingSystem: "latn",
  timeZone: siteConfig.booking.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function getTodayDate(now = new Date()): string {
  const parts = businessDateFormatter.formatToParts(now);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

export function validateBooking(
  request: BookingRequest,
  services: readonly Service[],
  now = new Date()
): BookingErrors {
  const errors: BookingErrors = {};

  const name = request.name.trim();

  if (name.length < 2) {
    errors.name = "Ingresa un nombre válido.";
  } else if (name.length > 80) {
    errors.name =
      "El nombre no debe superar los 80 caracteres.";
  }

  const selectedService = services.find(
    (service) =>
      service.id === request.serviceId &&
      service.available
  );

  if (!selectedService) {
    errors.serviceId =
      "Selecciona un servicio disponible.";
  }

  if (!request.preferredDate) {
    errors.preferredDate =
      "Selecciona una fecha preferida.";
  } else {
    const date = new Date(
      `${request.preferredDate}T00:00:00Z`
    );

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(
        request.preferredDate
      ) ||
      request.preferredDate.startsWith("0000-") ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== request.preferredDate
    ) {
      errors.preferredDate =
        "Selecciona una fecha válida.";
    } else if (
      request.preferredDate < getTodayDate(now)
    ) {
      errors.preferredDate =
        "La fecha no puede ser anterior a hoy.";
    } else if (date.getUTCDay() === 0) {
      errors.preferredDate =
        "El estudio permanece cerrado los domingos.";
    }
  }

  if (
    !["morning", "afternoon", "any"].includes(
      request.preferredTime
    )
  ) {
    errors.preferredTime =
      "Selecciona una preferencia de horario.";
  }

  if (request.notes.length > 500) {
    errors.notes =
      "Los comentarios no deben superar los 500 caracteres.";
  }

  return errors;
}
