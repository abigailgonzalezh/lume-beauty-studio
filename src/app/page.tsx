import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import {getAvailableServices} from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";

export default function Home() {
  const availableServices = getAvailableServices();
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
            description="Experiencias diseñadas para realzar tu belleza natural y cuidar de ti."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {availableServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>

          {siteConfig.isDemo && (
            <p className="mt-8 text-center text-xs text-muted">
              Servicios y precios ilustrativos para fines
              de demostración comercial.
            </p>
          )}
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
