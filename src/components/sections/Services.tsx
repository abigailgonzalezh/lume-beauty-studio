import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCatalog } from "@/components/ui/ServiceCatalog";

import {
  getAvailableServices,
  serviceCategories,
} from "@/data/services";

import { siteConfig } from "@/config/site";

export function Services() {
  const availableServices =
    getAvailableServices();

  return (
    <Section id="servicios" variant="white">
      <Container>
        <SectionHeading
          eyebrow="Descubre Lumé"
          title="Nuestros servicios"
          description="Experiencias diseñadas para realzar tu belleza natural y cuidar de ti."
        />

        <ServiceCatalog
          services={availableServices}
          categories={serviceCategories}
        />

        {siteConfig.isDemo && (
          <p className="mt-8 text-center font-body text-xs text-muted">
            Servicios y precios ilustrativos para
            fines de demostración comercial.
          </p>
        )}
      </Container>
    </Section>
  );
}
