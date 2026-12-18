import type { NomeIcone } from "@/components/Icone";

// Dados da oficina em um só lugar. Fontes: perfil no Google, Facebook e cartão da oficina.
export const oficina = {
  nome: "Funilaria e Pintura Belém",
  desde: 1980,
  notaGoogle: "4,7",
  totalAvaliacoes: 89, // conferido no mapa do Google em 15/12/2026
  // Endereço no formato do Google, confirmado pelo proprietário em 17/12/2026.
  endereco: "Rua 8 B, 860 - Bela Vista",
  cidade: "Rio Claro - SP",
  cep: "13506-739",
  telefones: [
    { exibicao: "(19) 3534-0385", link: "tel:+551935340385" },
    { exibicao: "(19) 3523-2120", link: "tel:+551935232120" }, 
  ],
  whatsapp: "5519996645771",
  whatsappExibicao: "(19) 99664-5771",
  email: "oficinabelem@terra.com.br",
  // Confirmado pelo proprietário.
  horario: [
    { dias: "Segunda a quinta", horas: "08:00h às 11:00h e 12:40h às 17:30h" },
    { dias: "Sexta", horas: "08:00h às 11:00h e 12:40h às 17:00h" },
    { dias: "Sábado e domingo", horas: "Fechado" },
  ],
  // Aparecem primeiro no carrossel, nesta ordem (nomes dos arquivos em public/fotos/veiculos).
  // Do mais luxuoso para o menos luxuoso. O modelo vira o texto alternativo da foto.
  destaques: [
    { arquivo: "belem-bmw-x6-2.jpg", modelo: "BMW X6" },
    { arquivo: "belem-volvo-xc90-2.jpg", modelo: "Volvo XC90" },
    { arquivo: "belem-volvo-xc60-2.jpg", modelo: "Volvo XC60" },
    { arquivo: "belem-jaguar-xe.jpg", modelo: "Jaguar XE" },
    { arquivo: "unnamed (3).jpg", modelo: "Mercedes GLB" },
    { arquivo: "unnamed (12).jpg", modelo: "Mercedes Classe C" },
    { arquivo: "unnamed (10).jpg", modelo: "Audi Q3 Sportback" },
    { arquivo: "unnamed.jpg", modelo: "BMW X1" },
    { arquivo: "unnamed (1).jpg", modelo: "BYD Seal" },
    { arquivo: "unnamed (4).jpg", modelo: "Toyota Hilux GR" },
    { arquivo: "unnamed (9).jpg", modelo: "Toyota RAV4" },
    { arquivo: "unnamed (6).jpg", modelo: "Ford Ranger" },
    { arquivo: "unnamed (8).jpg", modelo: "Jeep Commander" },
    { arquivo: "belem-haval-h6-2.jpg", modelo: "Haval H6" },
    { arquivo: "belem-byd-song-2.jpg", modelo: "BYD Song" },
    { arquivo: "unnamed (5).jpg", modelo: "VW Jetta" },
    { arquivo: "unnamed (7).jpg", modelo: "Fiat Fastback Abarth" },
    { arquivo: "unnamed (11).jpg", modelo: "Hyundai Creta" },
    { arquivo: "belem-ora-03-2.jpg", modelo: "GWM Ora 03" },
    { arquivo: "unnamed (2).jpg", modelo: "Nissan Versa" },
  ],
  // Aparecem em "Quais são as formas de pagamento?" nas perguntas frequentes.
  pagamentos: ["dinheiro", "Pix", "cartão de débito", "cartão de crédito, com parcelamento"],
  instagram: "https://www.instagram.com/funilaria_pintura_belem/",
  facebook: "https://www.facebook.com/p/Funilaria-e-Pintura-BEL%C3%89M-100063538508323/",
  google: "https://www.google.com/maps/search/?api=1&query=Funilaria+e+Pintura+Bel%C3%A9m+Rio+Claro",
  rotas: "https://www.google.com/maps/dir/?api=1&destination=-22.4028027,-47.5521147",
  mapa: "https://www.google.com/maps?q=Funilaria+e+Pintura+Bel%C3%A9m,+Rua+8+B,+860,+Rio+Claro&z=18&t=k&hl=pt-BR&output=embed", // t=k abre em satélite
};

