import type { GalleryImage } from "@/types/gallery";

export const galleryImages = [
  {
    id: "manicure",
    src: "/images/gallery/manicure.webp",
    alt: "Manicure elegante con esmalte en tonos naturales",
    title: "Belleza en tus manos",
    category: "Uñas",
  },
  {
    id: "studio",
    src: "/images/gallery/studio.webp",
    alt: "Interior de un estudio de belleza en tonos cálidos",
    title: "Un espacio para ti",
    category: "Instalaciones",
  },
  {
    id: "lashes",
    src: "/images/gallery/lashes.webp",
    alt: "Pestañas con acabado natural y definido",
    title: "Realza tu mirada",
    category: "Pestañas",
  },
  {
    id: "facial",
    src: "/images/gallery/facial.webp",
    alt: "Tratamiento facial en un ambiente de relajación",
    title: "Tu momento de bienestar",
    category: "Faciales",
  },
  {
    id: "brows",
    src: "/images/gallery/brows.webp",
    alt: "Cejas naturales con diseño definido",
    title: "Armonía en cada detalle",
    category: "Cejas",
  },
  {
    id: "beauty-details",
    src: "/images/gallery/beauty-details.webp",
    alt: "Productos de belleza y elementos de cuidado personal",
    title: "Pequeños rituales de belleza",
    category: "Bienestar",
  },
] satisfies GalleryImage[];
