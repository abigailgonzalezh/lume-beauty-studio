import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import {
  getAvailableServices,
  getFeaturedServices,
} from "@/data/services";

import {
  formatCurrency,
  formatDuration,
} from "@/lib/formatters";

export default function Home() {
  const availableServices = getAvailableServices();
  const featuredServices = getFeaturedServices();
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Services preview */}
      <Section id="servicios" variant="white">
        <Container>
          <SectionHeading
            eyebrow="Descubre Lumé"
            title="Nuestros servicios"
            description="Experiencias diseñadas para realzar tu belleza natural."
          />

          <div className="mt-10">
            <p className="mb-2 text-sm text-muted">
              Servicios disponibles: {availableServices.length}
            </p>

            <p className="mb-6 text-sm text-muted">
              Servicios destacados: {featuredServices.length}
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {availableServices.map((service) => (
                <div
                  key={service.id}
                  className="min-w-0 border border-espresso/10 p-5"
                >
                  <h3 className="font-heading text-2xl">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-muted">
                    {formatDuration(service.duration)}
                  </p>

                  <p className="mt-2 font-semibold">
                    {formatCurrency(service.price)} MXN
                  </p>

                  {service.featured && (
                    <span className="mt-3 inline-block bg-blush px-3 py-1 text-xs">
                      Destacado
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>


      {/* About preview */}
      <Section id="nosotros" variant="blush">
        <Container>
          <SectionHeading
            eyebrow="Nuestra esencia"
            title="Un espacio para ti"
            description="Creemos que el cuidado personal es una forma de conectar contigo misma."
          />
        </Container>
      </Section>

      {/* Gallery preview */}
      <Section id="galeria">
        <Container>
          <SectionHeading
            eyebrow="Inspiración"
            title="Nuestra galería"
            description="Descubre el estilo y la esencia de nuestro estudio."
          />
        </Container>
      </Section>

      {/* Contact preview */}
      <Section id="contacto" variant="dark">
        <Container>
          <SectionHeading
            theme="dark"
            eyebrow="Visítanos"
            title="Reserva tu momento"
            description="Estamos listas para brindarte una experiencia especial."
          />

          <div className="mt-8 text-center">
            <p className="text-sm text-blush">
              {siteConfig.contact.address}
            </p>

            <Button
              href="#inicio"
              variant="secondary"
              className="mt-8"
            >
              Volver al inicio
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
