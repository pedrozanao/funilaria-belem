import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Flutuante, Icone, type NomeIcone } from "@/components/Icone";
import Movimento from "@/components/Movimento";
import { avaliacoes, contatoPrincipal as contato, oficina } from "@/data/oficina";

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
  ["martelo", "Funilaria com solda MIG", "Recuperação e união da chapa com controle de calor."],
  ["escudo", "Atendimento a seguro", "Somos oficina referenciada e cuidamos do reparo do sinistro."],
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
const fotosOficina = fotosDe("oficina");

const servicos = [
  {
    titulo: "Funilaria",
    foto: "/fotos/servicos/funilaria.jpg",
    alt: "Dois carros antigos em fase de restauração da lataria",
    texto: "Recuperação da lataria, de pequenos amassados a danos de batida, com solda MIG.",
  },
  {
    titulo: "Pintura em 2 cabines",
    foto: "/fotos/servicos/pintura.jpg",
    alt: "Carro dentro de uma cabine de pintura iluminada",
    texto: "Retoques e pintura completa em ambiente protegido da poeira, com acabamento em verniz.",
  },
  {
    titulo: "Polimento com cristalização",
    foto: "/fotos/servicos/polimento.jpg",
    alt: "Detalhe de porta de carro com pintura polida e reflexiva",
    texto: "Devolve o brilho, reduz riscos superficiais e protege a pintura por mais tempo.",
  },
  {
    titulo: "Laboratório de tintas",
    // A primeira foto de public/fotos/laboratorio substitui a imagem provisória.
    foto: fotosDe("laboratorio")[0]?.src ?? "/fotos/servicos/laboratorio.jpg",
    alt: "Potes de tinta em uma bancada de preparação",
    texto: "A cor do seu carro é preparada e conferida na própria oficina, antes de ir para a cabine.",
  },
];

const etapas = [
  ["Avaliação", "Olhamos o dano no carro e explicamos o que precisa ser feito."],
  ["Orçamento", "Você recebe o valor antes de o serviço começar. Com seguro, tratamos do sinistro."],
  ["Reparo e pintura", "Funilaria e pintura em cabine, dentro da própria oficina."],
  ["Entrega", "Conferimos o acabamento com você na hora de buscar o carro."],
];

const numeros = [
  [String(oficina.desde), "Ano de fundação"],
  [oficina.notaGoogle, "Nota no Google"],
  ["2", "Cabines de pintura"],
];

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

function Seta() {
  return <Icone nome="seta" className="size-4" espessura={1.4} />;
}

function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Icone nome="louro" className={"size-8 " + (claro ? "text-ouro" : "text-ouro-escuro")} espessura={1} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] tracking-[0.04em]">Belém</span>
        <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.32em] opacity-70">Funilaria &amp; Pintura</span>
      </span>
    </span>
  );
}

