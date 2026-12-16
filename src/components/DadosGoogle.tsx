import { oficina } from "@/data/oficina";
import { enderecoSite } from "@/data/site";

// Ficha da oficina no formato que o Google lê (schema.org, JSON-LD): nome, endereço, telefones,
// horário, localização no mapa e redes. Ajuda a aparecer nas buscas locais ("funilaria em Rio Claro").
// Só dados reais de src/data/oficina.ts. O CEP fica de fora até ser confirmado (ver oficina.cep).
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

const ficha = {
  "@context": "https://schema.org",
  "@type": "AutoBodyShop",
  "@id": `${enderecoSite}/#oficina`,
  name: "Funilaria e Pintura BELÉM",
  alternateName: ["Funilaria e Pintura Belém", "Funilaria Belém"],
  description:
    "Funilaria e pintura em Rio Claro, SP, desde 1980: funilaria, pintura em cabine, laboratório de cores, polimento e cristalização. Atende particulares e sinistros de seguradoras.",
  url: enderecoSite,
  image: `${enderecoSite}/fotos/fachada-belem-3.jpg`,
  logo: `${enderecoSite}/icon.png`,
  telephone: "+55-19-3534-0385",
  email: oficina.email,
  foundingDate: String(oficina.desde),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua 8 B, 860",
    addressLocality: "Rio Claro",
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
};

export default function DadosGoogle() {
  return (
    <script
      type="application/ld+json"
      // "<" escapado para o texto nunca fechar a tag script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ficha).replace(/</g, "\\u003c") }}
    />
  );
}
