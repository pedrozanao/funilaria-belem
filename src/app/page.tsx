import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Icone, IconeFacebook, IconeGoogle, IconeInstagram, IconeWhatsApp, type NomeIcone } from "@/components/Icone";
import Movimento from "@/components/Movimento";
import Titulo from "@/components/Titulo";
import { avaliacoes, contatoPrincipal as contato, linkWhats, oficina } from "@/data/oficina";

const menu = [
  ["Serviços", "#servicos"],
  ["Veículos", "#veiculos"],
  ["Avaliações", "#avaliacoes"],
  ["A oficina", "#oficina"],
  ["Contato", "#contato"],
];

const estrutura: [NomeIcone, string, string][] = [
  ["pistola", "2 cabines de pintura", "Retoques e pintura completa em ambiente fechado, protegido da poeira."],
  ["gota", "Laboratório de tintas", "A cor do seu carro é preparada e conferida aqui na oficina."],
  ["martelo", "Funilaria artesanal", "Recuperação e união da chapa com controle de calor."],
  ["escudo", "Atendimento a seguro", "Somos oficina referenciada e cuidamos do reparo do sinistro."],
];

// Faixa que corre com a rolagem.
const faixa: [NomeIcone, string][] = [
  ["pistola", "Pintura em cabine"],
  ["martelo", "Funilaria artesanal"],
  ["gota", "Laboratório de tintas"],
  ["brilho", "Polimento e cristalização"],
];

// Toda foto colocada em uma pasta de public/fotos aparece no site, em ordem de nome.
function fotosDe(pasta: string) {
  const dir = path.join(process.cwd(), "public/fotos", pasta);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort()
    .map((f) => ({ nome: f, src: `/fotos/${pasta}/${encodeURIComponent(f)}` }));
}

const posicao = (nome: string) => {
  const i = oficina.destaques.indexOf(nome);
  return i < 0 ? oficina.destaques.length : i;
};
const veiculos = fotosDe("veiculos")
  .sort((a, b) => posicao(a.nome) - posicao(b.nome))
  .map((f) => f.src);

type Cartao = { titulo: string; icone: NomeIcone; fotos: string[]; alt: string; texto: string; posicao?: string };

const servicos: Cartao[] = [
  {
    titulo: "Funilaria",
    icone: "martelo",
    fotos: ["/fotos/servicos/funilaria-solda.jpg"],
    alt: "Funileiro trabalhando na lataria de um carro",
    texto: "Recuperação da lataria, de pequenos amassados a danos de batida.",
  },
  {
    titulo: "Pintura em cabine",
    icone: "pistola",
    fotos: ["/fotos/servicos/pintura-cabine.jpg"],
    alt: "Pintor aplicando tinta em um carro dentro da cabine de pintura",
    texto: "Retoques e pintura completa em ambiente protegido da poeira, com acabamento em verniz.",
  },
  {
    titulo: "Polimento com cristalização",
    icone: "brilho",
    fotos: ["/fotos/servicos/polimento-politriz.jpg"],
    alt: "Polimento da pintura de um carro azul com politriz",
    texto: "Devolve o brilho, reduz riscos superficiais e protege a pintura por mais tempo.",
  },
];

// Estrutura da oficina: não são serviços vendidos à parte, por isso não têm botão de orçamento.
const diferenciais: Cartao[] = [
  {
    titulo: "Laboratório de tintas",
    icone: "gota",
    fotos: ["/fotos/servicos/laboratorio-tintas.jpg"],
    alt: "Laboratório de tintas da Funilaria Belém, com a máquina de tintas e a balança de precisão",
    texto: "A cor do seu carro é preparada e conferida na própria oficina, antes de ir para a cabine.",
    posicao: "object-[50%_30%]",
  },
  {
    titulo: "2 cabines de pintura",
    icone: "pistola",
    fotos: ["/fotos/cabines/cabine-1.jpg", "/fotos/cabines/cabine-2.jpg"],
    alt: "Cabine de pintura da Funilaria Belém",
    texto: "Pintura feita em ambiente fechado, iluminado e protegido da poeira.",
  },
];