function Estrelas({ className = "" }: { className?: string }) {
  return (
    <span className={"flex gap-1.5 " + className} role="img" aria-label={`Nota ${oficina.notaGoogle} de 5 estrelas`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icone key={i} nome="estrela" className="size-5 fill-current" espessura={0} />
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Movimento />
      <a href="#topo" className="pular">Pular para o conteúdo</a>

      <header className="escuro fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-noite text-marfim">
        <div className="wrap flex h-19 items-center justify-between gap-6">
          <a href="#topo" aria-label="Funilaria e Pintura Belém, início" className="flex min-h-11 items-center">
            <Marca claro />
          </a>
          <nav aria-label="Principal" className="hidden gap-9 lg:flex">
            {menu.map(([nome, href]) => (
              <a key={href} href={href} className="traco text-sm text-marfim/75 transition-colors hover:text-marfim">
                {nome}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={contato.link} className="botao-linha hidden min-h-11 px-5 text-sm text-ouro sm:inline-flex">
              {contato.curto}
            </a>
            <details data-menu className="group lg:hidden">
              <summary
                aria-label="Abrir menu"
                className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/25 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex w-4 flex-col gap-1.5">
                  <span className="h-px bg-current transition group-open:translate-y-[3.5px] group-open:rotate-45" />
                  <span className="h-px bg-current transition group-open:-translate-y-[3.5px] group-open:-rotate-45" />
                </span>
              </summary>
              <nav aria-label="Menu" className="fixed inset-x-0 top-19 bottom-0 overflow-y-auto bg-noite px-6 pt-6 pb-10">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {menu.map(([nome, href]) => (
                    <li key={href}>
                      <a href={href} className="flex min-h-16 items-center justify-between font-display text-3xl">
                        {nome}
                        <Seta />
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={contato.link} className="botao-ouro mt-8 w-full">
                  {contato.rotulo}
                </a>
                <p className="mt-8 text-sm text-marfim/60">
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
        {/* Capa */}
        <section className="escuro relative isolate overflow-hidden bg-noite pt-19 text-marfim">
          <Flutuante nome="pistola" velocidade={0.22} tamanho={92} className="right-[2%] bottom-[9%] hidden text-ouro/70 xl:block" />
          <Flutuante nome="gota" velocidade={0.38} tamanho={64} className="bottom-[14%] left-[3%] hidden text-ouro/60 md:block" />
          <Flutuante nome="brilho" velocidade={-0.18} tamanho={76} className="top-[14%] right-[3%] hidden text-ouro/60 xl:block" />
          <div className="wrap grid min-h-[calc(100svh-4.75rem)] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
            <div className="entrada lg:col-span-7">
              <p className="sobretitulo">Rio Claro · desde {oficina.desde}</p>
              <h1
                className="mt-7 font-display font-normal text-balance"
                style={{ fontSize: "clamp(2.9rem, 1.4rem + 5vw, 6rem)", lineHeight: 1, letterSpacing: "-0.015em" }}
              >
                Funilaria e pintura para o seu carro voltar <em className="text-ouro">inteiro.</em>
              </h1>
              <p className="lead mt-8 max-w-xl">
                Batida, risco ou amassado, para particulares e clientes de diversas seguradoras, com parcelamento no cartão.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <a href={contato.link} className="botao-ouro">
                  {contato.rotulo}
                  <Seta />
                </a>
                <a href={oficina.rotas} className="botao-linha text-marfim" {...externo}>
                  Como chegar
                </a>
              </div>
              <dl className="mt-14 grid max-w-xl grid-cols-3 border-t border-white/15">
                {numeros.map(([n, rotulo]) => (
                  <div key={rotulo} className="flex flex-col border-white/15 pt-5 pr-3 [&+div]:border-l [&+div]:pl-5">
                    <dt className="order-2 mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-marfim/60 sm:text-[0.7rem] sm:tracking-[0.2em]">{rotulo}</dt>
                    <dd className="font-display text-4xl text-ouro sm:text-5xl">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative lg:col-span-5">
              <div className="border border-ouro/30 p-3 sm:p-4">
              <div className="moldura foto-entra relative aspect-[4/5] max-h-[68svh] w-full">
                {/* Ampliada a partir do topo para cortar o gramado da frente. */}
                <div className="absolute inset-0 origin-[62%_8%] scale-[1.36]">
                  <Image
                    src="/fotos/fachada.jpg"
                    alt="Fachada da Funilaria e Pintura Belém, com veículos estacionados na frente"
                    fill
                    preload
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-[64%_50%]"
                  />
                </div>
              </div>
              </div>
              <p className="absolute -bottom-2 left-6 bg-noite px-3 text-[0.7rem] uppercase tracking-[0.28em] text-ouro sm:-bottom-4">
                Bela Vista · Rio Claro
              </p>
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="relative overflow-hidden py-24 sm:py-32">
          <Flutuante nome="chave" velocidade={0.2} tamanho={84} className="top-20 right-[6%] hidden text-ouro-escuro/70 lg:block" />
          <div className="wrap">
            <div data-revela className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="sobretitulo">Nossos serviços</p>
                <h2 className="titulo mt-6">
                  Do risco à batida forte, <em>tudo na mesma oficina.</em>
                </h2>
              </div>
              <p className="lead lg:col-span-4 lg:col-start-9">
                Funilaria, tinta preparada aqui, pintura em cabine e acabamento. Seu carro não passa de mão em mão.
              </p>
            </div>
            <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {servicos.map((s, i) => (
                <li key={s.titulo} className="cartao">
                  <div className="moldura aspect-[4/5] bg-marfim-2">
                    <Image src={s.foto} alt={s.alt} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <div className="mt-6 flex items-baseline gap-4 border-t border-linha pt-5">
                    <span className="font-display text-lg text-ouro-escuro italic">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[1.65rem] leading-tight">{s.titulo}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-suave">{s.texto}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Veículos */}
        <section id="veiculos" className="escuro relative overflow-hidden bg-noite py-24 text-marfim sm:py-32">
          <Flutuante nome="carro" velocidade={0.25} tamanho={88} className="top-16 right-[8%] hidden text-ouro/60 md:block" />
          <div className="wrap">
            <div data-revela>
              <p className="sobretitulo">Trabalhos entregues</p>
              <h2 className="titulo mt-6 max-w-3xl">
                Veículos que fizeram reparos na <em>oficina Belém.</em>
              </h2>
            </div>
          </div>
          <div className="rolagem mt-14" tabIndex={0} aria-label="Fotos de veículos reparados">
            <div className="rolagem-trilho">
              {[0, 1].map((copia) => (
                <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
                  {veiculos.map((src, i) => (
                    <li key={src} className="mr-5 w-[72vw] shrink-0 sm:w-[44vw] lg:w-[22rem]">
                      <div className="moldura aspect-[3/4]">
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

        {/* Avaliações */}
        <section id="avaliacoes" className="relative overflow-hidden bg-marfim-2 py-24 text-center sm:py-32">
          <Flutuante nome="brilho" velocidade={0.3} tamanho={70} className="top-[18%] left-[10%] hidden text-ouro-escuro/70 md:block" />
          <Flutuante nome="estrela" velocidade={-0.2} tamanho={56} className="right-[12%] bottom-[20%] hidden text-ouro-escuro/70 md:block" />
          <div className="wrap">
            <div data-revela className="flex flex-col items-center">
              <p className="sobretitulo">Avaliações no Google</p>
              <p className="mt-8 font-display leading-none" style={{ fontSize: "clamp(6rem, 4rem + 9vw, 11rem)" }}>
                {oficina.notaGoogle}
              </p>
              <Estrelas className="mt-4 text-ouro-escuro" />
              <p className="lead mt-6 max-w-md">Nota média dada por clientes no perfil da oficina no Google.</p>
            </div>
            {avaliacoes.length > 0 && (
              <div className="rolagem mt-14 text-left" tabIndex={0} aria-label="Comentários de clientes">
                <div className="rolagem-trilho [animation-duration:55s]">
                  {[0, 1].map((copia) => (
                    <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
                      {avaliacoes.map((a) => (
                        <li key={a.nome + a.texto} className="mr-5 flex w-[80vw] shrink-0 flex-col justify-between gap-8 border border-linha bg-marfim p-8 sm:w-[24rem]">
                          <p className="font-display text-xl leading-snug italic">“{a.texto}”</p>
                          <p className="text-xs uppercase tracking-[0.24em] text-ouro-escuro">{a.nome}</p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            )}
            <a href={oficina.google} className="botao-noite mt-10" {...externo}>
              Ver avaliações no Google
              <Seta />
            </a>
          </div>
        </section>

        {/* A oficina */}
        <section id="oficina" className="relative overflow-hidden py-24 sm:py-32">
          <Flutuante nome="louro" velocidade={0.16} tamanho={90} className="top-24 right-[4%] hidden text-ouro-escuro/60 xl:block" />
          <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div data-revela>
                <p className="sobretitulo">A oficina</p>
                <h2 className="titulo mt-6">
                  Cuidando de carros em Rio Claro <em>desde {oficina.desde}.</em>
                </h2>
              </div>
              <p className="lead mt-8">
                A Funilaria e Pintura Belém fica na Bela Vista e reúne funilaria, preparação de tinta, pintura e acabamento no mesmo endereço. Seu carro não precisa passar por várias oficinas até ficar pronto.
              </p>
              <p className="lead mt-4">
                Atendemos particulares e clientes de seguradoras, e você sabe o que vai ser feito no seu carro em cada etapa.
              </p>
              <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {estrutura.map(([icone, nome, texto]) => (
                  <li key={nome} className="border-t border-linha pt-5">
                    <Icone nome={icone} className="size-7 text-ouro-escuro" espessura={1.1} />
                    <strong className="mt-4 block font-display text-xl font-normal">{nome}</strong>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-suave">{texto}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="sobretitulo">Como funciona</p>
              <ol data-trilha className="trilha mt-8">
                {etapas.map(([nome, texto], i) => (
                  <li key={nome} className="etapa relative flex gap-7 pb-12 last:pb-0">
                    <span className="etapa-num relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-ouro-escuro bg-noite font-display text-lg text-ouro">
                      {i + 1}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-display text-[1.75rem] leading-tight">{nome}</h3>
                      <p className="mt-2 leading-relaxed text-suave">{texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {fotosOficina.length > 0 && (
            <ul className="wrap mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {fotosOficina.map((f) => (
                <li key={f.src} className="moldura aspect-[4/3]">
                  <Image src={f.src} alt="Interior da Funilaria Belém" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Seguro */}
        <section id="seguro" className="escuro relative overflow-hidden bg-noite-2 py-24 text-center text-marfim sm:py-32">
          <Flutuante nome="escudo" velocidade={0.28} tamanho={110} className="top-[16%] left-[8%] hidden text-ouro/60 md:block" />
          <Flutuante nome="chave" velocidade={-0.22} tamanho={64} className="right-[9%] bottom-[18%] hidden text-ouro/50 md:block" />
          <div className="wrap" data-revela>
            <p className="sobretitulo">Seguradoras</p>
            <h2 className="titulo mx-auto mt-6 max-w-4xl">
              Tem seguro? <em>Somos referenciados,</em> atendendo diversas seguradoras.
            </h2>
            <p className="lead mx-auto mt-6 max-w-xl">Cuidamos do reparo do sinistro do começo à entrega.</p>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="py-24 sm:py-32">
          <div className="wrap">
            <div data-revela>
              <p className="sobretitulo">Onde estamos</p>
              <h2 className="titulo mt-6">
                Na Bela Vista, <em>em Rio Claro.</em>
              </h2>
            </div>
            <div className="mt-14 grid gap-10 lg:grid-cols-12">
              <dl className="divide-y divide-linha border-y border-linha lg:col-span-5 [&>div]:py-6">
                <div>
                  <dt className="campo">Endereço</dt>
                  <dd className="text-lg">
                    {oficina.endereco}
                    <br />
                    {oficina.cidade} · CEP {oficina.cep}
                  </dd>
                  <dd className="mt-3">
                    <a href={oficina.rotas} className="traco inline-flex min-h-11 items-center gap-2 font-medium text-ouro-escuro" {...externo}>
                      Traçar rota <Seta />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="campo">Horário</dt>
                  {oficina.horario.map((h) => (
                    <dd key={h.dias} className="mb-2 last:mb-0">
                      <span className="block font-medium">{h.dias}</span>
                      <span className="text-suave">{h.horas}</span>
                    </dd>
                  ))}
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="campo">WhatsApp</dt>
                    <dd>
                      <a href={contato.link} className="traco inline-flex min-h-11 items-center text-lg">
                        {oficina.whatsappExibicao}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="campo">Telefone fixo</dt>
                    {oficina.telefones.map((t) => (
                      <dd key={t.link}>
                        <a href={t.link} className="traco inline-flex min-h-11 items-center text-lg">
                          {t.exibicao}
                        </a>
                      </dd>
                    ))}
                  </div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="campo">E-mail</dt>
                    <dd>
                      <a href={`mailto:${oficina.email}`} className="traco inline-flex min-h-11 items-center break-all">
                        {oficina.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="campo">Redes sociais</dt>
                    <dd className="flex gap-6">
                      <a href={oficina.facebook} className="traco inline-flex min-h-11 items-center" {...externo}>
                        Facebook
                      </a>
                      {oficina.instagram && (
                        <a href={oficina.instagram} className="traco inline-flex min-h-11 items-center" {...externo}>
                          Instagram
                        </a>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
              <div className="relative min-h-[26rem] border border-ouro-escuro/30 p-3 lg:col-span-7">
                <iframe
                  src={oficina.mapa}
                  title="Mapa com a localização da Funilaria Belém"
                  loading="lazy"
                  className="relative h-full min-h-[26rem] w-full border-0 grayscale-[35%]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="escuro relative overflow-hidden bg-noite pt-24 pb-20 text-marfim sm:pt-32 sm:pb-0">
        <Flutuante nome="pistola" velocidade={0.24} tamanho={84} className="top-20 right-[10%] hidden text-ouro/50 md:block" />
        <Flutuante nome="gota" velocidade={-0.2} tamanho={58} className="top-40 left-[8%] hidden text-ouro/50 md:block" />
        <div className="wrap text-center" data-revela>
          <p className="sobretitulo">Orçamento</p>
          <h2 className="mt-6 font-display text-balance" style={{ fontSize: "clamp(2.8rem, 1.6rem + 4vw, 5.5rem)", lineHeight: 1 }}>
            Bateu ou riscou <em className="text-ouro">o carro?</em>
          </h2>
          <p className="lead mx-auto mt-6 max-w-lg">Fale com a gente e traga o carro para uma avaliação.</p>
          <a href={contato.link} className="botao-ouro mt-10">
            {contato.rotulo}
            <Seta />
          </a>
        </div>
        <div className="wrap mt-24"><div className="grid gap-10 border-t border-white/10 py-12 text-sm text-marfim/65 sm:grid-cols-3">
          <div className="text-marfim">
            <Marca claro />
          </div>
          <p>
            {oficina.endereco}
            <br />
            {oficina.cidade}
          </p>
          <div className="sm:text-right">
            <p>
              <a href={contato.link} className="traco">WhatsApp {oficina.whatsappExibicao}</a>
            </p>
            <details className="mt-3 text-xs text-marfim/55">
              <summary className="cursor-pointer">Créditos das fotos</summary>
              <p className="mt-2 sm:ml-auto sm:max-w-xs">
                Imagens dos serviços via Wikimedia Commons:{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:BodyworkPaintjob(before-after).jpg">Dietmar Becker (CC0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:Michael_Mroczek_2017_(Unsplash).jpg">Michael Mroczek (CC0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:Orange_Peel_Effect.jpg">Stephen Nesbit (CC BY-SA 2.0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:001-_PINTURAS_TITANLUX_-_ESMALTE_BRILLANTE.jpg">RAQUIJO (CC BY-SA 4.0)</a>.
              </p>
            </details>
          </div>
        </div></div>
      </footer>

      {/* Barra do celular: aparece depois da capa (Movimento.tsx liga data-barra). */}
      <div data-barra className="barra fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-noite/95 px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <a href={contato.link} className="botao-ouro min-h-12 w-full">
          {contato.rotulo}
          <Seta />
        </a>
      </div>
    </>
  );
}
