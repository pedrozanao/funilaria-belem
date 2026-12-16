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

// Endereço público do site, para a imagem de prévia ao compartilhar o link (WhatsApp, redes).
// Na Vercel vem do próprio projeto; fora dela, usa o endereço local.
const enderecoSite = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:20129";

export const metadata: Metadata = {
  metadataBase: new URL(enderecoSite),
  title: "Funilaria e Pintura BELÉM",
  description:
    "Funilaria, pintura em cabine, polimento e cristalização em Rio Claro. Atendemos particulares e diversas seguradoras. Rua 8 B, 860, Bela Vista.",
  openGraph: {
    title: "Funilaria e Pintura BELÉM · Rio Claro, SP",
    description: "Funilaria e pintura em cabine na Bela Vista, desde 1980. Particulares e seguradoras.",
    images: ["/fotos/fachada-belem-3.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b1a2e" };

// Liga as revelações ao rolar (globals.css, "anima") antes da primeira pintura, para não piscar.
// Não liga se a pessoa pediu menos movimento ou se o navegador não tem IntersectionObserver.
// Trava de segurança: se Movimento.tsx não confirmar em 4 s, desliga e mostra tudo.
const ligarRevelacao = `(function(d){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("anima");setTimeout(function(){if(!d.hasAttribute("data-revela-pronto"))d.classList.remove("anima")},4000)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script abaixo coloca a classe "anima" no <html> antes do React assumir a página.
    <html lang="pt-BR" className={`${corpo.variable} ${titulo.variable} ${condensada.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ligarRevelacao }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
