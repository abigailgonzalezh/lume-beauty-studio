import { MessageCircle } from "lucide-react";

import { FloatingAction } from "@/components/ui/FloatingAction";
import { siteConfig } from "@/config/site";
import { getBusinessWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const { whatsapp, isDemo } = siteConfig;

  if (
    !whatsapp.enabled ||
    !whatsapp.floatingButton
  ) {
    return null;
  }

  const whatsappUrl = getBusinessWhatsAppUrl(
    whatsapp.defaultMessage
  );

  if (!isDemo && !whatsappUrl) {
    return null;
  }

  const href = isDemo
    ? "/#contacto"
    : whatsappUrl!;

  return (
    <FloatingAction>
      <a
        href={href}
        target={isDemo ? undefined : "_blank"}
        rel={isDemo ? undefined : "noopener noreferrer"}
        aria-label={
          isDemo
            ? "WhatsApp · Demo: probar solicitud de cita"
            : whatsapp.floatingButtonLabel
        }
        className="pointer-events-auto absolute right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#075e54] px-4 py-3 text-white shadow-lg transition-colors hover:bg-[#064e46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e54] sm:right-6 sm:bottom-6"
      >
        <MessageCircle size={26} className="shrink-0" aria-hidden="true" />

        <span className="hidden font-body text-xs font-semibold sm:block">
          {isDemo ? "WhatsApp · Demo" : "WhatsApp"}
        </span>
      </a>
    </FloatingAction>
  );
}
