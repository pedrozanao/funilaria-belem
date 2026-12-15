import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const corpo = Manrope({ variable: "--font-corpo", subsets: ["latin"] });
const titulo = Sora({
  variable: "--font-titulo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Funilaria e Pintura Belém | Rio Claro, SP desde 1980",
  description:
    "Funilaria, pintura em cabine, polimento e cristalização em Rio Claro. Atendemos particulares e diversas seguradoras. Rua 8 B, 860, Bela Vista.",
};

export const viewport: Viewport = { themeColor: "#081a3a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${corpo.variable} ${titulo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
