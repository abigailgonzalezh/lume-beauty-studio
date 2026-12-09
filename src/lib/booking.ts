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

export function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(
    today.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    today.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function validateBooking(
  request: BookingRequest,
  services: readonly Service[]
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
      `${request.preferredDate}T12:00:00`
    );

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(
        request.preferredDate
      ) ||
      Number.isNaN(date.getTime())
    ) {
      errors.preferredDate =
        "Selecciona una fecha válida.";
    } else if (
      request.preferredDate < getTodayDate()
    ) {
      errors.preferredDate =
        "La fecha no puede ser anterior a hoy.";
    } else if (date.getDay() === 0) {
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