const etapas = [
  ["Avaliação", "Olhamos o dano no carro e explicamos o que precisa ser feito."],
  ["Orçamento", "Você recebe o valor antes de o serviço começar. Com seguro, tratamos do sinistro."],
  ["Reparo e pintura", "Funilaria e pintura em cabine, dentro da própria oficina."],
  ["Entrega", "Conferimos o acabamento com você na hora de buscar o carro."],
];

// Só respostas com informações confirmadas da oficina.
const perguntas = [
  [
    "Vocês atendem serviço particular e de seguro?",
    "Sim, os dois. Atendemos clientes particulares e de diversas seguradoras. No seguro, somos oficina referenciada e cuidamos do reparo do sinistro, da avaliação até a entrega do carro.",
  ],
  [
    "Preciso agendar para fazer um orçamento ou vistoria?",
    "Não. É só passar na oficina em horário comercial, na Bela Vista, que a gente olha o seu carro.",
  ],
  [
    "A cor da pintura fica igual à do carro?",
    "A tinta é preparada e conferida no nosso laboratório de tintas, aqui na oficina, antes de o carro entrar na cabine de pintura.",
  ],
  ["Quais são as formas de pagamento?", `Aceitamos ${oficina.pagamentos.slice(0, -1).join(", ")} e ${oficina.pagamentos.at(-1)}.`],
];

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

function Seta() {
  return <Icone nome="seta" className="seta size-5" espessura={2} />;
}

// Logo da oficina com o louro "desde 1980" do letreiro (fundo removido), no cabeçalho e no rodapé.
function Marca({ rodape = false }: { rodape?: boolean }) {
  if (!rodape)
    return (
      <span className="flex items-center gap-3 sm:gap-4">
        <Image src="/marca/louro-1980.png" alt="" width={320} height={264} preload className="h-12 w-auto sm:h-13 lg:h-15" />
        <Image src="/marca/logo-belem-novo.png" alt="" width={1000} height={285} preload className="h-11 w-auto sm:h-12 lg:h-14" />
      </span>
    );
  return (
    <span className="flex items-center justify-center gap-5 sm:gap-7">
      <Image src="/marca/louro-1980.png" alt="Desde 1980" width={320} height={264} className="h-16 w-auto sm:h-22" />
      <Image src="/marca/logo-belem-novo.png" alt="Funilaria e Pintura Belém" width={1000} height={285} className="h-14 w-auto sm:h-20" />
    </span>
  );
}

function Estrelas({ nota = 5, className = "" }: { nota?: number; className?: string }) {
  return (
    <span className={"flex gap-1 " + className}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icone key={i} nome="estrela" className={"size-full fill-current" + (i < Math.round(nota) ? "" : " opacity-25")} espessura={0} />
      ))}
    </span>
  );
}

