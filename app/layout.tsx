import type { Metadata, Viewport } from "next";
import { Fredoka, Dancing_Script } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Calendario de Adviento",
  description: "Abre una ventana cada día de diciembre y descubre un mensaje navideño.",
};

export const viewport: Viewport = {
  themeColor: "#2e4a3b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fredoka.variable} ${dancing.variable}`}>
      <body>{children}</body>
    </html>
  );
}