// Textos aprovados pela revisora. Ficam aqui, e não em page.tsx, porque a ficha para o Google
// (src/components/DadosGoogle.tsx) usa os mesmos textos: o que o Google lê é sempre igual ao que aparece na página.
// Serviços: cards da seção "Nossos serviços".
export const servicos: { titulo: string; icone: NomeIcone; foto: string; alt: string; texto: string }[] = [
  {
    titulo: "Funilaria",
    icone: "martelo",
    foto: "/fotos/servicos/funilaria-solda.jpg",
    alt: "Funileiro trabalhando na lataria de um carro",
    texto: "Recuperação de lataria, solda e alinhamento de peças, visando sempre se aproximar da originalidade do veículo.",
  },
  {
    titulo: "Pintura em cabine",
    icone: "pistola",
    foto: "/fotos/servicos/pintura-cabine.jpg",
    alt: "Pintor aplicando tinta em um carro dentro da cabine de pintura",
    texto: "Preparação completa da superfície, pintura e verniz em cabine fechada, protegida da poeira, para um acabamento fino e cheio de brilho.",
  },
  {
    titulo: "Polimento com cristalização",
    icone: "brilho",
    foto: "/fotos/servicos/polimento-cristalizacao.jpg",
    alt: "Polimento da pintura de um carro azul com politriz",
    texto: "Polimento técnico com corte, refino e lustro, removendo riscos leves, manchas e opacidade, devolvendo o brilho ao seu veículo.",
  },
];

// Perguntas frequentes: seção "Perguntas frequentes" da página.
// Só respostas com informações confirmadas da oficina.
export const perguntas: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "A oficina presta serviço particular e por seguro?",
    resposta: "Sim. Atendemos serviços particulares e sinistros de diversas seguradoras, seja segurado ou terceiro. Como oficina referenciada, acompanhamos todo o processo junto à seguradora, da vistoria à entrega do veículo.",
  },
  {
    pergunta: "Preciso agendar para fazer um orçamento ou vistoria?",
    resposta: "Para orçamento, não é preciso agendar: basta trazer o veículo à oficina em horário comercial. Para vistoria, compareça com o veículo no dia agendado, também em horário comercial, e realizamos a vistoria na hora.",
  },
  {
    pergunta: "A cor da pintura fica igual à do carro?",
    resposta: "Sim. A tinta é formulada a partir da cor original do veículo e ajustada em nosso laboratório até ficar próxima à tonalidade original, garantindo uniformidade com o restante da pintura.",
  },
  {
    pergunta: "Quais são as formas de pagamento?",
    resposta: "Aceitamos dinheiro, Pix e cartões de débito e crédito. No crédito, as condições de parcelamento são informadas junto com o orçamento.",
  },
];

