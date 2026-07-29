import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nómada | Productos del mundo",
  description: "Productos originales, funcionales y con diseño. Envíos a todo el país.",
  metadataBase: new URL("https://nomada-importados.example"),
  openGraph: {
    title: "Nómada | Productos del mundo",
    description: "Productos originales, funcionales y con diseño.",
    images: [{ url: "/og.png", width: 1736, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nómada | Productos del mundo",
    description: "Productos originales, funcionales y con diseño.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
