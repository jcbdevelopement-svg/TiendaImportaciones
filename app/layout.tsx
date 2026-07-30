import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const siteUrl = "https://nomada-importados.juancruzbucchioni.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "JCB Development | Comercio Internacional",
  description: "Soluciones integrales de importación, logística internacional, gestión aduanera y búsqueda de proveedores.",
  icons: {
    icon: [{ url: "/jb-favicon.png", type: "image/png" }],
    shortcut: "/jb-favicon.png",
    apple: "/jb-favicon.png",
  },
  openGraph: {
    title: "JCB Development | Conectamos mercados",
    description: "Soluciones integrales de importación para que tu empresa llegue más lejos.",
    images: [{ url: "/og.png", width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JCB Development | Conectamos mercados",
    description: "Soluciones integrales de importación para que tu empresa llegue más lejos.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={manrope.variable}>{children}</body></html>;
}
