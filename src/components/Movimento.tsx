"use client";

import { useEffect } from "react";

// Movimento da página, sem bibliotecas:
// - faixa de serviços que corre e acelera/inverte com a rolagem (ícones giram junto);
// - ícones animados só quando estão na tela;
// - linha do tempo das etapas; barra/botão do WhatsApp; fechamento do menu no celular;
// - revelação dos blocos ao entrar e sair da tela.
export default function Movimento() {
  useEffect(() => {
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limpar: (() => void)[] = [];
    const ouvir = (alvo: EventTarget, ev: string, fn: EventListener, opt?: AddEventListenerOptions) => {
      alvo.addEventListener(ev, fn, opt);
      limpar.push(() => alvo.removeEventListener(ev, fn));
    };

    const menu = document.querySelector<HTMLDetailsElement>("details[data-menu]");
    if (menu) ouvir(menu, "click", (e) => {
      if ((e.target as HTMLElement).closest("a")) menu.open = false;
    });

    // WhatsApp fixo: aparece depois da capa e some quando o rodapé (com o mesmo botão) chega.
    const fixos = [...document.querySelectorAll<HTMLElement>("[data-fixo]")];
    const rodape = document.querySelector("footer");
    const atualizarFixos = () => {
      const fim = rodape ? rodape.getBoundingClientRect().top < innerHeight : false;
      const mostrar = scrollY > innerHeight * 0.75 && !fim;
      for (const f of fixos) f.classList.toggle("mostrar", mostrar);
    };
    atualizarFixos();
    ouvir(window, "scroll", atualizarFixos, { passive: true });

    // Revelação: blocos aparecem quando entram na tela e se desfazem quando saem (CSS em globals.css).
    // Só roda se o layout ligou "anima"; confirma com data-revela-pronto para a trava de segurança.
    const raiz = document.documentElement;
    if (raiz.classList.contains("anima")) {
      const blocos = [...document.querySelectorAll<HTMLElement>("[data-grupo], [data-revela]")];
      for (const b of blocos) {
        if (!b.hasAttribute("data-grupo")) continue;
        [...b.children].forEach((filho, n) => (filho as HTMLElement).style.setProperty("--ordem", String(Math.min(n, 6))));
      }
      const revela = new IntersectionObserver(
        (itens) => {
          for (const i of itens) {
            const el = i.target as HTMLElement;
            if (i.isIntersecting) el.dataset.estado = "dentro";
            else if (el.dataset.estado === "dentro") el.dataset.estado = "fora";
          }
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      blocos.forEach((b) => revela.observe(b));
      limpar.push(() => revela.disconnect());
      raiz.setAttribute("data-revela-pronto", "");
    }

    if (calmo) return () => limpar.forEach((f) => f());

    // Capa: a entrada (título palavra por palavra, texto e botões) toca de novo quando a pessoa volta para ela.
    // Estados: "inicio" (visível ao abrir), "fora" (saiu da tela) e "dentro" (voltou: o CSS reinicia a animação).
    const capa = document.querySelector<HTMLElement>(".entrada");
    if (capa) {
      const olhoCapa = new IntersectionObserver(
        ([i]) => {
          if (!capa.dataset.estado) capa.dataset.estado = i.isIntersecting ? "inicio" : "fora";
          else if (i.isIntersecting && capa.dataset.estado === "fora") capa.dataset.estado = "dentro";
          else if (!i.isIntersecting) capa.dataset.estado = "fora";
        },
        { rootMargin: "0px 0px -10% 0px" },
      );
      olhoCapa.observe(capa);
      limpar.push(() => olhoCapa.disconnect());
    }

    // Ícones animados: só rodam quando a área está na tela.
    const vivos = new IntersectionObserver((itens) => {
      for (const i of itens) i.target.classList.toggle("vivo", i.isIntersecting);
    });
    document.querySelectorAll("[data-vivo]").forEach((el) => vivos.observe(el));
    limpar.push(() => vivos.disconnect());

    const faixas = [...document.querySelectorAll<HTMLElement>("[data-faixa]")].map((el) => ({
      el,
      trilho: el.querySelector<HTMLElement>("[data-faixa-trilho]"),
      x: 0,
      sentido: el.dataset.faixa === "-1" ? -1 : 1,
      naTela: true,
    }));
    const olhoFaixa = new IntersectionObserver((itens) => {
      for (const i of itens) {
        const f = faixas.find((f) => f.el === i.target);
        if (f) f.naTela = i.isIntersecting;
      }
    });
    faixas.forEach((f) => olhoFaixa.observe(f.el));
    limpar.push(() => olhoFaixa.disconnect());

    // Carrossel de veículos: anda sozinho e também dá para arrastar com o mouse ou o dedo.
    // Se este código não rodar, o CSS continua animando o carrossel (só não arrasta).
    const carrosseis = [...document.querySelectorAll<HTMLElement>("[data-arrastar]")].flatMap((el) => {
      const trilho = el.querySelector<HTMLElement>(".rolagem-trilho");
      return trilho ? [{ el, trilho, x: 0, impulso: 0, arrastando: false, ultimoX: 0, ultimoMov: 0, naTela: true }] : [];
    });
    const olhoCarrossel = new IntersectionObserver((itens) => {
      for (const i of itens) {
        const c = carrosseis.find((c) => c.el === i.target);
        if (c) c.naTela = i.isIntersecting;
      }
    });
    for (const c of carrosseis) {
      olhoCarrossel.observe(c.el);
      c.el.setAttribute("data-js", "");
      ouvir(c.el, "pointerdown", (e) => {
        const ev = e as PointerEvent;
        if (ev.pointerType === "mouse" && ev.button !== 0) return;
        c.arrastando = true;
        c.ultimoX = ev.clientX;
        c.ultimoMov = performance.now();
        c.impulso = 0;
        c.el.setPointerCapture(ev.pointerId);
        c.el.classList.add("arrastando");
      });
      ouvir(c.el, "pointermove", (e) => {
        if (!c.arrastando) return;
        const ev = e as PointerEvent;
        const dx = ev.clientX - c.ultimoX;
        c.ultimoX = ev.clientX;
        c.x += dx;
        c.impulso = dx;
        c.ultimoMov = performance.now();
      });
      const soltar = () => {
        if (!c.arrastando) return;
        c.arrastando = false;
        // Se o dedo/mouse parou antes de soltar, não joga o carrossel.
        if (performance.now() - c.ultimoMov > 90) c.impulso = 0;
        c.el.classList.remove("arrastando");
      };
      ouvir(c.el, "pointerup", soltar);
      ouvir(c.el, "pointercancel", soltar);
      ouvir(c.el, "dragstart", (e) => e.preventDefault());
    }
    limpar.push(() => olhoCarrossel.disconnect());
    let tempoAnterior = performance.now();
    let quadroCarrossel = 0;
    const girar = (t: number) => {
      quadroCarrossel = requestAnimationFrame(girar);
      const dt = Math.min(t - tempoAnterior, 50) / 1000;
      tempoAnterior = t;
      for (const c of carrosseis) {
        if (!c.naTela) continue;
        const metade = c.trilho.scrollWidth / 2;
        if (!metade) continue;
        if (!c.arrastando) {
          // Depois de soltar, desliza mais um pouco e volta ao ritmo normal (uma volta a cada 84 s).
          c.x += c.impulso;
          c.impulso *= 0.94;
          if (Math.abs(c.impulso) < 0.1) c.impulso = 0;
          c.x -= (metade / 84) * dt;
        }
        while (c.x <= -metade) c.x += metade;
        while (c.x > 0) c.x -= metade;
        c.trilho.style.transform = "translate3d(" + c.x.toFixed(1) + "px,0,0)";
      }
    };
    quadroCarrossel = requestAnimationFrame(girar);
    limpar.push(() => cancelAnimationFrame(quadroCarrossel));

    const trilhas = [...document.querySelectorAll<HTMLElement>("[data-trilha]")];
    for (const t of trilhas) t.setAttribute("data-ligada", "");

    let ultimoY = scrollY;
    let velocidade = 0;
    let direcao = 1;
    let quadro = 0;
    let primeira = true;
    const passo = () => {
      quadro = requestAnimationFrame(passo);
      const vh = innerHeight;
      const dy = scrollY - ultimoY;
      ultimoY = scrollY;
      if (dy !== 0) direcao = dy > 0 ? 1 : -1;
      velocidade = velocidade * 0.92 + Math.min(Math.abs(dy), 80) * 0.08;

      for (const f of faixas) {
        if (!f.naTela || !f.trilho) continue;
        const metade = f.trilho.scrollWidth / 2;
        f.x -= (0.7 + velocidade * 0.9) * direcao * f.sentido;
        if (f.x <= -metade) f.x += metade;
        if (f.x > 0) f.x -= metade;
        f.trilho.style.transform = "translate3d(" + f.x.toFixed(1) + "px,0,0)";
        f.trilho.style.setProperty("--giro", (f.x * 0.8).toFixed(1) + "deg");
      }

      if (dy === 0 && velocidade < 0.05 && !primeira) return;
      primeira = false;
      for (const t of trilhas) {
        const r = t.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
        t.style.setProperty("--progresso", p.toFixed(3));
        for (const e of t.querySelectorAll<HTMLElement>(".etapa"))
          e.classList.toggle("ativa", e.getBoundingClientRect().top < vh * 0.62);
      }
    };
    quadro = requestAnimationFrame(passo);
    ouvir(window, "resize", () => (primeira = true));
    limpar.push(() => cancelAnimationFrame(quadro));

    return () => limpar.forEach((f) => f());
  }, []);
  return null;
}
