import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main>
      {/* Hero preview */}
      <Section
        id="inicio"
        className="flex min-h-[calc(100svh-6rem)] items-center"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-muted">
              {siteConfig.name}
            </span>

            <h1 className="mt-8 font-heading text-6xl font-medium md:text-8xl">
              Tu belleza,
              <br />
              <span className="italic">tu esencia.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted">
              {siteConfig.description}
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="#contacto" size="lg">
                Reservar cita
              </Button>

              <Button
                href="#servicios"
                variant="outline"
                size="lg"
              >
                Ver servicios
              </Button>
            </div>

            {siteConfig.isDemo && (
              <p className="mt-6 text-xs text-muted">
                Demostración comercial
              </p>
            )}
          </div>
        </Container>
      </Section>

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
