import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
  Clock3,
  Phone,
  Mail,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";

import { siteConfig } from "@/config/site";

export function Footer() {
  const {
    name,
    shortName,
    tagline,
    description,
    navigation,
    contact,
    businessHours,
    footer,
    isDemo,
  } = siteConfig;

  const currentYear = footer.copyrightYear;

  return (
    <footer className="border-t border-white/10 bg-espresso text-white">

      <Container>
        {/* Main footer content */}
        <div className="grid min-w-0 grid-cols-1 gap-12 py-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-16 lg:py-20">

          {/* Brand information */}
          <div className="min-w-0">

            <Link
              href="/#inicio"
              aria-label={`${name} - Inicio`}
              className="inline-flex flex-col"
            >
              <span className="font-heading text-5xl font-medium leading-none text-white">
                {shortName}
              </span>

              <span className="mt-2 font-body text-[9px] font-semibold uppercase tracking-[0.35em] text-blush">
                Beauty Studio
              </span>
            </Link>

            <p className="mt-6 font-heading text-2xl italic text-blush">
              {tagline}
            </p>

            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-blush">
              {description}
            </p>

            <SocialLinks className="mt-6" />
          </div>

          {/* Footer navigation */}
          <nav
            aria-label="Navegación del pie de página"
            className="min-w-0"
          >
            <h2 className="font-heading text-2xl font-medium">
              {footer.navigationTitle}
            </h2>

            <ul className="mt-5 space-y-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="inline-block font-body text-sm text-blush transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Business information */}
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-medium">
              {footer.contactTitle}
            </h2>

            <div className="mt-5 space-y-5">

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-blush"
                  aria-hidden="true"
                />

                <p className="font-body text-sm leading-relaxed text-blush">
                  {contact.address}
                </p>
              </div>

              {/* Business hours */}
              <div className="flex items-start gap-3">
                <Clock3
                  size={18}
                  className="mt-0.5 shrink-0 text-blush"
                  aria-hidden="true"
                />

                <ul className="min-w-0 space-y-2 font-body text-xs leading-relaxed text-blush">
                  <li>{businessHours.weekdays}</li>
                  <li>{businessHours.saturday}</li>
                  <li>{businessHours.sunday}</li>
                </ul>
              </div>

              {/* Phone */}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 break-all text-sm text-blush hover:text-white"
                >
                  <Phone
                    size={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  {contact.phone}
                </a>
              )}

              {/* Email */}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 break-all text-sm text-blush hover:text-white"
                >
                  <Mail
                    size={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  {contact.email}
                </a>
              )}

              {/* Booking CTA */}
              <Link
                href="/#contacto"
                className="inline-flex min-h-11 w-full items-center justify-center gap-3 border border-blush px-5 py-3 font-body text-xs font-semibold uppercase tracking-wider text-blush transition-colors hover:bg-blush hover:text-espresso sm:w-auto"
              >
                Reservar cita

                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Legal and copyright */}
        <div className="border-t border-white/15 pt-7 pb-24 md:pb-7">

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <p className="font-body text-xs leading-relaxed text-blush">
              &copy; {currentYear} {name}.{" "}
              {footer.copyright}
            </p>

            <Link
              href={footer.privacy.href}
              className="font-body text-xs text-blush underline-offset-4 hover:text-white hover:underline"
            >
              {footer.privacy.label}
            </Link>
          </div>

          <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">

            {isDemo && (
              <p className="max-w-lg font-body text-[11px] leading-relaxed text-blush">
                {footer.demoDisclaimer}
              </p>
            )}

            {footer.developer.enabled && (
              <p className="font-body text-[11px] leading-relaxed text-blush">
                {footer.developer.label}
                {": "}

                {footer.developer.href ? (
                  <a
                    href={footer.developer.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-white hover:underline"
                  >
                    {footer.developer.name}
                  </a>
                ) : (
                  <span className="font-semibold">
                    {footer.developer.name}
                  </span>
                )}
              </p>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
