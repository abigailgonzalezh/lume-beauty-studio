import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumé Beauty Studio | Belleza y bienestar",
  description:
    "Descubre nuestros servicios de uñas, pestañas, cejas y cuidado facial. Un espacio dedicado a tu belleza.",
  robots: siteConfig.isDemo ? { index: false, follow: true } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="es">
    <body
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <Navbar />

      {children}

      <WhatsAppButton />

      <Footer />
    </body>
  </html>
);
}
