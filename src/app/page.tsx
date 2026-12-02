import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Logo } from "@/components/ui/Logo";

export default function Home() {
  return (
    <main>
      <Section id="inicio">
        <Container>
          <div className="mb-12 text-center">
            <Logo />
          </div>

          <SectionHeading
            eyebrow="Design System"
            title="Nuestros componentes"
            description="Página temporal para validar los componentes reutilizables de Lumé Beauty Studio."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button>Reservar cita</Button>

            <Button variant="outline" href="#servicios">
              Ver servicios
            </Button>

            <Button variant="secondary">
              Conoce más
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Container>
      </Section>

      <Section id="servicios" variant="white">
        <Container>
          <SectionHeading
            eyebrow="Descubre Lumé"
            title="Nuestros servicios"
            description="Experiencias diseñadas para realzar tu belleza natural."
          />
        </Container>
      </Section>

      <Section variant="blush">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Nuestra esencia"
            title="Un espacio para ti"
            description="Un lugar dedicado a tu belleza y bienestar."
          />
        </Container>
      </Section>

      <Section variant="dark">
        <Container>
          <div className="mb-8 text-center">
            <Logo variant="dark" />
          </div>

          <SectionHeading
            theme="dark"
            eyebrow="Contacto"
            title="Te esperamos"
            description="Descubre una nueva experiencia de cuidado personal."
          />

          <div className="mt-8 text-center">
            <Button variant="secondary" href="#inicio">
              Volver al inicio
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
