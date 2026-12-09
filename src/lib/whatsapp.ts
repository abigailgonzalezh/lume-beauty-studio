import { siteConfig } from "@/config/site";

import {
  formatCurrency,
  formatDuration,
} from "@/lib/formatters";

import type { Service } from "@/types/service";
import type { BookingRequest } from "@/types/booking";

export function normalizeWhatsAppNumber(
  phone: string
): string {
  return phone.replace(/\D/g, "");
}

export function isValidWhatsAppNumber(
  phone: string
): boolean {
  const normalized =
    normalizeWhatsAppNumber(phone);

  return /^[1-9]\d{7,14}$/.test(normalized);
}

export function createWhatsAppUrl(
  phone: string,
  message: string
): string | null {
  if (!isValidWhatsAppNumber(phone)) {
    return null;
  }

  const normalized =
    normalizeWhatsAppNumber(phone);

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function formatBookingDate(
  date: string
): string {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(
    new Date(`${date}T12:00:00Z`)
  );
}

export function createBookingMessage(
  request: BookingRequest,
  service: Service
): string {
  const timePreference =
    siteConfig.booking.timePreferences.find(
      (preference) =>
        preference.value === request.preferredTime
    )?.label ?? "Cualquier horario";

  const lines = [
    siteConfig.booking.whatsappMessage,
    "",
    `*Nombre:* ${request.name.trim()}`,
    `*Servicio:* ${service.name}`,
    `*Precio:* ${formatCurrency(service.price)} MXN`,
    `*Duración:* ${formatDuration(service.duration)}`,
    `*Fecha preferida:* ${formatBookingDate(request.preferredDate)}`,
    `*Horario:* ${timePreference}`,
  ];

  if (request.notes.trim()) {
    lines.push(
      `*Comentarios:* ${request.notes.trim()}`
    );
  }

  lines.push(
    "",
    "¿Podrían confirmarme la disponibilidad? ¡Gracias!"
  );

  return lines.join("\n");
}

export function getBusinessWhatsAppUrl(
  message: string
): string | null {
  if (
    siteConfig.isDemo ||
    !siteConfig.whatsapp.enabled
  ) {
    return null;
  }

  return createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    message
  );
}
