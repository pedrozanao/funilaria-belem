// Dados da oficina em um só lugar. Fontes: perfil no Google, Facebook e cartão da oficina.
export const oficina = {
  nome: "Funilaria e Pintura Belém",
  desde: 1980,
  notaGoogle: "4,7",
  totalAvaliacoes: 89, // conferido no mapa do Google em 15/12/2026
  endereco: "Rua 8 B, 860 · Bela Vista",
  cidade: "Rio Claro, SP",
  cep: "13506-739", // o cartão antigo mostra 13506-740: confirmar
  telefones: [
    { exibicao: "(19) 3534-0385", link: "tel:+551935340385" },
    { exibicao: "(19) 3523-2120", link: "tel:+551935232120" }, 
  ],
  whatsapp: "5519996645771",
  whatsappExibicao: "(19) 99664-5771",
  email: "oficinabelem@terra.com.br",
  // Confirmado pelo proprietário.
  horario: [
    { dias: "Segunda a quinta", horas: "08:00 às 11:00 e 12:40 às 17:30" },
    { dias: "Sexta", horas: "08:00 às 11:00 e 12:40 às 17:00" },
    { dias: "Sábado e domingo", horas: "Fechado" },
  ],
  // Aparecem primeiro no carrossel, nesta ordem (nomes dos arquivos em public/fotos/veiculos).
  // Do mais luxuoso para o menos luxuoso.
  destaques: [
    "belem-bmw-x6.jpg", // BMW X6
    "belem-volvo-xc90.jpg", // Volvo XC90
    "belem-volvo-xc60.jpg", // Volvo XC60
    "belem-jaguar-xe.jpg", // Jaguar XE
    "unnamed (3).jpg", // Mercedes GLB
    "unnamed (12).jpg", // Mercedes Classe C
    "unnamed (10).jpg", // Audi Q3 Sportback
    "unnamed.jpg", // BMW X1
    "unnamed (1).jpg", // BYD Seal
    "unnamed (4).jpg", // Toyota Hilux GR
    "unnamed (9).jpg", // Toyota RAV4
    "unnamed (6).jpg", // Ford Ranger
    "unnamed (8).jpg", // Jeep Commander
    "belem-haval-h6.jpg", // Haval H6
    "belem-byd-song.jpg", // BYD Song
    "unnamed (5).jpg", // VW Jetta
    "unnamed (7).jpg", // Fiat Fastback Abarth
    "unnamed (11).jpg", // Hyundai Creta
    "belem-ora-03.jpg", // GWM Ora 03
    "unnamed (2).jpg", // Nissan Versa
  ],
  // Aparecem em "Quais são as formas de pagamento?" nas perguntas frequentes.
  pagamentos: ["dinheiro", "Pix", "cartão de débito", "cartão de crédito, com parcelamento"],
  instagram: "https://www.instagram.com/funilaria_pintura_belem/",
  facebook: "https://www.facebook.com/p/Funilaria-e-Pintura-BEL%C3%89M-100063538508323/",
  google: "https://www.google.com/maps/search/?api=1&query=Funilaria+e+Pintura+Bel%C3%A9m+Rio+Claro",
  rotas: "https://www.google.com/maps/dir/?api=1&destination=-22.4028027,-47.5521147",
  mapa: "https://www.google.com/maps?q=Funilaria+e+Pintura+Bel%C3%A9m,+Rua+8+B,+860,+Rio+Claro&z=18&t=k&hl=pt-BR&output=embed", // t=k abre em satélite
};

// Comentários copiados do perfil no Google. Só o primeiro nome, sem foto.
// Aparecem em cards com rolagem infinita na seção de avaliações (de 6 a 12 fica ótimo).
// Exemplo de linha: { nome: "Maria", texto: "Comentário como foi escrito no Google." },
export const avaliacoes: { nome: string; texto: string }[] = [];

// Link do WhatsApp com uma mensagem pronta (cada serviço manda a sua).
export const linkWhats = (mensagem: string) =>
  oficina.whatsapp
    ? `https://wa.me/${oficina.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : oficina.telefones[0].link;

export const contatoPrincipal = oficina.whatsapp
  ? {
      rotulo: "Pedir orçamento no WhatsApp",
      curto: "WhatsApp",
      link: `https://wa.me/${oficina.whatsapp}?text=${encodeURIComponent("Olá! Quero um orçamento para o meu carro.")}`,
    }
  : {
      rotulo: "Ligar para pedir orçamento",
      curto: "Ligar agora",
      link: oficina.telefones[0].link,
    };
