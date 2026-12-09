import {
  Camera,
  Users,
  Music2,
  MessageCircle,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { getBusinessWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({
  className,
}: SocialLinksProps) {
  const { socialMedia, whatsapp } = siteConfig;

  const links = [
    {
      id: "instagram",
      label: "Instagram",
      href: socialMedia.instagram,
      icon: Camera,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: socialMedia.facebook,
      icon: Users,
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: socialMedia.tiktok,
      icon: Music2,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href:
        getBusinessWhatsAppUrl(
          whatsapp.defaultMessage
        ) ?? "",
      icon: MessageCircle,
    },
  ].filter((link) =>
    link.href.startsWith("https://")
  );

  if (links.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Redes sociales"
      className={cn(
        "flex flex-wrap items-center gap-3",
        className
      )}
    >
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visitar ${link.label} (abre en una pestaña nueva)`}
              className="flex size-11 items-center justify-center rounded-full border border-white/20 text-blush transition-colors hover:border-blush hover:bg-blush hover:text-espresso focus-visible:outline-white"
            >
              <Icon
                size={19}
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
