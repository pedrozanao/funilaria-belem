import type { Metadata, Viewport } from "next";
import { Antonio, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

// Tipografia de oficina: títulos condensados e fortes, rótulos condensados, texto em Inter.
const titulo = Antonio({ variable: "--font-titulo", subsets: ["latin"], display: "swap" });
const condensada = Barlow_Condensed({
  variable: "--font-condensada",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
const corpo = Inter({ variable: "--font-corpo", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Funilaria e Pintura Belém | Rio Claro, SP desde 1980",
  description:
    "Funilaria, pintura em cabine, polimento e cristalização em Rio Claro. Atendemos particulares e diversas seguradoras. Rua 8 B, 860, Bela Vista.",
  openGraph: {
    title: "Funilaria e Pintura Belém · Rio Claro, SP",
    description: "Funilaria e pintura em cabine na Bela Vista, desde 1980. Particulares e seguradoras.",
    images: ["/fotos/fachada-belem-3.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b1a2e" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${corpo.variable} ${titulo.variable} ${condensada.variable}`}>
      <body>{children}</body>
    </html>
  );
}
