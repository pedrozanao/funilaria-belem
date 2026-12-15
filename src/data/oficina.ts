// Dados da oficina em um só lugar. Fontes: perfil no Google, Facebook e cartão da oficina.
export const oficina = {
  nome: "Funilaria e Pintura Belém",
  desde: 1980,
  notaGoogle: "4,7",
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
  ],
  // Aparecem primeiro no carrossel, nesta ordem (nomes dos arquivos em public/fotos/veiculos).
  destaques: ["unnamed (1).jpg", "unnamed (3).jpg", "unnamed (6).jpg", "unnamed (7).jpg"],
  instagram: "", // colar aqui o link do perfil para aparecer no rodapé
  facebook: "https://www.facebook.com/p/Funilaria-e-Pintura-BEL%C3%89M-100063538508323/",
  google: "https://www.google.com/maps/search/?api=1&query=Funilaria+e+Pintura+Bel%C3%A9m+Rio+Claro",
  rotas: "https://www.google.com/maps/dir/?api=1&destination=-22.4028027,-47.5521147",
  mapa: "https://www.google.com/maps?q=Funilaria+e+Pintura+Bel%C3%A9m,+Rua+8+B,+860,+Rio+Claro&z=16&hl=pt-BR&output=embed",
};

// Comentários copiados do perfil no Google. Só o primeiro nome, sem foto.
// Exemplo de linha: { nome: "Maria", texto: "Comentário como foi escrito no Google." },
export const avaliacoes: { nome: string; texto: string }[] = [];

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
