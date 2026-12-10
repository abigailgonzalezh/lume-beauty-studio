"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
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
import { usePathname, useRouter } from "next/navigation";

type SectionNavigation = {
  href: string;
  focusHeading: boolean;
};

function revealSection(
  { href, focusHeading }: SectionNavigation,
  prefersReducedMotion: boolean | null
) {
  const section = document.getElementById(href.slice(1));
  if (!section) return;

  if (window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }

  if (focusHeading) {
    const heading = section.querySelector<HTMLElement>("h1, h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  section.scrollIntoView({
    behavior: prefersReducedMotion ? "instant" : "smooth",
    block: "start",
  });
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const pendingNavigation = useRef<SectionNavigation | null>(null);
  const incomingNavigation = useRef<SectionNavigation | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  function getNavigationHref(href: string) {
    return pathname === "/" ? href : `/${href}`;
  }

  function handleMobileNavigation(
    event: MouseEvent<HTMLAnchorElement> | ReactKeyboardEvent<HTMLAnchorElement>,
    href: string
  ) {
    const isKeyEvent = "key" in event;
    if (isKeyEvent && event.key !== "Enter") return;

    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    pendingNavigation.current = { href, focusHeading: isKeyEvent || event.detail === 0 };
    setIsOpen(false);
  }

  function handleMenuExit() {
    const navigation = pendingNavigation.current;
    if (!navigation) return;
    pendingNavigation.current = null;

    if (pathname !== "/") {
      incomingNavigation.current = navigation;
      router.push(getNavigationHref(navigation.href), { scroll: false });
      return;
    }

    requestAnimationFrame(() => revealSection(navigation, prefersReducedMotion));
  }

  useEffect(() => {
    if (pathname !== "/" || !incomingNavigation.current) return;

    const frame = requestAnimationFrame(() => {
      const navigation = incomingNavigation.current;
      if (!navigation) return;
      incomingNavigation.current = null;
      revealSection(navigation, prefersReducedMotion);
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, prefersReducedMotion]);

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
            <Button href={getNavigationHref("#contacto")}>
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
                        onKeyDown={(event) =>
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
                        onKeyDown={(event) =>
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
