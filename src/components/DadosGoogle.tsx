import { oficina, perguntas, servicos } from "@/data/oficina";
import { enderecoSite } from "@/data/site";

// Ficha da oficina no formato que o Google e as IAs leem (schema.org, JSON-LD): nome, endereço, telefones,
// horário, localização no mapa, redes, serviços e perguntas frequentes. Ajuda a aparecer nas buscas locais
// ("funilaria em Rio Claro"). Só dados reais de src/data/oficina.ts, os mesmos textos que aparecem na página.
const horas: [string[], string, string][] = [
  [["Monday", "Tuesday", "Wednesday", "Thursday"], "08:00", "11:00"],
  [["Monday", "Tuesday", "Wednesday", "Thursday"], "12:40", "17:30"],
  [["Friday"], "08:00", "11:00"],
  [["Friday"], "12:40", "17:00"],
];

const atendimento = (telephone: string, description?: string) => ({
  "@type": "ContactPoint",
  telephone,
  contactType: "customer service",
  areaServed: "BR",
  availableLanguage: "Portuguese",
  ...(description ? { description } : {}),
});

const oficinaGoogle = {
  "@type": "AutoBodyShop",
  "@id": `${enderecoSite}/#oficina`,
  name: "Funilaria e Pintura BELÉM",
  alternateName: ["Funilaria e Pintura Belém", "Funilaria Belém"],
  description:
    "Funilaria e pintura em Rio Claro, SP, desde 1980: funilaria, pintura em cabine, laboratório de cores, polimento e cristalização. Atende particulares e sinistros de seguradoras.",
  url: enderecoSite,
  // Fotos reais da oficina (a primeira é a fachada).
  image: [
    "/fotos/fachada-belem-6.jpg",
    ...servicos.map((s) => s.foto),
    "/fotos/servicos/laboratorio-tintas.jpg",
    "/fotos/cabines/cabine-1.jpg",
  ].map((f) => enderecoSite + f),
  logo: `${enderecoSite}/icon.png`,
  telephone: "+55-19-3534-0385",
  email: oficina.email,
  foundingDate: String(oficina.desde),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua 8 B, 860",
    addressLocality: "Rio Claro",
    postalCode: oficina.cep,
    addressRegion: "SP",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -22.4028027, longitude: -47.5521147 },
  areaServed: { "@type": "City", name: "Rio Claro" },
  openingHoursSpecification: horas.map(([dayOfWeek, opens, closes]) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek,
    opens,
    closes,
  })),
  contactPoint: [
    atendimento("+55-19-3534-0385"),
    atendimento("+55-19-3523-2120"),
    atendimento(`+${oficina.whatsapp}`, "WhatsApp"),
  ],
  hasMap: oficina.google,
  sameAs: [oficina.instagram, oficina.facebook],
  paymentAccepted: "Dinheiro, Pix, Cartão de débito, Cartão de crédito",
  knowsAbout: ["Funilaria", "Pintura automotiva", "Pintura em cabine", "Colorimetria", "Polimento", "Cristalização", "Sinistro de seguradora"],
  // Os serviços dos cards da página, com o mesmo texto.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: servicos.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.titulo,
        description: s.texto,
        image: enderecoSite + s.foto,
        areaServed: { "@type": "City", name: "Rio Claro" },
        provider: { "@id": `${enderecoSite}/#oficina` },
      },
    })),
  },
};

// Nome do site, que o Google pode mostrar acima do endereço nos resultados.
const siteGoogle = {
  "@type": "WebSite",
  "@id": `${enderecoSite}/#site`,
  name: "Funilaria e Pintura BELÉM",
  alternateName: "Funilaria Belém",
  url: enderecoSite,
  inLanguage: "pt-BR",
  publisher: { "@id": `${enderecoSite}/#oficina` },
};

// Perguntas frequentes, com as mesmas perguntas e respostas da seção da página.
const perguntasGoogle = {
  "@type": "FAQPage",
  "@id": `${enderecoSite}/#perguntas`,
  mainEntity: perguntas.map(({ pergunta, resposta }) => ({
    "@type": "Question",
    name: pergunta,
    acceptedAnswer: { "@type": "Answer", text: resposta },
  })),
};

const ficha = { "@context": "https://schema.org", "@graph": [oficinaGoogle, siteGoogle, perguntasGoogle] };

export default function DadosGoogle() {
  return (
    <script
      type="application/ld+json"
      // "<" escapado para o texto nunca fechar a tag script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ficha).replace(/</g, "\\u003c") }}
    />
  );
}
