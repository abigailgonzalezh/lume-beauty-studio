"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

const pendingNavigation = useRef<string | null>(null);

const pathname = usePathname();

function getNavigationHref(href: string) {
  return pathname === "/" ? href : `/${href}`;
}

function handleMobileNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  if (pathname !== "/") {
    pendingNavigation.current = null;
    setIsOpen(false);
    return;
  }

  event.preventDefault();

  pendingNavigation.current = href;

  setIsOpen(false);
}

function handleMenuExit() {
  const href = pendingNavigation.current;

  if (!href) return;

  pendingNavigation.current = null;

  requestAnimationFrame(() => {
    const section = document.getElementById(
      href.slice(1)
    );

    if (!section) return;

    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }

    section.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "start",
    });
  });
}

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-background/95 backdrop-blur-md">
      <Container>
        <div className="flex h-20 w-full min-w-0 items-center justify-between gap-3 sm:gap-6 lg:h-24">
          {/* Logo */}
          <Logo className="shrink-0" />

          {/* Desktop navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={getNavigationHref(item.href)}
                className="font-body text-sm font-medium text-foreground transition-colors hover:text-muted"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop booking button */}
          <div className="hidden shrink-0 lg:block">
            <Button href="#contacto">
              Reservar cita
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={
              isOpen ? "Cerrar menú" : "Abrir menú"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((previous) => !previous)}
            className="inline-flex size-11 shrink-0 items-center justify-center text-foreground lg:hidden"
          >
            {isOpen ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile navigation */}
      <div id="mobile-navigation" className="lg:hidden">
        <AnimatePresence
            initial={false}
            onExitComplete={handleMenuExit}
        >
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.25,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >
              <Container>
                <nav
                  aria-label="Navegación móvil"
                  className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-espresso/10 pb-6 pt-4"
                >
                  <div className="flex flex-col">
                    {siteConfig.navigation.map((item) => (
                      <a
                        key={item.href}
                        href={getNavigationHref(item.href)}
                        onClick={(event) =>
                            handleMobileNavigation(event, item.href)
                        }
                        className="border-b border-espresso/10 py-4 font-body text-sm font-medium text-foreground transition-colors hover:text-muted"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>

                    <Button
                        href={getNavigationHref("#contacto")}
                        onClick={(event: MouseEvent<HTMLAnchorElement>) =>
                            handleMobileNavigation(event, "#contacto")
                        }
                        className="mt-6 w-full"
                    >
                        Reservar cita
                    </Button>
                </nav>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
