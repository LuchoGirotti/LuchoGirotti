import type { Metadata, Viewport } from "next";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luciano «Lucho» Girotti",
  description:
    "Portfolio de Luciano Girotti: Sirena AI, webs para proyectos concretos y, del otro lado del disco, la música.",
  openGraph: {
    title: "Luciano «Lucho» Girotti",
    description: "Lado A: lo que hago. Lado B: Lucho.",
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#231f20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
