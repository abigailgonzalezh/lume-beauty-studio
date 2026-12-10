"use client";

import {
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

import { useSearchParams } from "next/navigation";

import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Copy,
} from "lucide-react";

import {
  createBookingMessage,
  getBusinessWhatsAppUrl,
} from "@/lib/whatsapp";

import { Button } from "@/components/ui/Button";

import { siteConfig } from "@/config/site";

import {
  getTodayDate,
  validateBooking,
} from "@/lib/booking";

import {
  formatCurrency,
  formatDuration,
} from "@/lib/formatters";

import { cn } from "@/lib/utils";

import type { Service } from "@/types/service";

import type {
  BookingRequest,
  BookingErrors,
  BookingTimePreference,
} from "@/types/booking";

type BookingFormProps = {
  services: Service[];
};

type BookingFieldsProps = BookingFormProps & {
  initialServiceId: string;
};

const fieldStyles =
  "mt-2 w-full min-w-0 rounded-none border border-espresso/20 bg-white px-4 py-3 font-body text-base text-foreground placeholder:text-muted/70 focus:border-primary sm:text-sm";

const labelStyles =
  "font-body text-xs font-semibold text-foreground";

function subscribeToBookingDate(onChange: () => void) {
  const interval = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);

  return () => {
    window.clearInterval(interval);
    window.removeEventListener("focus", onChange);
  };
}

function getPrerenderedBookingDate() {
  return undefined;
}

export function BookingForm({
  services,
}: BookingFormProps) {
  const searchParams = useSearchParams();

  const requestedService =
    searchParams.get("service") ?? "";

  const initialServiceId = services.some(
    (service) =>
      service.id === requestedService &&
      service.available
  )
    ? requestedService
    : "";

  return (
    <BookingFields
      key={initialServiceId}
      services={services}
      initialServiceId={initialServiceId}
    />
  );
}

