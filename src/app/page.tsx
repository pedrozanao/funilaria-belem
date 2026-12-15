import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { avaliacoes, contatoPrincipal as contato, oficina } from "@/data/oficina";

const menu = [
  ["Serviços", "#servicos"],
  ["Veículos", "#veiculos"],
  ["Avaliações", "#avaliacoes"],
  ["A oficina", "#oficina"],
  ["Onde estamos", "#contato"],
];

const estrutura = [
  ["2 cabines de pintura", "Retoques e pintura completa em ambiente fechado, protegido da poeira."],
  ["Laboratório de tintas", "A cor do seu carro é preparada e conferida aqui na oficina."],
  ["Funilaria com solda MIG", "Recuperação e união da chapa com controle de calor."],
  ["Atendimento a seguro", "Somos oficina referenciada e cuidamos do reparo do sinistro."],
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

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-noite/95 text-white">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <a href="#topo" className="flex min-h-11 flex-col justify-center leading-none">
            <span className="font-display text-base font-bold sm:text-xl">
              Funilaria <span className="text-ouro">&amp;</span> Pintura
            </span>
            <span className="mt-1 font-display text-3xl font-extrabold tracking-[0.12em] text-ouro sm:text-4xl">BELÉM</span>
          </a>
          <nav aria-label="Principal" className="hidden gap-7 lg:flex">
            {menu.map(([nome, href]) => (
              <a key={href} href={href} className="text-sm font-medium text-white/80 underline-offset-8 hover:text-white hover:underline">
                {nome}
              </a>
            ))}
          </nav>
          <a href={contato.link} className="botao-ouro min-h-11 px-4 text-sm">
            {contato.curto}
          </a>
        </div>
      </header>

      <main id="topo">
        <section className="relative isolate overflow-hidden bg-noite text-white md:flex md:min-h-[calc(100svh-5rem)] md:items-center">
          <div className="relative aspect-[3/2] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
            <Image src="/fotos/fachada.jpg" alt="Fachada da Funilaria e Pintura Belém, com veículos estacionados na frente" fill preload sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-noite to-transparent to-30% md:bg-gradient-to-r md:from-noite md:from-30% md:via-noite/80 md:via-55% md:to-noite/10 md:to-100%" />
          </div>
          <div className="wrap pt-4 pb-12 md:py-12">
            <div className="entrada max-w-3xl">
              <p className="font-display text-xl font-bold text-ouro sm:text-3xl">A sua Oficina em Rio Claro.</p>
              <h1 className="mt-4 font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-balance sm:text-7xl lg:text-[4.75rem]">
                Funilaria e pintura para o seu carro voltar <span className="text-ouro">inteiro.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-2xl sm:leading-relaxed">
                Desde {oficina.desde}. Batida, risco ou amassado, para particulares e clientes de diversas seguradoras, com parcelamento no cartão.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href={contato.link} className="botao-ouro min-h-16 px-8 text-lg">{contato.rotulo}</a>
                <a href={oficina.rotas} className="botao-linha min-h-16 px-8 text-lg" target="_blank" rel="noopener noreferrer">Como chegar</a>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="wrap py-20 sm:py-28">
          <p className="rotulo">Nossos serviços</p>
          <h2 className="h2 mt-3 max-w-2xl">Do risco à batida forte, tudo na mesma oficina.</h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((s) => (
              <li key={s.titulo} className="bloco overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.foto} alt={s.alt} fill sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 hover:scale-[1.03]" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold leading-snug">{s.titulo}</h3>
                  <p className="mt-2 text-suave">{s.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="veiculos" className="border-t border-linha bg-white py-20 sm:py-28">
          <div className="wrap">
            <h2 className="h2 mb-10 max-w-3xl">Veículos que fizeram reparos na oficina Belém.</h2>
            <div className="rolagem" tabIndex={0} aria-label="Fotos de veículos reparados">
              <div className="rolagem-trilho [animation-duration:60s]">
                {[0, 1].map((copia) => (
                  <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
                    {veiculos.map((src, i) => (
                      <li key={src} className="mr-4 w-[80cqw] shrink-0 sm:w-[calc((100cqw-1rem)/2)] lg:w-[calc((100cqw-3rem)/4)]">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                          <Image src={src} alt={`Veículo reparado na Funilaria Belém, foto ${i + 1}`} fill loading="eager" sizes="(min-width: 1024px) 272px, (min-width: 640px) 46vw, 80vw" className="object-cover" />
                        </div>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="border-t border-linha py-20 text-center sm:py-28">
          <div className="wrap">
            <p className="rotulo">Avaliações no Google</p>
            <p className="mt-4 font-display text-7xl font-extrabold leading-none">{oficina.notaGoogle}</p>
            <p className="mt-3 text-3xl tracking-widest text-ouro" role="img" aria-label={`${oficina.notaGoogle} de 5 estrelas`}>★★★★★</p>
            {avaliacoes.length > 0 && (
              <div className="rolagem mt-10 text-left" tabIndex={0} aria-label="Comentários de clientes">
                <div className="rolagem-trilho [animation-duration:50s]">
                  {[0, 1].map((copia) => (
                    <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
                      {avaliacoes.map((a) => (
                        <li key={a.nome + a.texto} className="mr-4 flex w-[85cqw] shrink-0 flex-col justify-between gap-6 rounded-2xl border border-linha bg-white p-6 sm:w-[22rem]">
                          <p>“{a.texto}”</p>
                          <p className="font-display font-bold">{a.nome}</p>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            )}
            <a href={oficina.google} className="botao-cheio mt-8" target="_blank" rel="noopener noreferrer">Ver avaliações no Google</a>
          </div>
        </section>

        <section id="oficina" className="border-y border-linha bg-white py-20 sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="rotulo">A oficina</p>
              <h2 className="h2 mt-3">Cuidando de carros em Rio Claro desde {oficina.desde}.</h2>
              <p className="mt-5 text-lg text-suave">
                A Funilaria e Pintura Belém fica na Bela Vista e reúne funilaria, preparação de tinta, pintura e acabamento no mesmo endereço. Seu carro não precisa passar por várias oficinas até ficar pronto.
              </p>
              <p className="mt-4 text-lg text-suave">
                Atendemos particulares e clientes de seguradoras, e você sabe o que vai ser feito no seu carro em cada etapa.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {estrutura.map(([nome, texto]) => (
                  <li key={nome} className="border-l-4 border-ouro pl-4">
                    <strong className="block font-display">{nome}</strong>
                    <span className="text-sm text-suave">{texto}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ol>
              {etapas.map(([nome, texto], i) => (
                <li key={nome} className="flex gap-6 border-t border-linha py-6 last:border-b">
                  <span className="font-display text-2xl font-bold text-marca">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{nome}</h3>
                    <p className="mt-1 text-suave">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {fotosOficina.length > 0 && (
            <ul className="wrap mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fotosOficina.map((f) => (
                <li key={f.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={f.src} alt="Interior da Funilaria Belém" fill sizes="(min-width: 1024px) 360px, 100vw" className="object-cover" />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="seguro" className="wrap py-20 sm:py-28">
          <div className="rounded-2xl bg-marca px-6 py-12 text-center text-white sm:p-16">
            <h2 className="h2">
              Tem seguro?
              <br />
              Somos referenciados, atendendo diversas seguradoras.
            </h2>
          </div>
        </section>

        <section id="contato" className="wrap pb-20 sm:pb-28">
          <p className="rotulo">Onde estamos</p>
          <h2 className="h2 mt-3">Na Bela Vista, em Rio Claro.</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <div className="bloco flex flex-col gap-6 p-6 sm:p-8">
              <dl className="divide-y divide-linha [&>div]:py-4 [&>div:first-child]:pt-0">
                <div>
                  <dt className="campo">Endereço</dt>
                  <dd>{oficina.endereco}<br />{oficina.cidade} · CEP {oficina.cep}</dd>
                </div>
                <div>
                  <dt className="campo">Horário</dt>
                  {oficina.horario.map((h) => (
                    <dd key={h.dias} className="mb-2 last:mb-0">
                      <strong className="block">{h.dias}</strong>
                      {h.horas}
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="campo">WhatsApp</dt>
                  <dd><a href={contato.link} className="valor">{oficina.whatsappExibicao}</a></dd>
                </div>
                <div>
                  <dt className="campo">Telefone fixo</dt>
                  {oficina.telefones.map((t) => (
                    <dd key={t.link}><a href={t.link} className="valor">{t.exibicao}</a></dd>
                  ))}
                </div>
                <div>
                  <dt className="campo">E-mail</dt>
                  <dd><a href={`mailto:${oficina.email}`} className="valor break-all">{oficina.email}</a></dd>
                </div>
                <div>
                  <dt className="campo">Redes sociais</dt>
                  <dd className="flex gap-6">
                    <a href={oficina.facebook} className="valor" target="_blank" rel="noopener noreferrer">Facebook</a>
                    {oficina.instagram && (
                      <a href={oficina.instagram} className="valor" target="_blank" rel="noopener noreferrer">Instagram</a>
                    )}
                  </dd>
                </div>
              </dl>
              <a href={oficina.rotas} className="botao-cheio mt-auto" target="_blank" rel="noopener noreferrer">Traçar rota</a>
            </div>
            <iframe
              src={oficina.mapa}
              title="Mapa com a localização da Funilaria Belém"
              loading="lazy"
              className="h-96 w-full rounded-2xl border border-linha lg:col-span-2 lg:h-full lg:min-h-[28rem]"
            />
          </div>
        </section>
      </main>

      <footer className="bg-noite pt-20 text-center text-white">
        <div className="wrap">
          <h2 className="h2">Bateu ou riscou o carro?</h2>
          <p className="mt-4 text-lg text-white/80">Fale com a gente e traga o carro para uma avaliação.</p>
          <a href={contato.link} className="botao-ouro mt-8">{contato.rotulo}</a>
          <div className="mt-16 border-t border-white/15 py-8">
            <p className="font-display font-bold">Funilaria e Pintura BELÉM · Rio Claro - SP</p>
            <details className="mt-3 text-xs text-white/60">
              <summary className="cursor-pointer">Créditos das fotos</summary>
              <p className="mt-2">
                Imagens dos serviços via Wikimedia Commons:{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:BodyworkPaintjob(before-after).jpg">Dietmar Becker (CC0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:Michael_Mroczek_2017_(Unsplash).jpg">Michael Mroczek (CC0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:Orange_Peel_Effect.jpg">Stephen Nesbit (CC BY-SA 2.0)</a>,{" "}
                <a className="underline" href="https://commons.wikimedia.org/wiki/File:001-_PINTURAS_TITANLUX_-_ESMALTE_BRILLANTE.jpg">RAQUIJO (CC BY-SA 4.0)</a>.
              </p>
            </details>
          </div>
        </div>
      </footer>
    </>
  );
}
