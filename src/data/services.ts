import type {
  Service,
  ServiceCategory,
  ServiceCategoryInfo,
} from "@/types/service";

export const serviceCategories = [
  {
    id: "nails",
    label: "Uñas",
    description: "Cuidado y belleza para tus manos.",
  },
  {
    id: "lashes",
    label: "Pestañas",
    description: "Realza tu mirada con un acabado natural.",
  },
  {
    id: "brows",
    label: "Cejas",
    description: "Diseño y definición para tu rostro.",
  },
  {
    id: "facials",
    label: "Faciales",
    description: "Experiencias de cuidado facial.",
  },
] satisfies ServiceCategoryInfo[];

export const services = [
  {
    id: "spa-manicure",
    name: "Manicure Spa",
    description:
      "Una experiencia de cuidado para tus manos que incluye limpieza, exfoliación, hidratación y esmaltado.",
    category: "nails",
    price: 350,
    duration: 60,
    image: {
      src: "/images/services/spa-manicure.webp",
      alt: "Manicure con acabado elegante en tonos naturales",
    },
    featured: true,
    available: true,
  },
  {
    id: "gel-manicure",
    name: "Gel semipermanente",
    description:
      "Esmaltado en gel para conseguir un acabado brillante, uniforme y duradero.",
    category: "nails",
    price: 400,
    duration: 60,
    image: {
      src: "/images/services/gel-manicure.webp",
      alt: "Uñas con esmaltado semipermanente",
    },
    featured: false,
    available: true,
  },
  {
    id: "classic-lash-extensions",
    name: "Extensiones de pestañas clásicas",
    description:
      "Realza tu mirada con extensiones individuales para obtener un efecto natural y elegante.",
    category: "lashes",
    price: 650,
    duration: 90,
    image: {
      src: "/images/services/classic-lashes.webp",
      alt: "Extensiones de pestañas con acabado natural",
    },
    featured: true,
    available: true,
  },
  {
    id: "lash-lifting",
    name: "Lash lifting",
    description:
      "Eleva y define tus pestañas naturales para conseguir una mirada más expresiva.",
    category: "lashes",
    price: 500,
    duration: 60,
    image: {
      src: "/images/services/lash-lifting.webp",
      alt: "Pestañas naturales con efecto lifting",
    },
    featured: false,
    available: true,
  },
  {
    id: "brow-lamination",
    name: "Laminado de cejas",
    description:
      "Moldea y define tus cejas para conseguir una apariencia ordenada y naturalmente sofisticada.",
    category: "brows",
    price: 450,
    duration: 45,
    image: {
      src: "/images/services/brow-lamination.webp",
      alt: "Cejas definidas mediante laminado",
    },
    featured: true,
    available: true,
  },
  {
    id: "brow-design",
    name: "Diseño de cejas",
    description:
      "Diseño personalizado de cejas de acuerdo con la forma y proporciones de tu rostro.",
    category: "brows",
    price: 250,
    duration: 30,
    image: {
      src: "/images/services/brow-design.webp",
      alt: "Diseño profesional de cejas naturales",
    },
    featured: false,
    available: true,
  },
  {
    id: "hydrating-facial",
    name: "Facial hidratante",
    description:
      "Una experiencia de cuidado facial enfocada en la hidratación y el bienestar de tu piel.",
    category: "facials",
    price: 750,
    duration: 60,
    image: {
      src: "/images/services/hydrating-facial.webp",
      alt: "Tratamiento facial hidratante en un estudio de belleza",
    },
    featured: true,
    available: true,
  },
  {
    id: "deep-cleansing-facial",
    name: "Limpieza facial",
    description:
      "Una rutina profesional de limpieza y cuidado para dejar tu piel con una sensación de frescura.",
    category: "facials",
    price: 850,
    duration: 75,
    image: {
      src: "/images/services/cleansing-facial.webp",
      alt: "Servicio profesional de limpieza facial",
    },
    featured: false,
    available: true,
  },
] satisfies Service[];

export function getAvailableServices(): Service[] {
  return services.filter((service) => service.available);
}

export function getFeaturedServices(): Service[] {
  return getAvailableServices().filter(
    (service) => service.featured
  );
}

export function getServicesByCategory(
  category: ServiceCategory
): Service[] {
  return getAvailableServices().filter(
    (service) => service.category === category
  );
}

export function getServiceById(
  id: string
): Service | undefined {
  return getAvailableServices().find(
    (service) => service.id === id
  );
}

