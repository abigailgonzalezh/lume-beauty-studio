import {
  MapPin,
  Clock3,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/config/site";

export function ContactInfo() {
  const { contact, businessHours, isDemo } =
    siteConfig;

  return (
    <address className="space-y-8 not-italic">

      {/* Location */}
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20">
          <MapPin
            size={22}
            className="text-blush"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-2xl font-medium text-white">
            Ubicación
          </h3>

          <p className="mt-2 font-body text-sm leading-relaxed text-blush">
            {contact.address}
          </p>

          {isDemo && (
            <p className="mt-2 font-body text-xs text-blush">
              Ubicación ilustrativa.
            </p>
          )}
        </div>
      </div>

      {/* Business hours */}
      <div className="flex items-start gap-4 border-t border-white/15 pt-8">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20">
          <Clock3
            size={22}
            className="text-blush"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-2xl font-medium text-white">
            Horarios de atención
          </h3>

          <ul className="mt-3 space-y-3 font-body text-sm leading-relaxed text-blush">
            <li>{businessHours.weekdays}</li>
            <li>{businessHours.saturday}</li>
            <li>{businessHours.sunday}</li>
          </ul>
        </div>
      </div>

      {/* Contact information */}
      <div className="flex items-start gap-4 border-t border-white/15 pt-8">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20">
          <MessageCircle
            size={22}
            className="text-blush"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-2xl font-medium text-white">
            Atención personalizada
          </h3>

          <p className="mt-2 font-body text-sm leading-relaxed text-blush">
            Solicita información sobre nuestros
            servicios y disponibilidad.
          </p>

          {contact.phone && (
            <a
              href={`tel:${contact.phone}`}
              className="mt-4 flex items-center gap-2 break-all font-body text-sm text-blush hover:text-white"
            >
              <Phone
                size={16}
                aria-hidden="true"
              />

              {contact.phone}
            </a>
          )}

          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="mt-3 flex items-center gap-2 break-all font-body text-sm text-blush hover:text-white"
            >
              <Mail
                size={16}
                aria-hidden="true"
              />

              {contact.email}
            </a>
          )}
        </div>
      </div>
    </address>
  );
}
