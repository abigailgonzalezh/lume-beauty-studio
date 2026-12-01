import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumé Beauty Studio",
  description:
    "Un espacio dedicado a tu belleza y bienestar. Descubre nuestros servicios de cuidado personal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
