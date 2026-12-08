import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

import { getPublishedTestimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  const testimonials = getPublishedTestimonials(
    siteConfig.isDemo
  );

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Section
      id="testimonios"
      variant="blush"
      aria-labelledby="testimonials-heading"
    >
      <Container>

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-muted">
            Experiencias Lumé
          </span>

          <h2
            id="testimonials-heading"
            className="mt-5 font-heading text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl"
          >
            La belleza de

            <span className="block italic">
              sentirte bien.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg font-body text-sm leading-relaxed text-muted md:text-base">
            Cada experiencia cuenta una historia.
            Un espacio para disfrutar de tu belleza
            y bienestar.
          </p>
        </div>

        {/* Demo disclosure */}
        {siteConfig.isDemo &&
          testimonials.some(
            (testimonial) =>
              testimonial.isIllustrative
          ) && (
            <p className="mx-auto mt-6 max-w-lg text-center font-body text-xs leading-relaxed text-muted">
              Los siguientes testimonios son ficticios
              y se presentan exclusivamente para
              demostrar el diseño de esta sección.
            </p>
          )}

        {/* Testimonials grid */}
        <div className="mt-12 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
