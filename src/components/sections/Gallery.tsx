import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/ui/GalleryGrid";

import { galleryImages } from "@/data/gallery";
import { siteConfig } from "@/config/site";

export function Gallery() {
  return (
    <Section id="galeria">
      <Container>
        <SectionHeading
          eyebrow="Inspiración"
          title="Nuestra galería"
          description="La belleza está en los pequeños detalles. Descubre el estilo y la esencia de nuestro estudio."
        />

        <GalleryGrid images={galleryImages} />

        {siteConfig.isDemo && (
          <p className="mt-8 text-center font-body text-xs text-muted">
            Fotografías ilustrativas utilizadas
            para fines de demostración comercial.
          </p>
        )}
      </Container>
    </Section>
  );
}