function CartaoOficina({ cartao, largo = false, children }: { cartao: Cartao; largo?: boolean; children?: ReactNode }) {
  return (
    <li className="cartao escuro flex flex-col overflow-hidden rounded-lg bg-noite text-marfim">
      <div className={"relative grid gap-1 " + (largo ? "aspect-[16/9] " : "aspect-[4/3] ") + (cartao.fotos.length > 1 ? "grid-cols-2" : "")}>
        {cartao.fotos.map((f, i) => (
          <div key={f} className="moldura h-full">
            <Image
              src={f}
              alt={i === 0 ? cartao.alt : cartao.alt + ", outra vista"}
              fill
              sizes={largo ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className={"object-cover " + (cartao.posicao ?? "")}
            />
          </div>
        ))}
      </div>
      <div className="relative flex flex-1 flex-col px-6 pt-10 pb-7">
        <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-md bg-ouro text-noite shadow-lg">
          <Icone nome={cartao.icone} className="size-8" espessura={1.9} />
        </span>
        <h3 className="font-display text-[1.7rem] leading-tight font-bold uppercase">{cartao.titulo}</h3>
        <p className="mt-3 leading-relaxed text-marfim/75">{cartao.texto}</p>
        {children}
      </div>
    </li>
  );
}

type Avaliacao = (typeof avaliacoes)[number];

function CardAvaliacao({ nome, texto, nota }: Avaliacao) {
  return (
    <li className="mb-5 flex flex-col gap-5 rounded-lg border border-linha bg-marfim p-7 shadow-[0_18px_40px_-30px_rgb(11_26_46/.5)]">
      <div className="flex items-center justify-between">
        <span role="img" aria-label={`${nota} de 5 estrelas`}>
          <Estrelas nota={nota} className="h-4 text-ouro-escuro" />
        </span>
        <IconeGoogle className="size-5" />
      </div>
      <p className="text-[1.05rem] leading-relaxed">“{texto}”</p>
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-noite font-display text-lg font-bold text-ouro">{nome.charAt(0)}</span>
        <span>
          <span className="block font-rotulo text-lg leading-tight font-bold uppercase tracking-[0.04em]">{nome}</span>
          <span className="text-sm text-suave">Avaliação no Google</span>
        </span>
      </div>
    </li>
  );
}

// Uma coluna do carrossel vertical. A lista vai duas vezes para o giro não ter emenda.
function ColunaAvaliacoes({ itens, inverso = false, className = "" }: { itens: Avaliacao[]; inverso?: boolean; className?: string }) {
  return (
    <div className={"rolagem-v h-[34rem] sm:h-[40rem] " + className}>
      <div className={"rolagem-v-trilho" + (inverso ? " inverso" : "")} style={{ "--duracao": `${itens.length * 9}s` } as CSSProperties}>
        {[0, 1].map((copia) => (
          <ul key={copia} aria-hidden={copia === 1}>
            {itens.map((a) => (
              <CardAvaliacao key={a.nome + a.texto} {...a} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  // Carrossel vertical das avaliações: no computador são duas colunas, uma sobe e a outra desce.
  const colunas = [avaliacoes.filter((_, i) => i % 2 === 0), avaliacoes.filter((_, i) => i % 2 === 1)];

  return (
    <>
      <Movimento />
      <a href="#topo" className="pular">Pular para o conteúdo</a>

      <header className="escuro fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-noite text-marfim">
        <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-20">
          <a href="#topo" aria-label="Funilaria e Pintura Belém, início" className="flex min-h-11 items-center">
            <Marca />
          </a>
          <nav aria-label="Principal" className="hidden gap-8 lg:flex">
            {menu.map(([nome, href]) => (
              <a key={href} href={href} className="traco font-rotulo text-[1.05rem] font-semibold uppercase tracking-[0.08em] text-marfim/80 transition-colors hover:text-ouro">
                {nome}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={contato.link} className="botao-ouro hidden min-h-11 px-5 text-base sm:inline-flex">
              <IconeWhatsApp className="size-5" />
              {contato.curto}
            </a>
            <details data-menu className="group lg:hidden">
              <summary
                aria-label="Abrir menu"
                className="grid size-11 cursor-pointer list-none place-items-center rounded-md border-2 border-white/25 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex w-5 flex-col gap-1.5">
                  <span className="h-0.5 bg-current transition group-open:translate-y-[4px] group-open:rotate-45" />
                  <span className="h-0.5 bg-current transition group-open:-translate-y-[4px] group-open:-rotate-45" />
                </span>
              </summary>
              <nav aria-label="Menu" className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-noite px-5 pt-6 pb-10">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {menu.map(([nome, href]) => (
                    <li key={href}>
                      <a href={href} className="flex min-h-16 items-center justify-between font-display text-3xl font-bold uppercase">
                        {nome}
                        <Seta />
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={contato.link} className="botao-ouro mt-8 w-full">
                  <IconeWhatsApp className="size-5" />
                  {contato.rotulo}
                </a>
                <p className="mt-8 text-marfim/65">
                  {oficina.endereco}
                  <br />
                  {oficina.cidade}
                </p>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="topo">
        {/* Capa: foto da fachada com o texto por cima */}
        <section className="escuro relative isolate flex min-h-[100svh] items-end overflow-hidden bg-noite pt-18 text-marfim md:items-center lg:pt-20 [view-timeline:--capa]">
          <div className="capa-foto absolute inset-0 -z-20">
            <Image
              src="/fotos/fachada-belem-3.jpg"
              alt="Fachada da Funilaria e Pintura Belém, com carros estacionados na frente"
              fill
              preload
              sizes="100vw"
              className="object-cover object-[70%_40%]"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-noite via-noite/85 to-noite/30 md:bg-gradient-to-r md:from-noite md:via-noite/85 md:via-45% md:to-noite/20" aria-hidden="true" />
          <div className="wrap relative py-14 md:py-20">
            <div className="capa-texto">
            <div className="entrada max-w-3xl">
              <Titulo as="h1" className="font-display font-bold uppercase text-balance" style={{ fontSize: "clamp(2.9rem, 1.2rem + 5.4vw, 6.4rem)", lineHeight: 0.94 }}>
                Funilaria e pintura para o seu carro voltar <span className="text-ouro">inteiro.</span>
              </Titulo>
              <p className="lead mt-7 max-w-xl">
                Desde {oficina.desde}. Batida, risco ou amassado, para particulares e clientes de diversas seguradoras, com parcelamento no cartão.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a href={contato.link} className="botao-ouro">
                  <IconeWhatsApp className="size-6" />
                  {contato.rotulo}
                </a>
                <a href={oficina.rotas} className="botao-linha text-marfim" {...externo}>
                  Como chegar
                  <Seta />
                </a>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* Faixa de serviços que corre com a rolagem */}
        <div data-faixa className="overflow-hidden border-y border-ouro/40 bg-noite-2 py-5 text-ouro" aria-hidden="true">
          <div data-faixa-trilho className="flex w-max will-change-transform">
            {[0, 1].map((copia) => (
              <ul key={copia} className="flex shrink-0 items-center">
                {[...faixa, ...faixa].map(([icone, nome], i) => (
                  <li key={i} className="flex items-center gap-5 pr-10 font-display text-3xl font-bold text-marfim uppercase sm:text-4xl">
                    <Icone nome={icone} className="faixa-icone size-8 text-ouro sm:size-9" espessura={2} />
                    {nome}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Serviços */}
        <section id="servicos" className="relative py-24 sm:py-32">
          <div className="wrap">
            <div className="max-w-4xl">
              <p className="sobretitulo">Nossos serviços</p>
              <Titulo className="titulo mt-5">
                Do risco à batida forte, <span className="destaque">tudo na mesma oficina.</span>
              </Titulo>
              <p className="lead mt-6 max-w-2xl">
                Funilaria, tinta preparada aqui, pintura em cabine e acabamento. Seu carro não passa de mão em mão.
              </p>
            </div>
            <ul data-vivo className="mt-14 grid gap-6 md:grid-cols-3">
              {servicos.map((s) => (
                <CartaoOficina key={s.titulo} cartao={s}>
                  <a href={linkWhats(`Olá! Quero um orçamento de ${s.titulo.toLowerCase()} para o meu carro.`)} className="link-acao mt-auto pt-5 text-ouro">
                    Orçar este serviço
                    <Seta />
                  </a>
                </CartaoOficina>
              ))}
            </ul>
          </div>
        </section>

        {/* Diferenciais: estrutura da oficina (sem botão de orçamento) */}
        <section id="diferenciais" className="bg-marfim-2 py-24 sm:py-32">
          <div className="wrap">
            <div className="max-w-4xl">
              <p className="sobretitulo">Nossos diferenciais</p>
              <Titulo className="titulo mt-5">
                Estrutura própria, <span className="destaque">dentro da oficina.</span>
              </Titulo>
              <p className="lead mt-6 max-w-2xl">
                A tinta é preparada aqui e o carro é pintado em cabine fechada, sem sair da Belém.
              </p>
            </div>
            <ul data-vivo className="mt-14 grid gap-6 md:grid-cols-2">
              {diferenciais.map((d) => (
                <CartaoOficina key={d.titulo} cartao={d} largo />
              ))}
            </ul>
          </div>
        </section>

        {/* Veículos */}
        <section id="veiculos" className="escuro relative overflow-clip bg-noite py-24 text-marfim sm:py-32">
          <div className="wrap">
            <div>
              <p className="sobretitulo">Trabalhos entregues</p>
              <Titulo className="titulo mt-5 max-w-4xl">
                Veículos que fizeram reparos na <span className="destaque">oficina Belém.</span>
              </Titulo>
              <a href={contato.link} className="botao-ouro mt-8">
                <IconeWhatsApp className="size-6" />
                Quero o meu assim
              </a>
            </div>
          </div>
          <div data-arrastar className="rolagem vitrine mt-6 py-8" tabIndex={0} aria-label="Fotos de veículos reparados">
            <div className="rolagem-trilho">
              {[0, 1].map((copia) => (
                <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
                  {veiculos.map((src, i) => (
                    <li key={src} className="mr-5 w-[72vw] shrink-0 sm:w-[44vw] lg:w-[22rem]">
                      <div className="moldura aspect-[3/4] rounded-lg">
                        <Image
                          src={src}
                          alt={copia === 1 ? "" : `Veículo reparado na Funilaria Belém, foto ${i + 1}`}
                          fill
                          sizes="(min-width: 1024px) 352px, (min-width: 640px) 44vw, 72vw"
                          className="object-cover"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* Avaliações: nota à esquerda, comentários em carrossel vertical à direita */}
        <section id="avaliacoes" className="relative overflow-clip bg-marfim-2 py-24 sm:py-32">
          <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="sobretitulo">Avaliações no Google</p>
              <Titulo className="titulo mt-5">
                Quem conhece, <span className="destaque">recomenda <span className="whitespace-nowrap">a Oficina Belém.</span></span>
              </Titulo>
              <div className="mt-10 flex items-center gap-6">
                <p className="font-display text-8xl leading-none font-bold sm:text-9xl">{oficina.notaGoogle}</p>
                <div>
                  <span role="img" aria-label={`Nota ${oficina.notaGoogle} de 5`}>
                    <Estrelas className="h-6 text-ouro-escuro" />
                  </span>
                  <p className="mt-2 flex items-center gap-2 font-rotulo text-lg font-semibold uppercase tracking-[0.06em]">
                    <IconeGoogle className="size-5" />
                    {oficina.totalAvaliacoes} avaliações
                  </p>
                  <a href={oficina.google} className="link-acao text-ouro-escuro" {...externo}>
                    Ver no Google
                    <Seta />
                  </a>
                </div>
              </div>
            </div>
            {avaliacoes.length > 0 && (
              <div role="region" aria-label="Comentários de clientes no Google" className="carrossel-v lg:col-span-7">
                {/* Celular: uma coluna com todos os comentários. */}
                <ColunaAvaliacoes itens={avaliacoes} className="sm:hidden" />
                {/* Computador: duas colunas, uma sobe e a outra desce. */}
                <div className="hidden gap-5 sm:grid sm:grid-cols-2">
                  {colunas.map((coluna, n) => (
                    <ColunaAvaliacoes key={n} itens={coluna} inverso={n === 1} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* A oficina */}
        <section id="oficina" className="relative overflow-clip py-24 sm:py-32">
          <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div>
                <p className="sobretitulo">A oficina</p>
                <Titulo className="titulo mt-5">
                  Cuidando de carros em Rio Claro <span className="destaque">desde {oficina.desde}.</span>
                </Titulo>
              </div>
              <p className="lead mt-8">
                A Funilaria e Pintura Belém fica na Bela Vista e reúne funilaria, preparação de tinta, pintura e acabamento no mesmo endereço. Seu carro não precisa passar por várias oficinas até ficar pronto.
              </p>
              <p className="lead mt-4">
                Atendemos particulares e clientes de seguradoras, e você sabe o que vai ser feito no seu carro em cada etapa.
              </p>
              <ul data-vivo className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {estrutura.map(([icone, nome, texto]) => (
                  <li key={nome} className="item flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-md bg-noite text-ouro">
                      <Icone nome={icone} className="size-7" espessura={1.8} />
                    </span>
                    <span>
                      <strong className="block font-display text-xl font-bold uppercase">{nome}</strong>
                      <span className="mt-1 block leading-relaxed text-suave">{texto}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:flex-col">
              <p className="sobretitulo">Como funciona</p>
              <ol data-trilha className="trilha mt-8 lg:flex lg:flex-1 lg:flex-col lg:justify-between">
                {etapas.map(([nome, texto], i) => (
                  <li key={nome} className="etapa relative flex gap-6 pb-12 last:pb-0 lg:pb-0">
                    <span className="etapa-num relative z-10 grid size-12 shrink-0 place-items-center rounded-full border-2 border-ouro-escuro bg-noite font-display text-xl font-bold text-ouro">
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-display text-[1.9rem] leading-tight font-bold uppercase">{nome}</h3>
                      <p className="mt-2 leading-relaxed text-suave">{texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Seguro */}
        <section id="seguro" className="escuro relative overflow-clip bg-noite-2 py-20 text-marfim sm:py-28">
          <div className="wrap flex flex-col items-center text-center">
            <div data-vivo>
              <Icone nome="escudo" className="size-20 text-ouro sm:size-24" espessura={1.4} />
            </div>
            <div className="mt-6 flex flex-col items-center">
              <p className="sobretitulo sem-traco">Seguradoras</p>
              <Titulo className="titulo mt-5 max-w-4xl" style={{ fontSize: "clamp(2.2rem, 1.4rem + 2.6vw, 3.8rem)" }}>
                Tem seguro? <span className="destaque">Somos referenciados,</span> atendendo diversas seguradoras.
              </Titulo>
              <p className="lead mt-5">Cuidamos do reparo do sinistro do começo à entrega.</p>
              <a
                href={linkWhats("Olá! Tenho seguro e quero fazer o reparo do meu carro na Belém.")}
                className="botao-ouro mt-9 min-h-16 w-full px-6 text-base whitespace-nowrap sm:w-auto sm:px-9 sm:text-xl"
              >
                <IconeWhatsApp className="size-7" />
                Falar sobre o meu sinistro
              </a>
            </div>
          </div>
        </section>

        {/* Perguntas */}
        <section id="perguntas" className="py-24 sm:py-32">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="sobretitulo">Dúvidas</p>
              <Titulo className="titulo mt-5">
                Perguntas <span className="destaque">frequentes.</span>
              </Titulo>
              <p className="lead mt-6 max-w-md">Não achou a sua? Mande no WhatsApp que a gente responde.</p>
              <a href={linkWhats("Olá! Tenho uma dúvida sobre o meu carro.")} className="link-acao mt-4 text-ouro-escuro">
                Perguntar no WhatsApp
                <Seta />
              </a>
            </div>
            <div className="border-t-2 border-noite lg:col-span-7">
              {perguntas.map(([p, r], i) => (
                <details key={p} className="pergunta border-b border-linha" open={i === 0}>
                  <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl font-bold uppercase sm:text-2xl">
                    {p}
                    <span className="pergunta-mais grid size-10 shrink-0 place-items-center rounded-md bg-noite text-ouro">
                      <Icone nome="mais" className="size-5" espessura={2.2} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-suave">{r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="bg-marfim-2 py-24 sm:py-32">
          <div className="wrap">
            <div>
              <p data-vivo className="sobretitulo sem-traco">
                <Icone nome="pino" className="size-[1.35em]" espessura={2.2} />
                Onde estamos
              </p>
              <Titulo className="titulo mt-5">
                Na Bela Vista, <span className="destaque">em Rio Claro.</span>
              </Titulo>
            </div>
            <dl className="mt-14 grid gap-x-10 gap-y-10 border-y border-linha py-10 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="campo">Endereço</dt>
                <dd className="text-lg">
                  {oficina.endereco}
                  <br />
                  {oficina.cidade} · CEP {oficina.cep}
                </dd>
                <dd className="mt-2">
                  <a href={oficina.rotas} className="link-acao text-ouro-escuro" {...externo}>
                    Traçar rota <Seta />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="campo">Horário</dt>
                {oficina.horario.map((h) => (
                  <dd key={h.dias} className="mb-2 last:mb-0">
                    <span className="block font-semibold">{h.dias}</span>
                    <span className="text-suave">{h.horas}</span>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="campo">WhatsApp</dt>
                <dd>
                  <a href={contato.link} className="inline-flex min-h-11 items-center gap-2.5 text-lg font-medium">
                    <IconeWhatsApp className="size-5 text-whats" />
                    <span className="traco">{oficina.whatsappExibicao}</span>
                  </a>
                </dd>
                <dt className="campo mt-5">Telefone fixo</dt>
                {oficina.telefones.map((t) => (
                  <dd key={t.link}>
                    <a href={t.link} className="inline-flex min-h-11 items-center gap-2.5 text-lg font-medium">
                      <Icone nome="telefone" className="size-5 text-ouro-escuro" espessura={1.9} />
                      <span className="traco">{t.exibicao}</span>
                    </a>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="campo">E-mail</dt>
                <dd>
                  <a href={`mailto:${oficina.email}`} className="inline-flex min-h-11 items-center gap-2.5 break-all">
                    <Icone nome="email" className="size-5 shrink-0 text-ouro-escuro" espessura={1.9} />
                    <span className="traco">{oficina.email}</span>
                  </a>
                </dd>
                <dt className="campo mt-5">Redes sociais</dt>
                <dd className="flex gap-6">
                  <a href={oficina.facebook} className="inline-flex min-h-11 items-center gap-2" {...externo}>
                    <IconeFacebook className="size-5" />
                    <span className="traco">Facebook</span>
                  </a>
                  {oficina.instagram && (
                    <a href={oficina.instagram} className="inline-flex min-h-11 items-center gap-2" {...externo}>
                      <IconeInstagram className="size-5" />
                      <span className="traco">Instagram</span>
                    </a>
                  )}
                </dd>
              </div>
            </dl>
            <div className="relative mt-10 aspect-[5/3] overflow-hidden rounded-lg border border-linha">
              <iframe
                src={oficina.mapa}
                title="Mapa com a localização da Funilaria Belém"
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="escuro relative overflow-clip bg-noite pt-24 pb-24 text-marfim sm:pt-32 sm:pb-0">
        <div className="wrap text-center">
          <p className="sobretitulo">Orçamento</p>
          <Titulo className="mt-5 font-display font-bold uppercase text-balance" style={{ fontSize: "clamp(3rem, 1.4rem + 5vw, 6.5rem)", lineHeight: 0.95 }}>
            Bateu ou riscou <span className="text-ouro">o carro?</span>
          </Titulo>
          <p className="lead mx-auto mt-6 max-w-lg">Fale com a gente e traga o carro para uma avaliação.</p>
          <a href={contato.link} className="botao-ouro mt-10">
            <IconeWhatsApp className="size-6" />
            {contato.rotulo}
          </a>
        </div>
        <div className="wrap mt-24">
          <div className="flex flex-col items-center gap-10 border-t border-white/10 pt-14 pb-12 text-center">
            <Marca rodape />
            {/* Ano fixo: atualizar a cada ano. */}
            <p className="w-full border-t border-white/10 pt-7 text-sm leading-relaxed text-marfim/60 sm:w-4/5">
              © 2026 Funilaria e Pintura Belém · Rio Claro, SP · Todos os direitos reservados. Proibida a reprodução sem autorização.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp fixo: barra no celular, botão redondo no computador (Movimento.tsx mostra depois da capa). */}
      <div data-fixo className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-noite px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:hidden">
        <a href={contato.link} className="botao-ouro min-h-12 w-full">
          <IconeWhatsApp className="size-5" />
          {contato.rotulo}
        </a>
      </div>
      <a
        data-fixo
        href={contato.link}
        aria-label={contato.rotulo}
        className="fixed right-6 bottom-6 z-30 hidden size-16 place-items-center rounded-full bg-whats text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/.45)] transition-transform hover:scale-105 sm:grid"
      >
        <IconeWhatsApp className="size-8" />
      </a>
    </>
  );
}
