import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export default function Home() {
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
