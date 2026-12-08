import type { Testimonial } from "@/types/testimonial";

export const testimonials = [
  {
    id: "testimonial-01",
    name: "Testimonio ilustrativo 01",
    initials: "01",
    service: "Manicure Spa",
    comment:
      "Me encantó la atención y el cuidado en cada detalle. Un espacio perfecto para dedicarte un momento especial y disfrutar de una experiencia relajante.",
    rating: 5,
    isIllustrative: true,
    published: true,
  },
  {
    id: "testimonial-02",
    name: "Testimonio ilustrativo 02",
    initials: "02",
    service: "Laminado de cejas",
    comment:
      "Una experiencia muy agradable. El resultado fue natural, elegante y justo lo que estaba buscando. Me encantó la atención personalizada.",
    rating: 5,
    isIllustrative: true,
    published: true,
  },
  {
    id: "testimonial-03",
    name: "Testimonio ilustrativo 03",
    initials: "03",
    service: "Facial hidratante",
    comment:
      "Un ambiente tranquilo y acogedor. Disfruté mucho mi momento de cuidado personal y la dedicación durante todo el servicio.",
    rating: 5,
    isIllustrative: true,
    published: true,
  },
] satisfies Testimonial[];

export function getPublishedTestimonials(
  includeIllustrative = false
): Testimonial[] {
  return testimonials.filter(
    (testimonial) =>
      testimonial.published &&
      (includeIllustrative ||
        !testimonial.isIllustrative)
  );
}
