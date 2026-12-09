import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Información sobre el tratamiento de datos en la demostración de Lumé Beauty Studio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-background py-16 md:py-24">
      <Container>
        <article className="mx-auto max-w-3xl">

          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft
              size={17}
              aria-hidden="true"
            />

            Volver al inicio
          </Link>

          <span className="mt-10 block font-body text-xs font-semibold uppercase tracking-[0.3em] text-muted">
            Información legal
          </span>

          <h1 className="mt-5 font-heading text-5xl font-medium leading-tight sm:text-6xl">
            Aviso de privacidad
          </h1>

          {siteConfig.isDemo ? (
            <>
              {/* Demo disclosure */}
              <div className="mt-8 border border-espresso/15 bg-blush p-5">
                <p className="font-body text-sm font-semibold">
                  Sitio web de demostración
                </p>

                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  Lumé Beauty Studio es un negocio
                  ficticio creado para demostrar
                  funcionalidades de diseño y
                  desarrollo web.
                </p>
              </div>

              <div className="mt-10 space-y-10 font-body text-sm leading-relaxed text-muted">

                <section>
                  <h2 className="mb-4 font-heading text-3xl font-medium text-foreground">
                    1. Información del formulario
                  </h2>

                  <p>
                    El formulario de solicitud de
                    citas permite introducir un
                    nombre, seleccionar un servicio,
                    indicar una fecha preferida y
                    agregar comentarios opcionales.
                  </p>
                </section>

                <section>
                  <h2 className="mb-4 font-heading text-3xl font-medium text-foreground">
                    2. Uso de la información
                  </h2>

                  <p>
                    En el modo demostración, los
                    datos se utilizan para generar
                    una vista previa del mensaje de
                    solicitud de cita.
                  </p>

                  <p className="mt-3">
                    Recomendamos utilizar únicamente
                    datos ficticios durante las
                    pruebas.
                  </p>
                </section>

                <section>
                  <h2 className="mb-4 font-heading text-3xl font-medium text-foreground">
                    3. Almacenamiento
                  </h2>

                  <p>
                    El formulario no está conectado
                    a una base de datos ni a un
                    servicio de almacenamiento de
                    solicitudes. Los datos se
                    mantienen temporalmente en el
                    estado del formulario.
                  </p>

                  <p className="mt-3">
                    El proveedor de alojamiento
                    podría procesar información
                    técnica relacionada con el
                    acceso al sitio.
                  </p>
                </section>

                <section>
                  <h2 className="mb-4 font-heading text-3xl font-medium text-foreground">
                    4. WhatsApp
                  </h2>

                  <p>
                    En el modo demostración no se
                    envían solicitudes a ningún
                    número de WhatsApp. El visitante
                    puede generar y copiar un
                    mensaje de ejemplo.
                  </p>
                </section>

                <section>
                  <h2 className="mb-4 font-heading text-3xl font-medium text-foreground">
                    5. Finalidad de la demostración
                  </h2>

                  <p>
                    Los servicios, precios,
                    fotografías y testimonios
                    ilustrativos tienen como
                    finalidad mostrar las
                    características de una
                    plantilla comercial.
                  </p>

                  <p className="mt-3">
                    No representan una oferta de
                    servicios de belleza real ni
                    una reservación confirmada.
                  </p>
                </section>
              </div>
            </>
          ) : (
            <div className="mt-8 border border-espresso/15 bg-blush p-6">
              <h2 className="font-heading text-2xl font-medium">
                Información pendiente de publicación
              </h2>

              <p className="mt-3 font-body text-sm leading-relaxed">
                El responsable del negocio deberá
                proporcionar su aviso de privacidad
                definitivo antes de habilitar la
                página para clientes reales.
              </p>
            </div>
          )}

          <div className="mt-12 border-t border-espresso/10 pt-8">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-3 bg-espresso px-6 py-3 font-body text-xs font-semibold uppercase tracking-wider text-white hover:opacity-90"
            >
              <ArrowLeft
                size={16}
                aria-hidden="true"
              />

              Volver a Lumé
            </Link>
          </div>
        </article>
      </Container>
    </main>
  );
}
