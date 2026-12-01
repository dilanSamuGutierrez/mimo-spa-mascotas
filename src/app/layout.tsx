import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const titulo = localFont({
  src: "../fuentes/baloo2.woff2",
  variable: "--fuente-titulo",
  weight: "400 800",
  display: "swap",
});

const sans = localFont({
  src: "../fuentes/figtree.woff2",
  variable: "--fuente-sans",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "mimo. · Spa para perros y gatos en Cedritos, Bogotá",
  description:
    "Baño, corte, uñas y spa felino con cita previa. Una mascota a la vez, productos hipoalergénicos y foto al terminar. Reserva por WhatsApp.",
  openGraph: {
    title: "mimo. · Spa para perros y gatos",
    description: "Baño, corte y mimos con cita previa en Cedritos, Bogotá.",
    locale: "es_CO",
    type: "website",
  },
};

const scriptMovimiento = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${titulo.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptMovimiento }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
