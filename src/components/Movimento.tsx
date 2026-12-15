"use client";

import { useEffect } from "react";

// Movimento da página, sem bibliotecas:
// - faixa de serviços que corre e acelera/inverte com a rolagem (ícones giram junto);
// - ícones animados só quando estão na tela;
// - linha do tempo das etapas; barra/botão do WhatsApp; fechamento do menu no celular.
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

    if (calmo) return () => limpar.forEach((f) => f());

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
