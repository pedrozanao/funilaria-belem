import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

// Serifa fina e elegante nos títulos; Inter leve no texto.
const titulo = Instrument_Serif({
  variable: "--font-titulo",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
    images: ["/fotos/fachada.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b1a2e" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${corpo.variable} ${titulo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
