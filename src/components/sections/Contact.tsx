import { Suspense } from "react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactInfo } from "@/components/ui/ContactInfo";
import { BookingForm } from "@/components/ui/BookingForm";

import { getAvailableServices } from "@/data/services";
import { siteConfig } from "@/config/site";

export function Contact() {
  const { booking } = siteConfig;

  const services = getAvailableServices();

  return (
    <Section
      id="contacto"
      variant="dark"
      aria-labelledby="contact-heading"
    >
      <Container>

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-blush">
            {booking.eyebrow}
          </span>

          <h2
            id="contact-heading"
            className="mt-5 break-words font-heading text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {booking.title}

            <span className="block italic">
              {booking.highlightedTitle}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-relaxed text-blush md:text-base">
            {booking.description}
          </p>
        </div>

        {/* Contact information and booking */}
        <div className="mt-12 grid min-w-0 grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">

          <div className="min-w-0 lg:pt-8">
            <ContactInfo />
          </div>

          <Suspense
            fallback={
              <div
                role="status"
                className="min-h-[640px] bg-background p-8 text-foreground"
              >
                <p className="font-heading text-3xl">
                  Solicita tu cita
                </p>

                <p className="mt-4 text-sm text-muted">
                  Cargando formulario...
                </p>
              </div>
            }
          >
            <BookingForm services={services} />
          </Suspense>
        </div>
      </Container>
    </Section>
  );
}