// Comentários copiados do perfil no Google em 15/12/2026: os de 4 e 5 estrelas que têm texto
// (fora "Bom", "OK" e "Ótima", que não dizem nada, as da família Zanão e a do Erik, que tinha crítica). Só o primeiro nome, sem foto; empresas com o nome da conta.
// Aparecem no carrossel vertical da seção de avaliações, dos comentários mais longos para os mais curtos.
export const avaliacoes: { nome: string; nota: number; texto: string }[] = [
  { nome: "Webster", nota: 5, texto: "Oficina de Funilaria de excelência. Profissionais competentes, atenciosos e educados. Os proprietários, sr. Belém e o Cristian, seu filho, dispensam tratamento especial a todos os clientes. Preços de mercado, todavia o deferencial é a qualidade do serviço." },
  { nome: "Matheus", nota: 5, texto: "Serviço de altíssima qualidade! Levei meu carro para funilaria e pintura e o resultado superou minhas expectativas. Atendimento profissional, prazo cumprido direitinho e o carro saiu impecável, parecia zero. Recomendo muito, empresa séria e de confiança!" },
  { nome: "Advocacia José Carlos", nota: 5, texto: "Levei meu carro ao Belém e fiquei satisfeito com o atendimento, a qualidade do serviço e o acabamento. O carro foi entregue em boas condições e tudo foi feito com profissionalismo. Já levei e levaria novamente Recomendo!" },
  { nome: "Allan", nota: 5, texto: "Obrigado a todos os profissionais da funilaria Belém pelo bom serviço prestado no meu carro, desde a negociação, até o prazo de entrega com boa comunicação , agradeço a todos‼recomendo 100%👍👏👏👏" },
  { nome: "Ricardo", nota: 5, texto: "Fiquei extremamente feliz com o serviço executado no meu carro , serviço de qualidade e capricho, recomendo a funilaria do Belém show de bola 👏👏👏 Obs : Preço justo pelo serviço executado." },
  { nome: "Valmir", nota: 5, texto: "Atendimento muito bom, restauração completa ficou perfeita no Classic da minha filha e além de tudo entregue antes do prazo estipulado... R E C O M E N D O..." },
  { nome: "Andreia", nota: 5, texto: "Excelente atendimento e serviço. Desde o início até a entrega do veículo.Muito obrigada. Que Deus continue abençoando vocês!" },
  { nome: "Rodrigo", nota: 5, texto: "Melhor funilaria e pintura da Região Agilidade, qualidade e ótimo atendimento Preço justo" },
  { nome: "Luiz", nota: 5, texto: "Fui prontamente e bem atendido. Fiz apenas um orçamento e achei o preço razoável. Gostei." },
  { nome: "Iara", nota: 5, texto: "O responsavel tem um Ótimo atendimento. Pessoas humanas com abertura para conversa." },
  { nome: "Márcio", nota: 5, texto: "Ótimos resultados após os serviços!!!!! Excelente qualidade no atendimento!!!!!" },
  { nome: "Claudio", nota: 4, texto: "Tradicional em rio claro, uma das melhores empresas de funilaria da região." },
  { nome: "Ivan", nota: 5, texto: "Excelente lugar, profissionalismo honestidade e preços justos, recomendo" },
  { nome: "Felipe", nota: 5, texto: "Serviço de alta qualidade com preço acessível, super recomendo !!!!" },
  { nome: "MABE Seguros", nota: 5, texto: "Uma das melhores oficinas de toda região de Rio Claro. Recomento!" },
  { nome: "Ligia", nota: 5, texto: "Atendimento top e serviço de extrema qualidade! Super recomendo" },
  { nome: "Antonio", nota: 5, texto: "Pessoal atencioso, profissionais gabaritados, ótimo atendimento" },
  { nome: "Fotografias P.Z.", nota: 5, texto: "Preço justo, entrega dentro do prazo! Ótimo serviço prestado" },
  { nome: "Marciana", nota: 5, texto: "Pessoal super atencioso E competente 👍🏼" },
  { nome: "Fabio", nota: 5, texto: "Uma das melhores funilarias de Rio Claro." },
  { nome: "José", nota: 5, texto: "Qualidade, bom preço e entrega no prazo!" },
  { nome: "Natasha", nota: 5, texto: "Atendimento bom e serviço melhor ainda" },
  { nome: "Marcio", nota: 5, texto: "Qualidade e rapidez nós serviços, 🔝" },
  { nome: "Heuder", nota: 5, texto: "Serviço top, ótimos profissionais." },
  { nome: "João", nota: 5, texto: "Serviço bão e rápido. Nota 1000" },
  { nome: "Fábio", nota: 5, texto: "Profissionais competentes" },
  { nome: "Mirela", nota: 5, texto: "O melhor de Rio claro" },
  { nome: "Ari", nota: 4, texto: "Tradição em funilaria" },
  { nome: "Marcos", nota: 5, texto: "Serviço bom e rápido" },
  { nome: "Washington", nota: 5, texto: "Recomendo muito bom" },
  { nome: "Mayara", nota: 5, texto: "Serviço excelente!" },
  { nome: "Iago", nota: 5, texto: "Ótimo, o trabalho!" },
];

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
