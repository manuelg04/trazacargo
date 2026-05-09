import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrazaCargo — Gestión de cargas, sin fricción",
  description:
    "Plataforma de gestión de cargas para flotas propias y tercerizadas. El despachador publica y monitorea. El conductor acepta o rechaza. Cada viaje, trazado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
