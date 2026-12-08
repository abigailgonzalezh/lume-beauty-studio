import Image from "next/image";

import {
  ArrowUpRight,
  Heart,
  Sparkles,
  Flower2,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

import { siteConfig } from "@/config/site";

const valueIcons = {
  "personalized-care": Heart,
  "attention-to-detail": Sparkles,
  wellness: Flower2,
};

export function About() {
  const { about } = siteConfig;

  return (
    <Section
      id="nosotros"
      variant="blush"
      aria-labelledby="about-heading"
      className="overflow-hidden"
    >
      <Container>
        <div className="grid min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* About image */}
          <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">

            {/* Decorative frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-full w-full border border-espresso/20 sm:-bottom-5 sm:-left-5"
            />

            {/* Image container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 576px, (max-width: 1279px) 45vw, 552px"
                loading="lazy"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-espresso/5"
              />
            </div>

            {/* Image caption */}
            <div className="absolute bottom-5 right-0 max-w-[85%] bg-espresso px-5 py-4 text-white sm:bottom-8 sm:px-8 sm:py-6">

              <p className="font-heading text-2xl font-medium italic sm:text-3xl">
                {about.imageCaption}
              </p>

              <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-widest text-blush">
                {siteConfig.name}
              </p>
            </div>
          </div>

          {/* About content */}
          <div className="w-full min-w-0">

            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-accent"
              />

              <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-muted">
                {about.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2
              id="about-heading"
              className="mt-6 break-words font-heading text-[clamp(2.5rem,8vw,3.5rem)] font-medium leading-tight lg:text-6xl"
            >
              {about.title}

              <span className="mt-1 block italic">
                {about.highlightedTitle}
              </span>
            </h2>

            {/* Description */}
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-sm leading-relaxed text-muted md:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Brand values */}
            <ul className="mt-8 space-y-5 border-t border-espresso/15 pt-8">
              {about.values.map((value) => {
                const Icon = valueIcons[value.id];

                return (
                  <li
                    key={value.id}
                    className="flex items-start gap-4"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-espresso/15 bg-ivory">
                      <Icon
                        size={19}
                        className="text-espresso"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-body text-sm font-semibold text-foreground">
                        {value.title}
                      </h3>

                      <p className="mt-1 font-body text-xs leading-relaxed text-muted sm:text-sm">
                        {value.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Call to action */}
            <div className="mt-9">
              <Button
                href={about.action.href}
                size="lg"
                className="w-full sm:w-auto"
              >
                {about.action.label}

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