function BookingFields({
  services,
  initialServiceId,
}: BookingFieldsProps) {
  const { booking, isDemo } = siteConfig;

  const [formData, setFormData] =
    useState<BookingRequest>({
      name: "",
      serviceId: initialServiceId,
      preferredDate: "",
      preferredTime: "any",
      notes: "",
    });

  const [errors, setErrors] =
    useState<BookingErrors>({});

  const minDate = useSyncExternalStore(
    subscribeToBookingDate,
    getTodayDate,
    getPrerenderedBookingDate
  );

  const [isPrepared, setIsPrepared] =
    useState(false);

    const [copyStatus, setCopyStatus] =
        useState<"idle" | "copied" | "error">("idle");

  const selectedService = services.find(
    (service) =>
      service.id === formData.serviceId
  );
  const bookingMessage =
  isPrepared && selectedService
    ? createBookingMessage(
        formData,
        selectedService
      )
    : "";

const whatsappUrl = bookingMessage
  ? getBusinessWhatsAppUrl(bookingMessage)
  : null;

  function updateField<
  K extends keyof BookingRequest
>(
  field: K,
  value: BookingRequest[K]
) {
  setFormData((previous) => ({
    ...previous,
    [field]: value,
  }));

  setErrors((previous) => ({
    ...previous,
    [field]: undefined,
  }));

  setIsPrepared(false);
  setCopyStatus("idle");
}


  function handleSubmit(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  const validationErrors = validateBooking(
    formData,
    services
  );

  setErrors(validationErrors);
  setCopyStatus("idle");

  setIsPrepared(
    Object.keys(validationErrors).length === 0
  );
}


  async function copyBookingMessage() {
  if (!bookingMessage) return;

  try {
    await navigator.clipboard.writeText(
      bookingMessage
    );

    setCopyStatus("copied");
  } catch {
    setCopyStatus("error");
  }
}


  function resetForm() {
  setFormData({
    name: "",
    serviceId: "",
    preferredDate: "",
    preferredTime: "any",
    notes: "",
  });

  setErrors({});
  setIsPrepared(false);
  setCopyStatus("idle");
}


  return (
    <div className="min-w-0 bg-background p-5 text-foreground sm:p-8 lg:p-10">

      {/* Form heading */}
      <h3 className="font-heading text-4xl font-medium">
        {booking.formTitle}
      </h3>

      <p className="mt-3 font-body text-sm leading-relaxed text-muted">
        {booking.formDescription}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5"
        noValidate
      >

        {/* Full name */}
        <div>
          <label
            htmlFor="booking-name"
            className={labelStyles}
          >
            Nombre completo *
          </label>

          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={formData.name}
            onChange={(event) =>
              updateField(
                "name",
                event.target.value
              )
            }
            placeholder="Tu nombre"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name
                ? "booking-name-error"
                : undefined
            }
            className={cn(
              fieldStyles,
              errors.name && "border-red-700"
            )}
          />

          {errors.name && (
            <p
              id="booking-name-error"
              role="alert"
              className="mt-2 text-xs text-red-700"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Service selector */}
        <div>
          <label
            htmlFor="booking-service"
            className={labelStyles}
          >
            Servicio *
          </label>

          <select
            id="booking-service"
            name="serviceId"
            required
            value={formData.serviceId}
            onChange={(event) =>
              updateField(
                "serviceId",
                event.target.value
              )
            }
            aria-invalid={
              Boolean(errors.serviceId)
            }
            aria-describedby={
              errors.serviceId
                ? "booking-service-error"
                : undefined
            }
            className={cn(
              fieldStyles,
              errors.serviceId &&
                "border-red-700"
            )}
          >
            <option value="">
              Selecciona un servicio
            </option>

            {services.map((service) => (
              <option
                key={service.id}
                value={service.id}
              >
                {service.name} —{" "}
                {formatCurrency(service.price)}
              </option>
            ))}
          </select>

          {errors.serviceId && (
            <p
              id="booking-service-error"
              role="alert"
              className="mt-2 text-xs text-red-700"
            >
              {errors.serviceId}
            </p>
          )}

          {selectedService && (
            <div className="mt-3 flex flex-wrap justify-between gap-2 bg-blush/50 p-3 font-body text-xs text-foreground">
              <span>
                Duración:{" "}
                {formatDuration(
                  selectedService.duration
                )}
              </span>

              <span className="font-semibold">
                {formatCurrency(
                  selectedService.price
                )}{" "}
                MXN
              </span>
            </div>
          )}
        </div>

        {/* Preferred date */}
        <div>
          <label
            htmlFor="booking-date"
            className={labelStyles}
          >
            Fecha preferida *
          </label>

          <input
            id="booking-date"
            name="preferredDate"
            type="date"
            required
            min={minDate}
            value={formData.preferredDate}
            onChange={(event) =>
              updateField(
                "preferredDate",
                event.target.value
              )
            }
            aria-invalid={
              Boolean(errors.preferredDate)
            }
            aria-describedby={
              errors.preferredDate
                ? "booking-date-error"
                : undefined
            }
            className={cn(
              fieldStyles,
              errors.preferredDate &&
                "border-red-700"
            )}
          />

          {errors.preferredDate && (
            <p
              id="booking-date-error"
              role="alert"
              className="mt-2 text-xs text-red-700"
            >
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Preferred time */}
        <div>
          <label
            htmlFor="booking-time"
            className={labelStyles}
          >
            Horario preferido
          </label>

          <select
            id="booking-time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={(event) =>
              updateField(
                "preferredTime",
                event.target
                  .value as BookingTimePreference
              )
            }
            aria-invalid={
              Boolean(errors.preferredTime)
            }
            aria-describedby={
              errors.preferredTime
                ? "booking-time-error"
                : undefined
            }
            className={fieldStyles}
          >
            {booking.timePreferences.map(
              (preference) => (
                <option
                  key={preference.value}
                  value={preference.value}
                >
                  {preference.label}
                </option>
              )
            )}
          </select>

          {errors.preferredTime && (
            <p
              id="booking-time-error"
              role="alert"
              className="mt-2 text-xs text-red-700"
            >
              {errors.preferredTime}
            </p>
          )}
        </div>

        {/* Additional notes */}
        <div>
          <label
            htmlFor="booking-notes"
            className={labelStyles}
          >
            Comentarios adicionales
          </label>

          <textarea
            id="booking-notes"
            name="notes"
            rows={4}
            maxLength={500}
            value={formData.notes}
            onChange={(event) =>
              updateField(
                "notes",
                event.target.value
              )
            }
            placeholder="Preferencias o información adicional sobre el servicio."
            aria-invalid={Boolean(errors.notes)}
            aria-describedby="booking-notes-count"
            className={cn(
              fieldStyles,
              "resize-y"
            )}
          />

          <p
            id="booking-notes-count"
            className="mt-1 text-right font-body text-xs text-muted"
          >
            {formData.notes.length}/500
          </p>

          {errors.notes && (
            <p
              role="alert"
              className="mt-2 text-xs text-red-700"
            >
              {errors.notes}
            </p>
          )}
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={services.length === 0}
        >
          Preparar solicitud

          <ArrowUpRight
            size={18}
            aria-hidden="true"
          />
        </Button>

        <p className="text-center font-body text-xs leading-relaxed text-muted">
          {booking.confirmationNote}
        </p>
      </form>

      {/* Prepared request */}
{isPrepared && selectedService && (
  <div className="mt-6 min-w-0 border border-espresso/15 bg-blush/40 p-5">

    {/* Confirmation heading */}
    <div
      role="status"
      className="flex items-center gap-3"
    >
      <CheckCircle2
        size={22}
        className="shrink-0 text-espresso"
        aria-hidden="true"
      />

      <h4 className="font-heading text-2xl font-medium">
        Solicitud preparada
      </h4>
    </div>

    <p className="mt-3 font-body text-sm leading-relaxed text-muted">
      Revisa los datos de tu solicitud antes
      de continuar.
    </p>

    {/* Message preview */}
    <div className="mt-5 min-w-0 border border-espresso/10 bg-background p-4">
      <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-widest text-muted">
        Vista previa del mensaje
      </p>

      <pre className="whitespace-pre-wrap break-words font-body text-sm leading-relaxed text-foreground">
        {bookingMessage}
      </pre>
    </div>

    {/* WhatsApp action */}
    {whatsappUrl ? (
      <Button
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 w-full border-[#075e54] bg-[#075e54] text-white hover:bg-[#064e46]"
      >
        <MessageCircle
          size={18}
          aria-hidden="true"
        />

        Continuar en WhatsApp
      </Button>
    ) : (
      <div className="mt-5 border border-espresso/10 bg-background p-4">
        <p className="font-body text-xs leading-relaxed text-muted">
          {isDemo
            ? "Modo demostración: puedes copiar el mensaje, pero no se enviará a ningún número."
            : "El contacto por WhatsApp no está disponible en este momento."}
        </p>
      </div>
    )}

    {/* Copy message */}
    <Button
      variant="outline"
      onClick={copyBookingMessage}
      className="mt-3 w-full"
    >
      <Copy
        size={16}
        aria-hidden="true"
      />

      {copyStatus === "copied"
        ? "Mensaje copiado"
        : "Copiar mensaje"}
    </Button>

    {/* Clipboard feedback */}
    <div aria-live="polite">
      {copyStatus === "copied" && (
        <p className="mt-3 text-center font-body text-xs text-muted">
          El mensaje se copió correctamente.
        </p>
      )}

      {copyStatus === "error" && (
        <p className="mt-3 font-body text-xs text-red-700">
          No se pudo copiar el mensaje
          automáticamente. Puedes seleccionarlo
          y copiarlo manualmente.
        </p>
      )}
    </div>

    {/* Booking disclaimer */}
    <p className="mt-5 font-body text-xs leading-relaxed text-muted">
      La solicitud no representa una cita
      confirmada. El negocio deberá confirmar
      la disponibilidad.
    </p>

    {/* Reset form */}
    <button
      type="button"
      onClick={resetForm}
      className="mt-5 w-full py-2 font-body text-xs font-semibold text-muted underline underline-offset-4 hover:text-foreground"
    >
      Preparar otra solicitud
    </button>
  </div>
)}

      {isDemo && (
        <p className="mt-6 text-center font-body text-xs text-muted">
          Formulario de demostración. Los datos no
          se envían ni se almacenan de forma
          persistente.
        </p>
      )}
    </div>
  );
}
