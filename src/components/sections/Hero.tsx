"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { hero, isDemo } = siteConfig;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-background"
    >
      <Container>
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-10 py-12 md:py-16 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-2 lg:gap-16 lg:py-12">

          {/* Hero content */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              ease: "easeOut",
            }}
            className="w-full min-w-0 text-center lg:text-left"
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-accent"
              />

              <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-muted">
                {hero.eyebrow}
              </span>
            </div>

            {/* Main heading */}
            <h1
              id="hero-heading"
              className="mt-6 break-words font-heading text-[clamp(2.75rem,12vw,4rem)] font-medium leading-[0.95] sm:text-7xl lg:text-8xl"
            >
              {hero.title}

              <span className="mt-2 block italic">
                {hero.highlightedTitle}
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-md font-body text-base leading-relaxed text-muted lg:mx-0">
              {hero.description}
            </p>

            {/* Call to action */}
            <div className="mt-9 flex w-full min-w-0 flex-col justify-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">
              <Button
                href={hero.primaryAction.href}
                size="lg"
              >
                {hero.primaryAction.label}

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={hero.secondaryAction.href}
                variant="outline"
                size="lg"
              >
                {hero.secondaryAction.label}
              </Button>
            </div>

            {/* Demo disclosure */}
            {isDemo && (
              <p className="mt-5 text-xs text-muted">
                Sitio web de demostración comercial.
              </p>
            )}
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none"
          >
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full bg-blush sm:-right-5 sm:-top-5"
            />

            {/* Optimized image */}
            <div className="relative aspect-[4/5] overflow-hidden bg-blush">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1023px) 576px, 50vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-espresso/5"
              />
            </div>

            {/* Floating brand card */}
            <div className="absolute -bottom-4 -left-2 max-w-[230px] bg-background px-5 py-4 shadow-lg sm:-left-5 sm:px-7 sm:py-5">
              <Sparkles
                size={20}
                className="mb-2 text-muted"
                aria-hidden="true"
              />

              <p className="font-heading text-xl font-medium italic sm:text-2xl">
                Tu momento, tu espacio.
              </p>

              <p className="mt-1 font-body text-[10px] font-semibold uppercase tracking-widest text-muted">
                {siteConfig.name}
              </p>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Highlights bar */}
      <div className="border-y border-espresso/10 bg-blush">
        <Container>
          <ul className="grid gap-5 py-6 sm:grid-cols-3 sm:gap-4">
            {hero.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center justify-center gap-3"
              >
                <Sparkles
                  size={16}
                  className="shrink-0 text-muted"
                  aria-hidden="true"
                />

                <span className="font-body text-xs font-medium text-foreground sm:text-sm">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
